package com.example.lab1.task1.utils;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;

import java.util.Random;
import java.util.stream.DoubleStream;
import java.util.stream.Stream;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Класс ArccosTest содержит модульные тесты для функции Arccos.arccos,
 * проверяя ее корректность и точность для различных входных значений
 * и количеств членов ряда.
 */
class ArccosTest {

    /**
     * Константа для допустимой погрешности при сравнении чисел с плавающей точкой.
     */
    private static final double EPSILON = 1e-12;

    /**
     * Проверяет, что Arccos.arccos(0.0) возвращает PI/2.
     * Тестирует также варианты с явным указанием количества членов ряда (1) и
     * отрицательный ноль.
     */
    @Test
    @DisplayName("Тест arccos(0.0) должен быть PI/2")
    void testArccosZero() {
        assertEquals(Math.PI / 2.0, Arccos.arccos(0.0), EPSILON);
        assertEquals(Math.PI / 2.0, Arccos.arccos(0.0, 1), EPSILON);
        assertEquals(Math.PI / 2.0, Arccos.arccos(-0.0), EPSILON);
    }

    /**
     * Проверяет, что Arccos.arccos(1.0) возвращает 0.0.
     * Тестирует также вариант с явным указанием количества членов ряда (1).
     */
    @Test
    @DisplayName("Тест arccos(1.0) должен быть 0.0")
    void testArccosOne() {
        assertEquals(0.0, Arccos.arccos(1.0), EPSILON);
        assertEquals(0.0, Arccos.arccos(1.0, 1), EPSILON);
    }

    /**
     * Проверяет, что Arccos.arccos(-1.0) возвращает PI.
     * Тестирует также вариант с явным указанием количества членов ряда (1).
     */
    @Test
    @DisplayName("Тест arccos(-1.0) должен быть PI")
    void testArccosMinusOne() {
        assertEquals(Math.PI, Arccos.arccos(-1.0), EPSILON);
        assertEquals(Math.PI, Arccos.arccos(-1.0, 1), EPSILON);
    }

    /**
     * Проверяет, что Arccos.arccos(x) возвращает Double.NaN для значений x,
     * находящихся вне допустимого диапазона [-1, 1].
     */
    @ParameterizedTest(
            name = "Тест arccos({0}) должен быть NaN для значений вне [-1, 1]"
    )
    @ValueSource(
            doubles = {
                    -1.1,
                    -2.0,
                    1.1,
                    2.0,
                    100.0,
                    -100.0,
                    Double.POSITIVE_INFINITY,
                    Double.NEGATIVE_INFINITY,
            }
    )
    void testArccosOutsideDomain(double x) {
        assertTrue(Double.isNaN(Arccos.arccos(x)));
        assertTrue(Double.isNaN(Arccos.arccos(x, 50)));
    }

    /**
     * Проверяет, что Arccos.arccos(Double.NaN) возвращает Double.NaN.
     */
    @Test
    @DisplayName("Тест arccos(NaN) должен быть NaN")
    void testArccosNaN() {
        assertTrue(Double.isNaN(Arccos.arccos(Double.NaN)));
        assertTrue(Double.isNaN(Arccos.arccos(Double.NaN, 50)));
    }

    /**
     * Проверяет функцию Arccos.arccos для различных входных значений x
     * и заданного количества членов ряда n, сравнивая результаты
     * со стандартной функцией Math.acos.
     */
    @ParameterizedTest(name = "Тест arccos({0}) с {1} членами (конкретные случаи)")
    @CsvSource(
            {
                    "0.5, 100",
                    "-0.5, 100",
                    "0.70710678118, 100",
                    "-0.70710678118, 100",
                    "0.86602540378, 100",
                    "-0.86602540378, 100",
                    "0.999, 100",
                    "-0.999, 100",
                    "0.001, 100",
                    "-0.001, 100",
                    "0.999999, 100",
                    "-0.999999, 100",
                    "0.0, 100",
                    "0.5, 20",
                    "0.5, 50",
                    "0.9, 50",
                    "-0.9, 50",
            }
    )
    void testArccosWithVariousInputsAndTerms(double x, int n) {
        double expected = Math.acos(x);
        double actual = Arccos.arccos(x, n);
        assertEquals(expected, actual, EPSILON, "Ошибка для x=" + x + ", n=" + n);
    }

    /**
     * Предоставляет случайные значения x в диапазоне [-1, 1] и
     * соответствующее количество членов ряда n для параметризованного теста.
     * Количество членов ряда варьируется в зависимости от близости x к границам
     * диапазона.
     *
     * @return Stream Arguments, содержащий пары (x, n).
     */
    static Stream<Arguments> randomArccosValuesProvider() {
        Random random = new Random();
        return Stream.iterate(0, i -> i + 1)
                .limit(500)
                .map(
                        i -> {
                            double x = random.nextDouble() * 2 - 1;
                            int n = 100;
                            if (Math.abs(x) > 0.99) {
                                n = 250;
                            }
                            if (Math.abs(x) < 0.01) {
                                n = 50;
                            }
                            return Arguments.of(x, n);
                        }
                );
    }

    /**
     * Проверяет функцию Arccos.arccos для большого количества случайных значений
     * x в диапазоне [-1, 1] с переменным количеством членов ряда n,
     * сравнивая результаты со стандартной функцией Math.acos.
     */
    @ParameterizedTest(name = "Тест arccos(случайное {0}) с {1} членами")
    @MethodSource("randomArccosValuesProvider")
    @DisplayName(
            "Тест arccos со множеством случайных значений в [-1, 1] и переменными"
                    + " членами"
    )
    void testArccosWithManyRandomInputs(double x, int n) {
        double expected = Math.acos(x);
        double actual = Arccos.arccos(x, n);
        assertEquals(
                expected, actual, EPSILON, "Ошибка для случайного x=" + x + ", n=" + n
        );
    }

    /**
     * Предоставляет поток значений x с шагом 0.01 в диапазоне [-1, 1]
     * для параметризованного теста.
     *
     * @return DoubleStream, содержащий значения x.
     */
    static DoubleStream arccosGridProvider() {
        return DoubleStream.iterate(-1.0, x -> x <= 1.0, x -> x + 0.01);
    }

    /**
     * Проверяет функцию Arccos.arccos для значений x, расположенных на сетке
     * в диапазоне [-1, 1], используя количество членов ряда по умолчанию,
     * сравнивая результаты со стандартной функцией Math.acos.
     */
    @ParameterizedTest(name = "Тест arccos({0}) по сетке (члены по умолчанию)")
    @MethodSource("arccosGridProvider")
    @DisplayName(
            "Тест arccos по сетке значений в [-1, 1] с членами по умолчанию"
    )
    void testArccosOverGridDefaultTerms(double x) {
        double expected = Math.acos(x);
        double actual = Arccos.arccos(x);
        assertEquals(expected, actual, EPSILON, "Ошибка для x по сетке=" + x);
    }

    /**
     * Проверяет функцию Arccos.arccos для конкретных значений x,
     * используя количество членов ряда по умолчанию, сравнивая результаты
     * со стандартной функцией Math.acos.
     */
    @ParameterizedTest(name = "Тест arccos({0}) члены по умолчанию (конкретные значения)")
    @ValueSource(
            doubles = {
                    0.5, -0.5, 0.70710678118, -0.70710678118, 0.86602540378,
                    -0.86602540378, 0.9, -0.9, 0.1, -0.1, 0.99, -0.99, 0.005, -0.005,
            }
    )
    void testArccosDefaultTerms(double x) {
        double expected = Math.acos(x);
        double actual = Arccos.arccos(x);
        assertEquals(
                expected,
                actual,
                EPSILON,
                "Ошибка для x=" + x + " с членами по умолчанию"
        );
    }



    /**
     * Проверяет функцию Arccos.arccos для конкретных значений x,
     * используя количество членов ряда по умолчанию, сравнивая результаты
     * со стандартной функцией Math.acos.
     */
    @ParameterizedTest(name = "Тест arccos({0}) члены по умолчанию (конкретные значения)")
    @ValueSource(
            ints = {
                    30,40,50,60,70,80,90,110,120,130,140,150,160,170,180,190
            }
    )
    void testArccosDefaultNumber(int n) {
        double x = 1 - 1e-5;
        double expected = Math.acos(x);
        double actual = Arccos.arccos(x,n);
        assertEquals(
                expected,
                actual,
                EPSILON,
                "Ошибка для x=" + x + " с членами по умолчанию"
        );
    }

    /**
     * Проверяет точность функции Arccos.arccos при использовании малого
     * количества членов ряда, ожидая определенные уровни точности
     * и менее точные результаты, чем EPSILON.
     */
    @Test
    @DisplayName(
            "Тест arccos(x) с очень малым количеством членов, ожидая конкретные"
                    + " уровни точности"
    )
    void testArccosFewTerms() {
        double x = 0.5;
        double expected = Math.acos(x);

        assertEquals(
                expected,
                Arccos.arccos(x, 1),
                1e-2,
                "Ожидалось, что Arccos(0.5, 1) будет точным до 1e-2"
        );
        assertNotEquals(
                expected,
                Arccos.arccos(x, 1),
                EPSILON,
                "Ожидалось, что Arccos(0.5, 1) будет менее точным, чем EPSILON"
        );

        assertEquals(
                expected,
                Arccos.arccos(x, 5),
                1e-5,
                "Ожидалось, что Arccos(0.5, 5) будет точным до 1e-5"
        );
        assertNotEquals(
                expected,
                Arccos.arccos(x, 5),
                EPSILON,
                "Ожидалось, что Arccos(0.5, 5) будет менее точным, чем EPSILON"
        );

        assertEquals(
                expected,
                Arccos.arccos(x, 10),
                5e-9,
                "Ожидалось, что Arccos(0.5, 10) будет точным до 5e-9"
        );
    }


    @Test
    @DisplayName(
            "Тест arccos(x) с большим количеством членов, ожидая высокую точность"
    )
    void testArccosNearOne() {
        double x = 1 - 1e-15;
        double expected = Math.acos(x);
        double actual = Arccos.arccos(x);
        assertEquals(expected, actual, EPSILON, "Ошибка для x по сетке=" + x);
    }


    /**
     * Проверяет точность функции Arccos.arccos при использовании большого
     * количества членов ряда, ожидая высокую точность.
     */
    @Test
    @DisplayName(
            "Тест arccos(x) с большим количеством членов, ожидая высокую точность"
    )
    void testArccosManyTerms() {
        double x_mid = 0.5;
        double x_edge = 0.99;

        assertEquals(Math.acos(x_mid), Arccos.arccos(x_mid, 200), EPSILON);
        assertEquals(Math.acos(x_mid), Arccos.arccos(x_mid, 300), EPSILON);

        assertEquals(Math.acos(x_edge), Arccos.arccos(x_edge, 200), EPSILON);
        assertEquals(Math.acos(x_edge), Arccos.arccos(x_edge, 300), EPSILON);
    }
}