package com.example.space.model;

import java.util.Objects;
import java.util.UUID;

/**
 * Base class for objects visible on the screen.
 */
public abstract class CelestialObject {
    private final String id;
    private final String type;
    private Position position;
    private Size size;
    private Color color;
    private boolean visible;
    private VisualEffect visualEffect;

    protected CelestialObject(String type, Position position, Size size, Color color, boolean visible) {
        this.id = UUID.randomUUID().toString();
        this.type = type;
        this.position = position;
        this.size = size;
        this.color = color;
        this.visible = visible;
    }

    public String getId() {
        return id;
    }

    public String getType() {
        return type;
    }

    public Position getPosition() {
        return position;
    }

    public void setPosition(Position position) {
        this.position = position;
    }

    public Size getSize() {
        return size;
    }

    public void setSize(Size size) {
        this.size = size;
    }

    public Color getColor() {
        return color;
    }

    public void setColor(Color color) {
        this.color = color;
    }

    public boolean isVisible() {
        return visible;
    }

    public void setVisible(boolean visible) {
        this.visible = visible;
    }

    public VisualEffect getVisualEffect() {
        return visualEffect;
    }

    public void setVisualEffect(VisualEffect visualEffect) {
        this.visualEffect = visualEffect;
    }

    public void move(Movement movement) {
        this.position = movement.apply(this.position);
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;

        CelestialObject that = (CelestialObject) o;
        return Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}