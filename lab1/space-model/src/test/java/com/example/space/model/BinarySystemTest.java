package com.example.space.model;


import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

public class BinarySystemTest {

    @Test
    void binarySystemLinksStarsAndMovesTogether() {
        Star a = new Star(new Position(0.2, 0.2), new Size(0.03, 0.03),
                new Color("red"), true, 1.0);
        Star b = new Star(new Position(0.25, 0.2), new Size(0.03, 0.03),
                new Color("red"), true, 0.9);

        BinarySystem bs = new BinarySystem(a, b);
        assertTrue(a.isBinaryMember());
        assertTrue(b.isBinaryMember());
        assertEquals(2, bs.getMembers().size());

        Movement move = new Movement(0.1, 0.0);
        bs.orbitStep(move);

        assertEquals(0.3, a.getPosition().getX(), 1e-9);
        assertEquals(0.35, b.getPosition().getX(), 1e-9);
    }

    @Test
    void creatingWithNullThrows() {
        assertThrows(IllegalArgumentException.class, () -> new BinarySystem(null, new Star(
                new Position(0,0), new Size(0.1,0.1), new Color("red"), true, 1.0)));
    }
}