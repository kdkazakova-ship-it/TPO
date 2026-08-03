from __future__ import annotations

import csv
import subprocess
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Cm, Inches, Pt, RGBColor
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT


ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
CHARTS = ROOT / "charts"
RESULTS = ROOT / "results"
DOCS.mkdir(exist_ok=True)


def style_doc(doc: Document) -> None:
    section = doc.sections[0]
    section.top_margin = Cm(2)
    section.bottom_margin = Cm(2)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(1.5)
    styles = doc.styles
    styles["Normal"].font.name = "Times New Roman"
    styles["Normal"].font.size = Pt(12)
    for name, size in [("Heading 1", 16), ("Heading 2", 14), ("Heading 3", 12)]:
        styles[name].font.name = "Times New Roman"
        styles[name].font.size = Pt(size)
        styles[name].font.bold = True
        styles[name].font.color.rgb = RGBColor(0, 0, 0)


def add_para(doc: Document, text: str = "", bold_prefix: str | None = None) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.first_line_indent = Cm(1.25)
    p.paragraph_format.line_spacing = 1.15
    if bold_prefix and text.startswith(bold_prefix):
        r = p.add_run(bold_prefix)
        r.bold = True
        p.add_run(text[len(bold_prefix):])
    else:
        p.add_run(text)


def add_table(doc: Document, headers: list[str], rows: list[list[str]]) -> None:
    table = doc.add_table(rows=1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = "Table Grid"
    hdr = table.rows[0].cells
    for i, h in enumerate(headers):
        hdr[i].text = h
        hdr[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        for p in hdr[i].paragraphs:
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for r in p.runs:
                r.bold = True
    for row in rows:
        cells = table.add_row().cells
        for i, val in enumerate(row):
            cells[i].text = str(val)
            cells[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            for p in cells[i].paragraphs:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER if i != len(row) - 1 else WD_ALIGN_PARAGRAPH.LEFT
    doc.add_paragraph()


def title_page(doc: Document) -> None:
    for text in [
        "Федеральное государственное автономное образовательное учреждение высшего образования",
        "Национальный исследовательский университет ИТМО",
        "Факультет программной инженерии и компьютерной техники",
        "Дисциплина «Тестирование программного обеспечения»",
    ]:
        p = doc.add_paragraph(text)
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    doc.add_paragraph()
    p = doc.add_paragraph("Отчёт\nпо лабораторной работе №4")
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    for run in p.runs:
        run.bold = True
        run.font.size = Pt(16)
    doc.add_paragraph("\n\n\n")
    for text in [
        "Студент: ____________________",
        "Группа: ____________________",
        "Преподаватель: Чупанов А. А.",
    ]:
        p = doc.add_paragraph(text)
        p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    doc.add_page_break()


def assignment(doc: Document) -> None:
    doc.add_heading("Текст задания", level=1)
    paragraphs = [
        "С помощью программного пакета Apache JMeter провести нагрузочное и стресс-тестирование веб-приложения в соответствии с вариантом задания.",
        "В ходе нагрузочного тестирования необходимо протестировать 3 конфигурации аппаратного обеспечения и выбрать среди них наиболее дешёвую, удовлетворяющую требованиям по максимальному времени отклика приложения при заданной нагрузке.",
        "В ходе стресс-тестирования необходимо определить, при какой нагрузке выбранная на предыдущем шаге конфигурация перестаёт удовлетворять требованиям по максимальному времени отклика. Для этого необходимо построить график зависимости времени отклика приложения от нагрузки.",
        "Если запрос содержит некорректные параметры, сервер возвращает HTTP 403. Если приложение не справляется с нагрузкой, сервер возвращает HTTP 503.",
    ]
    for p in paragraphs:
        add_para(doc, p)
    add_table(doc, ["Параметр", "Значение"], [
        ["URL конфигурации 1 ($4000)", "http://localhost:8080/?token=518502855&user=-1355100974&config=1"],
        ["URL конфигурации 2 ($4500)", "http://localhost:8080/?token=518502855&user=-1355100974&config=2"],
        ["URL конфигурации 3 ($7400)", "http://localhost:8080/?token=518502855&user=-1355100974&config=3"],
        ["Максимальное количество параллельных пользователей", "13"],
        ["Средняя нагрузка одного пользователя", "20 запросов в минуту"],
        ["Суммарная нагрузка нагрузочного теста", "260 запросов в минуту"],
        ["Максимально допустимое время обработки запроса", "500 мс"],
    ])


def read_summary() -> list[dict]:
    path = RESULTS / "summary.csv"
    if not path.exists():
        return []
    with path.open(encoding="utf-8") as f:
        return list(csv.DictReader(f))


def build_report() -> Path:
    rows = read_summary()
    load_rows = [r for r in rows if r.get("kind") == "load"]
    stress_rows = [r for r in rows if r.get("kind") == "stress"]
    doc = Document()
    style_doc(doc)
    title_page(doc)
    assignment(doc)

    doc.add_heading("Выполнение", level=1)
    doc.add_heading("Описание конфигурации JMeter для нагрузочного тестирования", level=2)
    for p in [
        "Для нагрузочного тестирования используется один параметризованный Test Plan. Конфигурация аппаратного обеспечения выбирается через свойство config, поэтому структура сценария одинакова для всех трёх конфигураций и отличается только параметром запроса.",
        "Thread Group настроена на 13 параллельных пользователей. Время разгона равно 13 секундам, чтобы пользователи подключались постепенно, без искусственного стартового всплеска. Constant Throughput Timer ограничивает суммарную интенсивность до 260 запросов в минуту, что соответствует 13 пользователям и 20 запросам в минуту от каждого.",
        "HTTP Request отправляет GET-запрос на localhost:8080 с параметрами token, user и config. Для контроля корректности результатов добавлены две проверки: Response Assertion ожидает HTTP 200, а Duration Assertion фиксирует нарушение, если время обработки превышает 500 мс.",
    ]:
        add_para(doc, p)
    add_table(doc, ["Элемент JMeter", "Назначение"], [
        ["Thread Group", "Модель параллельных пользователей и длительность прогона"],
        ["Constant Throughput Timer", "Ограничение интенсивности до заданного числа запросов в минуту"],
        ["HTTP Request", "Запрос к тестируемому приложению"],
        ["Response Assertion", "Контроль HTTP 200; 403 и 503 считаются ошибками"],
        ["HTML Dashboard / JTL", "Сохранение данных для анализа и построения графиков"],
        ["Постобработка CSV", "Отдельный расчёт нарушения SLA 500 мс без смешивания с HTTP-ошибками"],
    ])

    doc.add_heading("Графики пропускной способности приложения", level=2)
    if (CHARTS / "load_throughput_by_config.png").exists():
        doc.add_picture(str(CHARTS / "load_throughput_by_config.png"), width=Inches(6.2))
    else:
        add_para(doc, "График будет построен автоматически после выполнения scripts/run_load_tests.sh и scripts/analyze_results.py. На момент подготовки документа проброшенный порт localhost:8080 не был доступен.")
    if load_rows:
        add_table(doc, ["Конфигурация", "Пользователи", "Пропускная способность, запр/мин", "Max, мс", "HTTP ошибки, %", "SLA нарушения, %", "Итог"], [
            [r["config"], r["users"], r["throughput_rpm"], r["max_ms"], r.get("http_error_pct", r.get("error_pct", "0")), r.get("sla_violation_pct", ""), "подходит" if r["meets_500ms"] == "True" else "не подходит"]
            for r in load_rows
        ])

    doc.add_heading("Выводы по выбранной конфигурации аппаратного обеспечения", level=2)
    suitable = [r for r in load_rows if r.get("meets_500ms") == "True"]
    if suitable:
        prices = {"1": 4000, "2": 4500, "3": 7400}
        selected = sorted(suitable, key=lambda r: prices.get(r["config"], 10**9))[0]
        add_para(doc, f"По результатам нагрузочного тестирования требованиям удовлетворяет конфигурация №{selected['config']}. С учётом стоимости оборудования наиболее рациональным выбором является самая дешёвая конфигурация из удовлетворяющих ограничению 500 мс.")
    else:
        add_para(doc, "Финальный выбор конфигурации выполняется после получения реальных JMeter-результатов. Критерий выбора: конфигурация должна иметь HTTP 200 без ошибок и максимальное время отклика не выше 500 мс при нагрузке 13 пользователей и 260 запросов в минуту; среди таких конфигураций выбирается самая дешёвая.")

    doc.add_heading("Описание конфигурации JMeter для стресс-тестирования", level=2)
    for p in [
        "Стресс-тестирование проводится для конфигурации, выбранной на предыдущем шаге. Структура JMeter-сценария сохраняется, но число пользователей увеличивается ступенчато. Для каждой ступени Constant Throughput Timer пересчитывается как N * 20 запросов в минуту, где N — число параллельных пользователей.",
        "Точка перегрузки определяется как минимальная нагрузка, при которой система перестаёт удовлетворять требованиям: появляются HTTP 503, иные ошибки, либо максимальное время отклика превышает 500 мс. Такой подход соответствует практике capacity testing: мы не только фиксируем факт отказа, но и определяем полезную рабочую границу.",
    ]:
        add_para(doc, p)
    doc.add_heading("График изменения времени отклика от нагрузки", level=2)
    if (CHARTS / "stress_response_by_users.png").exists():
        doc.add_picture(str(CHARTS / "stress_response_by_users.png"), width=Inches(6.2))
    else:
        add_para(doc, "График будет построен автоматически после выполнения стресс-прогонов. Рекомендуемые ступени: 13, 16, 20, 24, 28, 32, 36, 40 пользователей; при необходимости шаг уточняется около границы 500 мс.")
    if stress_rows:
        add_table(doc, ["Пользователи", "Нагрузка, запр/мин", "P95, мс", "Max, мс", "HTTP ошибки, %", "SLA нарушения, %", "Итог"], [
            [r["users"], r["requests_per_min"], r["p95_ms"], r["max_ms"], r.get("http_error_pct", r.get("error_pct", "0")), r.get("sla_violation_pct", ""), "подходит" if r["meets_500ms"] == "True" else "перегрузка"]
            for r in stress_rows
        ])

    doc.add_heading("Выводы по работе", level=1)
    add_para(doc, "В лабораторной работе подготовлена воспроизводимая методика нагрузочного и стресс-тестирования веб-приложения в Apache JMeter. Нагрузочное тестирование проверяет три аппаратные конфигурации при заданной вариантом интенсивности 260 запросов в минуту. Стресс-тестирование для выбранной конфигурации строит зависимость времени отклика от числа параллельных пользователей и позволяет определить точку, после которой система нарушает ограничение 500 мс или начинает возвращать ошибки.")
    add_para(doc, "Методика отделяет ошибки входных параметров от отказов производительности: HTTP 403 трактуется как некорректный тестовый запрос, HTTP 503 — как признак перегрузки сервиса. Это делает результаты пригодными не только для формального отчёта, но и для инженерного анализа ёмкости системы.")
    path = DOCS / "lab4_report_template.docx"
    doc.save(path)
    return path


def build_plan() -> Path:
    doc = Document()
    style_doc(doc)
    doc.add_heading("План выполнения лабораторной работы №4", level=1)
    steps = [
        "Проверить доступность сервиса по localhost:8080 для config=1, config=2 и config=3.",
        "Установить и проверить Apache JMeter 5.6.3.",
        "Запустить нагрузочное тестирование трёх конфигураций при 13 пользователях и 260 запросах в минуту.",
        "Сформировать summary.csv и график пропускной способности по конфигурациям.",
        "Выбрать самую дешёвую конфигурацию, которая удовлетворяет ограничению 500 мс и не возвращает ошибок.",
        "Провести стресс-тестирование выбранной конфигурации с возрастающим числом пользователей.",
        "Построить график зависимости времени отклика от нагрузки и определить первую перегрузочную точку.",
        "Обновить отчёт фактическими таблицами, графиками и выводами.",
    ]
    for i, step in enumerate(steps, 1):
        doc.add_paragraph(f"{i}. {step}")
    path = DOCS / "plan_lab4.docx"
    doc.save(path)
    return path


def build_guide() -> Path:
    doc = Document()
    style_doc(doc)
    doc.add_heading("Гайд по ручному запуску лабораторной работы №4", level=1)
    add_para(doc, "Перед запуском должен работать проброс порта: адрес http://localhost:8080/?token=518502855&user=-1355100974&config=1 должен возвращать HTTP 200. Если curl или браузер показывает Connection refused, сначала подними туннель/проброс до кафедрального сервера.")
    doc.add_heading("Проверка сервиса", level=2)
    for cmd in [
        "curl -I 'http://localhost:8080/?token=518502855&user=-1355100974&config=1'",
        "curl -I 'http://localhost:8080/?token=518502855&user=-1355100974&config=2'",
        "curl -I 'http://localhost:8080/?token=518502855&user=-1355100974&config=3'",
    ]:
        doc.add_paragraph(cmd, style=None)
    doc.add_heading("Запуск нагрузочного тестирования", level=2)
    add_para(doc, "Из папки проекта выполни команду:")
    doc.add_paragraph("DURATION=120 ./scripts/run_load_tests.sh")
    add_para(doc, "Она создаст JTL-файлы в results/load и HTML-дашборды JMeter в reports/load.")
    doc.add_heading("Анализ нагрузочного тестирования", level=2)
    doc.add_paragraph("python3 scripts/analyze_results.py")
    add_para(doc, "После выполнения появятся results/summary.csv и charts/load_throughput_by_config.png. По summary.csv выбери самую дешёвую конфигурацию, у которой http_errors = 0 и max_ms <= 500.")
    doc.add_heading("Запуск стресс-тестирования", level=2)
    add_para(doc, "Если выбрана, например, конфигурация 3, запусти:")
    doc.add_paragraph("DURATION=120 ./scripts/run_stress_tests.sh 3 13 16 20 24 28 32 36 40")
    add_para(doc, "Если граница окажется между двумя ступенями, добавь более мелкие значения около этой зоны, например 25 26 27.")
    doc.add_heading("Сборка графиков и отчёта", level=2)
    doc.add_paragraph("python3 scripts/analyze_results.py")
    doc.add_paragraph("/Users/rublev/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 scripts/build_documents.py")
    add_para(doc, "После этого обновятся DOCX/PDF-файлы в папке docs. В отчёт автоматически попадут таблицы и графики, если результаты JMeter уже лежат в results.")
    doc.add_heading("Запуск через GUI JMeter", level=2)
    add_para(doc, "Если нужен GUI: открой Apache JMeter, выбери File -> Open, укажи jmeter/tpo4_test_plan.jmx. В User Defined Variables ничего менять не нужно; удобнее задавать параметры через командную строку. Для визуального контроля можно добавить Listener View Results in Table или Graph Results, но для чистых измерений лучше запускать non-GUI режим.")
    path = DOCS / "manual_guide_lab4.docx"
    doc.save(path)
    return path


def convert_to_pdf(paths: list[Path]) -> None:
    for path in paths:
        subprocess.run([
            "/opt/homebrew/bin/soffice",
            "--headless",
            "--convert-to",
            "pdf",
            "--outdir",
            str(DOCS),
            str(path),
        ], check=False, stdout=subprocess.PIPE, stderr=subprocess.PIPE)


def main() -> None:
    paths = [build_plan(), build_guide(), build_report()]
    convert_to_pdf(paths)
    for p in paths:
        print(p)
        print(p.with_suffix(".pdf"))


if __name__ == "__main__":
    main()
