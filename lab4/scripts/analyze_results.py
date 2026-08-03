from __future__ import annotations

import csv
from pathlib import Path
import sys

import matplotlib.pyplot as plt
import pandas as pd


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "results"
CHARTS = ROOT / "charts"
CHARTS.mkdir(exist_ok=True)


def read_jtl(path: Path) -> pd.DataFrame:
    df = pd.read_csv(path)
    if "timeStamp" in df.columns:
        df["time"] = pd.to_datetime(df["timeStamp"], unit="ms")
    if "elapsed" in df.columns:
        df["elapsed"] = pd.to_numeric(df["elapsed"], errors="coerce")
    if "success" in df.columns:
        df["success_bool"] = df["success"].astype(str).str.lower() == "true"
    else:
        df["success_bool"] = True
    if "responseCode" in df.columns:
        df["http_ok"] = df["responseCode"].astype(str) == "200"
    else:
        df["http_ok"] = df["success_bool"]
    return df


def summarize(path: Path, kind: str, config: int | None = None, users: int | None = None) -> dict:
    df = read_jtl(path)
    duration_s = max((df["time"].max() - df["time"].min()).total_seconds(), 1.0) if "time" in df else 1.0
    ok = df[df["http_ok"]]
    total = len(df)
    errors = total - len(ok)
    sla_violations = int((df["elapsed"] > 500).sum()) if total else 0
    return {
        "kind": kind,
        "config": config,
        "users": users,
        "requests_per_min": users * 20 if users is not None else None,
        "samples": total,
        "success": len(ok),
        "http_errors": errors,
        "http_error_pct": round(errors * 100 / total, 2) if total else 0,
        "sla_violations": sla_violations,
        "sla_violation_pct": round(sla_violations * 100 / total, 2) if total else 0,
        "avg_ms": round(df["elapsed"].mean(), 1) if total else 0,
        "median_ms": round(df["elapsed"].median(), 1) if total else 0,
        "p90_ms": round(df["elapsed"].quantile(0.90), 1) if total else 0,
        "p95_ms": round(df["elapsed"].quantile(0.95), 1) if total else 0,
        "max_ms": round(df["elapsed"].max(), 1) if total else 0,
        "throughput_rps": round(total / duration_s, 3),
        "throughput_rpm": round(total * 60 / duration_s, 1),
        "meets_500ms": bool(total and errors == 0 and df["elapsed"].max() <= 500),
        "file": str(path.relative_to(ROOT)),
    }


def plot_load(rows: list[dict]) -> None:
    labels = [f"config {r['config']}" for r in rows]
    x = range(len(rows))
    fig, ax1 = plt.subplots(figsize=(8, 4.8), dpi=180)
    ax1.bar(x, [r["throughput_rpm"] for r in rows], color="#3B82F6", label="Пропускная способность, запросов/мин")
    ax1.set_xticks(list(x), labels)
    ax1.set_ylabel("запросов/мин")
    ax1.grid(axis="y", alpha=0.25)
    ax2 = ax1.twinx()
    ax2.plot(list(x), [r["max_ms"] for r in rows], color="#DC2626", marker="o", linewidth=2, label="Макс. время отклика")
    ax2.axhline(500, color="#111827", linestyle="--", linewidth=1, label="Порог 500 мс")
    ax2.set_ylabel("мс")
    fig.suptitle("Нагрузочное тестирование: 13 пользователей, 20 запросов/мин на пользователя")
    fig.tight_layout()
    fig.savefig(CHARTS / "load_throughput_by_config.png", bbox_inches="tight")
    plt.close(fig)


def plot_stress(rows: list[dict]) -> None:
    rows = sorted(rows, key=lambda r: r["users"])
    fig, ax = plt.subplots(figsize=(8, 4.8), dpi=180)
    ax.plot([r["users"] for r in rows], [r["max_ms"] for r in rows], marker="o", linewidth=2, color="#DC2626", label="Макс. время отклика")
    ax.plot([r["users"] for r in rows], [r["p95_ms"] for r in rows], marker="s", linewidth=2, color="#2563EB", label="95-й перцентиль")
    ax.axhline(500, color="#111827", linestyle="--", linewidth=1, label="Порог 500 мс")
    ax.set_xlabel("Параллельные пользователи")
    ax.set_ylabel("Время отклика, мс")
    ax.set_title("Стресс-тестирование: зависимость времени отклика от нагрузки")
    ax.grid(alpha=0.25)
    ax.legend()
    fig.tight_layout()
    fig.savefig(CHARTS / "stress_response_by_users.png", bbox_inches="tight")
    plt.close(fig)


def main() -> None:
    load_rows: list[dict] = []
    for path in sorted((RESULTS / "load").glob("config_*.jtl")):
        config = int(path.stem.split("_")[1])
        load_rows.append(summarize(path, "load", config=config, users=13))

    stress_rows: list[dict] = []
    for path in sorted((RESULTS / "stress").glob("config_*_users.jtl")):
        parts = path.stem.split("_")
        stress_rows.append(summarize(path, "stress", config=int(parts[1]), users=int(parts[2])))

    rows = load_rows + stress_rows
    with (RESULTS / "summary.csv").open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()) if rows else [])
        if rows:
            writer.writeheader()
            writer.writerows(rows)

    if load_rows:
        plot_load(sorted(load_rows, key=lambda r: r["config"]))
    if stress_rows:
        plot_stress(stress_rows)

    print(pd.DataFrame(rows).to_string(index=False))


if __name__ == "__main__":
    main()
