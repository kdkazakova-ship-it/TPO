package com.example.space.model;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

public class PlanetTest {

    @Test
    void planetHasPhaseAndNightSide() {
        Planet p = new Planet(new Position(0.05, 0.95), new Size(0.4, 0.4),
                new Color("red"), true, Planet.Phase.CRESCENT);
        p.setNightSideDescription("джаве время, потехехехехехе");
        assertEquals(Planet.Phase.CRESCENT, p.getPhase());
        assertEquals("джаве время, потехехехехехе", p.getNightSideDescription());
        assertTrue(p.isVisible());
    }

    @Test
    void movePlanet() {
        Planet p = new Planet(new Position(0.0, 0.0), new Size(0.1, 0.1),
                new Color("red"), true, Planet.Phase.CRESCENT);
        p.move(new Movement(0.1, 0.2));
        assertEquals(new Position(0.1, 0.2), p.getPosition());
    }
}