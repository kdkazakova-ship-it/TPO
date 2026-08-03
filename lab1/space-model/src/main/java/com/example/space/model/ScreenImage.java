package com.example.space.model;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;

/**
 * Represents a single frame or image shown on the screen.
 */
public class ScreenImage {
    private final String source;
    private final List<CelestialObject> objects = new ArrayList<>();
    private final VisualEffect globalEffect;

    public ScreenImage(String source, VisualEffect globalEffect) {
        this.source = source;
        this.globalEffect = globalEffect;
    }

    public String getSource() {
        return source;
    }

    public VisualEffect getGlobalEffect() {
        return globalEffect;
    }

    public void addObject(CelestialObject o) {
        objects.add(Objects.requireNonNull(o));
    }

    public List<CelestialObject> getObjects() {
        return Collections.unmodifiableList(objects);
    }

    public List<Star> getStars() {
        List<Star> out = new ArrayList<>();
        for (CelestialObject o : objects) {
            if (o instanceof Star) out.add((Star) o);
        }
        return out;
    }

    public List<Planet> getPlanets() {
        List<Planet> out = new ArrayList<>();
        for (CelestialObject o : objects) {
            if (o instanceof Planet) out.add((Planet) o);
        }
        return out;
    }
}