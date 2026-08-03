#!/bin/bash

# Название корневой директории проекта
PROJECT_DIR="task1"

echo "Создание структуры проекта Maven: $PROJECT_DIR"

# Создаем корневую директорию проекта
mkdir -p "$PROJECT_DIR"
cd "$PROJECT_DIR" || { echo "Не удалось войти в директорию $PROJECT_DIR"; exit 1; }

# Создаем стандартные директории Maven
mkdir -p src/main/java/com/example/lab1/task1/utils
mkdir -p src/test/java/com/example/lab1/task1/utils

echo "Создание файлов..."

# pom.xml
cat << EOF > pom.xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.example.lab1</groupId>
    <artifactId>task1</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <maven.compiler.source>11</maven.compiler.source>
        <maven.compiler.target>11</maven.compiler.target>
        <junit.jupiter.version>5.8.1</junit.jupiter.version>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter-api</artifactId>
            <version>${junit.jupiter.version}</version>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter-engine</artifactId>
            <version>${junit.jupiter.version}</version>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter-params</artifactId>
            <version>${junit.jupiter.version}</version>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.8.1</version>
                <configuration>
                    <source>${maven.compiler.source}</source>
                    <target>${maven.compiler.target}</target>
                </configuration>
            </plugin>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-surefire-plugin</artifactId>
                <version>2.22.2</version>
                <configuration>
                    <skipTests>false</skipTests>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
EOF

# App.java
cat << EOF > src/main/java/com/example/lab1/task1/App.java
package com.example.lab1.task1;

import com.example.lab1.task1.utils.Arccos;

public class App {
  public static void main(String[] args) {
    if (args.length < 1) {
      System.out.println("Usage: java App <x> [<n>]");
      return;
    }

    try {
      double x = Double.parseDouble(args[0]);
      int n = args.length >= 2 ? Integer.parseInt(args[1]) : 100;

      double result = Arccos.arccos(x, n);
      if (Double.isNaN(result)) {
        System.out.println("Error: x must be in [-1...1].");
        return;
      }

      System.out.printf("arccos(%.2f) = %.10f%n (with %d terms)%n", x, result, n);
      System.out.printf("Math.arccos(%.2f) = %.10f%n", x, Math.acos(x));
    } catch (NumberFormatException e) {
      System.out.println("Invalid input. Please enter a valid number for x and an integer for n.");
    } catch (IllegalArgumentException e) {
      System.out.println(e.getMessage());
    }
  }
}
EOF

# Arccos.java
cat << EOF > src/main/java/com/example/lab1/task1/utils/Arccos.java
package com.example.lab1.task1.utils;

public class Arccos {

    public static double arccos(double x) {
        return arccos(x, 100);
    }

    public static double arccos(double x, int n) {
        if (x < -1.0 || x > 1.0) {
            return Double.NaN;
        }
        if (x == 1.0) {
            return 0.0;
        }
        if (x == -1.0) {
            return Math.PI;
        }
        if (x == 0.0) {
            return Math.PI / 2.0;
        }

        double arcsinSum = x;
        double currentTerm = x;

        for (int k = 0; k < n; k++) {
            double nextTerm = currentTerm * x * x * (2.0 * k + 1.0) * (2.0 * k + 1.0) / ((2.0 * k + 2.0) * (2.0 * k + 3.0));
            
            if (Math.abs(nextTerm) < Double.MIN_NORMAL) {
                break;
            }
            arcsinSum += nextTerm;
            currentTerm = nextTerm;
        }
        
        return Math.PI / 2.0 - arcsinSum;
    }
}
EOF

# ArccosTest.java
cat << EOF > src/test/java/com/example/lab1/task1/utils/ArccosTest.java
package com.example.lab1.task1.utils;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

import static org.junit.jupiter.api.Assertions.*;

class ArccosTest {

    private static final double EPSILON = 1e-9;

    @Test
    @DisplayName("Test arccos(0.0) should be PI/2")
    void testArccosZero() {
        assertEquals(Math.PI / 2.0, Arccos.arccos(0.0), EPSILON);
    }

    @Test
    @DisplayName("Test arccos(1.0) should be 0.0")
    void testArccosOne() {
        assertEquals(0.0, Arccos.arccos(1.0), EPSILON);
    }

    @Test
    @DisplayName("Test arccos(-1.0) should be PI")
    void testArccosMinusOne() {
        assertEquals(Math.PI, Arccos.arccos(-1.0), EPSILON);
    }

    @ParameterizedTest(name = "Test arccos({0}) should be NaN for values outside [-1, 1]")
    @ValueSource(doubles = { -1.1, -2.0, 1.1, 2.0, Double.POSITIVE_INFINITY, Double.NEGATIVE_INFINITY })
    void testArccosOutsideDomain(double x) {
        assertTrue(Double.isNaN(Arccos.arccos(x)));
    }

    @Test
    @DisplayName("Test arccos(NaN) should be NaN")
    void testArccosNaN() {
        assertTrue(Double.isNaN(Arccos.arccos(Double.NaN)));
    }

    @ParameterizedTest(name = "Test arccos({0}) with {1} terms")
    @CsvSource({
            "0.5, 100",
            "-0.5, 100",
            "0.707106781, 100",
            "-0.707106781, 100",
            "0.866025404, 100",
            "-0.866025404, 100",
            "0.99, 100",
            "-0.99, 100",
            "0.01, 100",
            "-0.01, 100",
            "0.5, 10",
            "0.5, 50"
    })
    void testArccosWithVariousInputsAndTerms(double x, int n) {
        double expected = Math.acos(x);
        double actual = Arccos.arccos(x, n);
        assertEquals(expected, actual, EPSILON, "Testing arccos(" + x + ") with " + n + " terms");
    }

    @ParameterizedTest(name = "Test arccos({0}) default terms")
    @ValueSource(doubles = {
            0.5, -0.5, 0.707106781, -0.707106781, 0.866025404, -0.866025404, 0.9, -0.9, 0.1, -0.1
    })
    void testArccosDefaultTerms(double x) {
        double expected = Math.acos(x);
        double actual = Arccos.arccos(x);
        assertEquals(expected, actual, EPSILON, "Testing arccos(" + x + ") with default terms");
    }

    @Test
    @DisplayName("Test arccos(0.0) with custom terms should be PI/2")
    void testArccosZeroWithCustomTerms() {
        assertEquals(Math.PI / 2.0, Arccos.arccos(0.0, 5), EPSILON);
        assertEquals(Math.PI / 2.0, Arccos.arccos(0.0, 1), EPSILON);
    }

    @Test
    @DisplayName("Test arccos(1.0) with custom terms should be 0.0")
    void testArccosOneWithCustomTerms() {
        assertEquals(0.0, Arccos.arccos(1.0, 5), EPSILON);
    }

    @Test
    @DisplayName("Test arccos(-1.0) with custom terms should be PI")
    void testArccosMinusOneWithCustomTerms() {
        assertEquals(Math.PI, Arccos.arccos(-1.0, 5), EPSILON);
    }

    @Test
    @DisplayName("Test arccos(x) with very few terms, expecting less accuracy")
    void testArccosFewTerms() {
        double x = 0.5;
        double expected = Math.acos(x);
        assertNotEquals(expected, Arccos.arccos(x, 1), EPSILON);
        assertEquals(expected, Arccos.arccos(x, 5), 1e-3);
    }

    @Test
    @DisplayName("Test arccos(x) with many terms, expecting high accuracy")
    void testArccosManyTerms() {
        double x = 0.5;
        double expected = Math.acos(x);
        assertEquals(expected, Arccos.arccos(x, 200), EPSILON);
    }
}
EOF

# .gitignore
cat << EOF > .gitignore
target/
.idea/
*.iml
EOF

echo "Проект Maven '$PROJECT_DIR' успешно создан."
echo "Для сборки и тестирования перейдите в директорию '$PROJECT_DIR' и используйте 'mvn clean install' и 'mvn test'."