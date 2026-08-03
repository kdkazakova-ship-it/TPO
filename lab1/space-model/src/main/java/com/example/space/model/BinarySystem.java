package com.example.space.model;

import java.util.Collections;
import java.util.List;
import java.util.Objects;

/**
 * Represents a binary star system of exactly two stars.
 */
public class BinarySystem {
    private final Star primary;
    private final Star secondary;
    private final String id;

    public BinarySystem(Star primary, Star secondary) {
        if (primary == null || secondary == null) {
            throw new IllegalArgumentException("Both stars must be non-null");
        }
        this.primary = primary;
        this.secondary = secondary;
        this.id = primary.getId() + "-" + secondary.getId();
        primary.setBinarySystem(this);
        secondary.setBinarySystem(this);
    }

    public String getId() {
        return id;
    }

    public Star getPrimary() {
        return primary;
    }

    public Star getSecondary() {
        return secondary;
    }

    public List<Star> getMembers() {
        return Collections.unmodifiableList(List.of(primary, secondary));
    }

    public void orbitStep(Movement relMovement) {
        primary.move(relMovement);
        secondary.move(relMovement);
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        BinarySystem that = (BinarySystem) o;
        return Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}