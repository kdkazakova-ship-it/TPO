package com.example.space.model;

import java.util.Objects;

/**
 * Simple color representation (name and optional hex).
 */
public final class Color {
    private final String name;
    private final String hex;

    public Color(String name, String hex) {
        this.name = name;
        this.hex = hex;
    }

    public Color(String name) {
        this(name, null);
    }

    public String getName() {
        return name;
    }

    public String getHex() {
        return hex;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Color color = (Color) o;
        return Objects.equals(name, color.name) &&
                Objects.equals(hex, color.hex);
    }

    @Override
    public int hashCode() {
        return Objects.hash(name, hex);
    }

    @Override
    public String toString() {
        return "Color{" + "name='" + name + '\'' + ", hex='" + hex + '\'' + '}';
    }
}