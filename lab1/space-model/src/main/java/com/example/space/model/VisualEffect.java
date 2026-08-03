package com.example.space.model;

import java.util.Objects;

/**
 * Describes visual effects like glow, gradient, transition.
 */
public final class VisualEffect {
    private final String description;

    public VisualEffect(String description) {
        this.description = description;
    }

    public String getDescription() {
        return description;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        VisualEffect that = (VisualEffect) o;
        return Objects.equals(description, that.description);
    }

    @Override
    public int hashCode() {
        return Objects.hash(description);
    }

    @Override
    public String toString() {
        return "VisualEffect{" + "description='" + description + '\'' + '}';
    }
}