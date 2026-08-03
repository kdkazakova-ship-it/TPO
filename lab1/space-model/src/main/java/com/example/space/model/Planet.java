package com.example.space.model;

import java.util.Objects;

/**
 * Planet with phase and optional terminator/ night-side description.
 */
public class Planet extends CelestialObject {
    public enum Phase {
        CRESCENT,
        HALF,
        FULL,
        GIBBOUS,
        NEW
    }

    private Phase phase;
    private String nightSideDescription;

    public Planet(Position position, Size size, Color color, boolean visible, Phase phase) {
        super("planet", position, size, color, visible);
        this.phase = phase;
    }

    public Phase getPhase() {
        return phase;
    }

    public void setPhase(Phase phase) {
        this.phase = phase;
    }

    public String getNightSideDescription() {
        return nightSideDescription;
    }

    public void setNightSideDescription(String nightSideDescription) {
        this.nightSideDescription = nightSideDescription;
    }

    @Override
    public String toString() {
        return "Planet{" + "id=" + getId() + ", phase=" + phase +
                ", nightSide='" + nightSideDescription + '\'' + '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Planet)) return false;
        Planet planet = (Planet) o;
        return Objects.equals(getId(), planet.getId());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getId());
    }
}