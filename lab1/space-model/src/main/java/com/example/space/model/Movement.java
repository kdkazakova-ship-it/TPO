package com.example.space.model;

import java.util.Objects;

/**
 * Movement represented as a vector (dx, dy).
 */
public final class Movement {
    private final double dx;
    private final double dy;

    public Movement(double dx, double dy) {
        this.dx = dx;
        this.dy = dy;
    }

    public double getDx() {
        return dx;
    }

    public double getDy() {
        return dy;
    }

    public Position apply(Position p) {
        return new Position(p.getX() + dx, p.getY() + dy);
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Movement movement = (Movement) o;
        return Double.compare(movement.dx, dx) == 0 &&
                Double.compare(movement.dy, dy) == 0;
    }

    @Override
    public int hashCode() {
        return Objects.hash(dx, dy);
    }

    @Override
    public String toString() {
        return "Movement{" + "dx=" + dx + ", dy=" + dy + '}';
    }
}