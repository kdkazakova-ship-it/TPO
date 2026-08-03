package com.example.space.model;

public class Star extends CelestialObject {
    private final double luminosity;
    private BinarySystem binarySystem;

    public Star(Position position, Size size, Color color, boolean visible, double luminosity) {
        super("star", position, size, color, visible);
        this.luminosity = luminosity;
    }

    public double getLuminosity() {
        return luminosity;
    }

    public BinarySystem getBinarySystem() {
        return binarySystem;
    }

    void setBinarySystem(BinarySystem binarySystem) {
        this.binarySystem = binarySystem;
    }

    public boolean isBinaryMember() {
        return binarySystem != null;
    }
}