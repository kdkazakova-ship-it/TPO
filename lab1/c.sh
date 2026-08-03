#!/bin/bash

# Имя корневой папки проекта
PROJECT_DIR="heapsort-module"
GROUP_ID="lab1.task2"
ARTIFACT_ID="heapsort-module"
VERSION="1.0-SNAPSHOT"

echo "Создание структуры проекта Maven: $PROJECT_DIR"

# Создание корневой директории проекта
mkdir -p "$PROJECT_DIR"
cd "$PROJECT_DIR" || exit

# Создание стандартных Maven директорий
mkdir -p src/main/java/${GROUP_ID//.//}/sorting
mkdir -p src/main/java/${GROUP_ID//.//}/
mkdir -p src/test/java/${GROUP_ID//.//}/sorting

echo "Создание pom.xml..."
cat << EOF > pom.xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>${GROUP_ID}</groupId>
    <artifactId>${ARTIFACT_ID}</artifactId>
    <version>${VERSION}</version>

    <properties>
        <maven.compiler.source>11</maven.compiler.source>
        <maven.compiler.target>11</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <!-- JUnit 5 -->
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter-api</artifactId>
            <version>5.10.0</version>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter-engine</artifactId>
            <version>5.10.0</version>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-surefire-plugin</artifactId>
                <version>3.2.5</version>
            </plugin>
             <plugin>
                <groupId>org.codehaus.mojo</groupId>
                <artifactId>exec-maven-plugin</artifactId>
                <version>3.1.0</version>
                <executions>
                    <execution>
                        <goals>
                            <goal>java</goal>
                        </goals>
                    </execution>
                </executions>
                <configuration>
                    <mainClass>${GROUP_ID}.App</mainClass>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
EOF

echo "Создание HeapSort.java..."
cat << 'EOF_HEAPSORT' > src/main/java/${GROUP_ID//.//}/sorting/HeapSort.java
package lab1.task2.sorting;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * Реализация алгоритма пирамидальной сортировки (HeapSort).
 * Пирамидальная сортировка - это алгоритм сортировки на основе сравнений,
 * который использует бинарную кучу (heap) для сортировки элементов.
 */
public class HeapSort {

  // Список для отслеживания "характерных точек" для тестирования
  private static List<String> executionLog;

  /**
   * Сортирует массив целых чисел с использованием алгоритма пирамидальной сортировки.
   *
   * @param arr Массив для сортировки.
   */
  public void sort(int[] arr) {
    executionLog = new ArrayList<>();
    int n = arr.length;

    // Построение max-кучи (перегруппировка массива)
    logPoint("Начало построения max-кучи");
    for (int i = n / 2 - 1; i >= 0; i--) {
      heapify(arr, n, i);
    }
    logPoint("Завершение построения max-кучи");

    // Один за другим извлекаем элементы из кучи
    logPoint("Начало извлечения элементов из кучи и сортировки");
    for (int i = n - 1; i > 0; i--) {
      // Перемещаем текущий корень в конец
      logPoint("Обмен arr[0] и arr[" + i + "]");
      int temp = arr[0];
      arr[0] = arr[i];
      arr[i] = temp;

      // Вызываем heapify на уменьшенной куче
      logPoint("Вызов heapify для уменьшенной кучи с размером " + i + " и корнем 0");
      heapify(arr, i, 0);
    }
    logPoint("Завершение извлечения элементов и сортировки");
  }

  /**
   * Восстанавливает свойство max-кучи для поддерева с корнем 'i'.
   *
   * @param arr Массив, представляющий кучу.
   * @param n   Размер кучи.
   * @param i   Индекс корня поддерева.
   */
  void heapify(int[] arr, int n, int i) {
    logPoint("Вход в heapify для индекса " + i + ", размер кучи " + n);
    int largest = i; // Инициализируем largest как корень
    int left = 2 * i + 1; // Левый потомок
    int right = 2 * i + 2; // Правый потомок

    // Если левый потомок больше корня
    if (left < n && arr[left] > arr[largest]) {
      largest = left;
      logPoint("Левый потомок arr[" + left + "] > arr[" + i + "], largest = " + left);
    }

    // Если правый потомок больше, чем largest на данный момент
    if (right < n && arr[right] > arr[largest]) {
      largest = right;
      logPoint("Правый потомок arr[" + right + "] > arr[largest], largest = " + right);
    }

    // Если largest не является корнем
    if (largest != i) {
      logPoint("Обмен arr[" + i + "] и arr[" + largest + "]");
      int swap = arr[i];
      arr[i] = arr[largest];
      arr[largest] = swap;

      // Рекурсивно восстанавливаем свойство max-кучи для затронутого поддерева
      logPoint("Рекурсивный вызов heapify для индекса " + largest);
      heapify(arr, n, largest);
    }
    logPoint("Выход из heapify для индекса " + i);
  }

  /**
   * Добавляет точку выполнения в лог.
   *
   * @param point Описание характерной точки.
   */
  private static void logPoint(String point) {
    if (executionLog != null) {
      executionLog.add(point);
    }
  }

  /**
   * Возвращает лог выполнения алгоритма.
   *
   * @return Список строк, описывающих характерные точки выполнения.
   */
  public List<String> getExecutionLog() {
    return executionLog;
  }
}
EOF_HEAPSORT

echo "Создание HeapSortTest.java..."
cat << 'EOF_HEAPSORTTEST' > src/test/java/${GROUP_ID//.//}/sorting/HeapSortTest.java
package lab1.task2.sorting;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class HeapSortTest {

  private HeapSort heapSort;

  @BeforeEach
  void setUp() {
    heapSort = new HeapSort();
  }

  @Test
  @DisplayName("Проверка сортировки пустого массива")
  void testEmptyArray() {
    int[] arr = {};
    heapSort.sort(arr);
    assertArrayEquals(new int[]{}, arr);
  }

  @Test
  @DisplayName("Проверка сортировки массива из одного элемента")
  void testSingleElementArray() {
    int[] arr = {5};
    heapSort.sort(arr);
    assertArrayEquals(new int[]{5}, arr);
  }

  @Test
  @DisplayName("Проверка сортировки уже отсортированного массива")
  void testSortedArray() {
    int[] arr = {1, 2, 3, 4, 5};
    heapSort.sort(arr);
    assertArrayEquals(new int[]{1, 2, 3, 4, 5}, arr);
  }

  @Test
  @DisplayName("Проверка сортировки массива в обратном порядке")
  void testReverseSortedArray() {
    int[] arr = {5, 4, 3, 2, 1};
    heapSort.sort(arr);
    assertArrayEquals(new int[]{1, 2, 3, 4, 5}, arr);
  }

  @Test
  @DisplayName("Проверка сортировки массива со случайными элементами")
  void testRandomArray() {
    int[] arr = {4, 1, 3, 9, 7};
    heapSort.sort(arr);
    assertArrayEquals(new int[]{1, 3, 4, 7, 9}, arr);
  }

  @Test
  @DisplayName("Проверка сортировки массива с дублирующимися элементами")
  void testArrayWithDuplicates() {
    int[] arr = {4, 2, 4, 1, 3, 2};
    heapSort.sort(arr);
    assertArrayEquals(new int[]{1, 2, 2, 3, 4, 4}, arr);
  }

  @Test
  @DisplayName("Проверка последовательности характерных точек для небольшого массива")
  void testExecutionLogSmallArray() {
    int[] arr = {4, 1, 3, 2};
    heapSort.sort(arr);

    List<String> expectedLog = Arrays.asList(
      "Начало построения max-кучи",
      "Вход в heapify для индекса 1, размер кучи 4",
      "Левый потомок arr[3] > arr[1], largest = 3",
      "Обмен arr[1] и arr[3]",
      "Рекурсивный вызов heapify для индекса 3",
      "Вход в heapify для индекса 3, размер кучи 4",
      "Выход из heapify для индекса 3",
      "Выход из heapify для индекса 1",
      "Вход в heapify для индекса 0, размер кучи 4",
      "Левый потомок arr[1] > arr[0], largest = 1",
      "Обмен arr[0] и arr[1]",
      "Рекурсивный вызов heapify для индекса 1",
      "Вход в heapify для индекса 1, размер кучи 4",
      "Правый потомок arr[3] > arr[1], largest = 3",
      "Обмен arr[1] и arr[3]",
      "Рекурсивный вызов heapify для индекса 3",
      "Вход в heapify для индекса 3, размер кучи 4",
      "Выход из heapify для индекса 3",
      "Выход из heapify для индекса 1",
      "Выход из heapify для индекса 0",
      "Завершение построения max-кучи",
      "Начало извлечения элементов из кучи и сортировки",
      "Обмен arr[0] и arr[3]",
      "Вызов heapify для уменьшенной кучи с размером 3 и корнем 0",
      "Вход в heapify для индекса 0, размер кучи 3",
      "Левый потомок arr[1] > arr[0], largest = 1",
      "Обмен arr[0] и arr[1]",
      "Рекурсивный вызов heapify для индекса 1",
      "Вход в heapify для индекса 1, размер кучи 3",
      "Выход из heapify для индекса 1",
      "Выход из heapify для индекса 0",
      "Обмен arr[0] и arr[2]",
      "Вызов heapify для уменьшенной кучи с размером 2 и корнем 0",
      "Вход в heapify для индекса 0, размер кучи 2",
      "Левый потомок arr[1] > arr[0], largest = 1",
      "Обмен arr[0] и arr[1]",
      "Рекурсивный вызов heapify для индекса 1",
      "Вход в heapify для индекса 1, размер кучи 2",
      "Выход из heapify для индекса 1",
      "Выход из heapify для индекса 0",
      "Обмен arr[0] и arr[1]",
      "Вызов heapify для уменьшенной кучи с размером 1 и корнем 0",
      "Вход в heapify для индекса 0, размер кучи 1",
      "Выход из heapify для индекса 0",
      "Завершение извлечения элементов и сортировки"
    );

    List<String> actualLog = heapSort.getExecutionLog();
    assertEquals(expectedLog.size(), actualLog.size(), "Размер лога не совпадает");

    for (int i = 0; i < expectedLog.size(); i++) {
      assertEquals(expectedLog.get(i), actualLog.get(i), "Несовпадение в точке " + i);
    }
  }


  @Test
  @DisplayName("Проверка последовательности характерных точек для массива с повторяющимися элементами")
  void testExecutionLogDuplicates() {
    int[] arr = {3, 1, 3, 2};
    heapSort.sort(arr);

    // Эталонная последовательность для {3, 1, 3, 2}
    List<String> expectedLog = Arrays.asList(
      "Начало построения max-кучи",
      "Вход в heapify для индекса 1, размер кучи 4",
      "Выход из heapify для индекса 1",
      "Вход в heapify для индекса 0, размер кучи 4",
      "Левый потомок arr[1] > arr[0], largest = 1",
      "Правый потомок arr[2] > arr[1], largest = 2",
      "Обмен arr[0] и arr[2]",
      "Рекурсивный вызов heapify для индекса 2",
      "Вход в heapify для индекса 2, размер кучи 4",
      "Выход из heapify для индекса 2",
      "Выход из heapify для индекса 0",
      "Завершение построения max-кучи",
      "Начало извлечения элементов из кучи и сортировки",
      "Обмен arr[0] и arr[3]",
      "Вызов heapify для уменьшенной кучи с размером 3 и корнем 0",
      "Вход в heapify для индекса 0, размер кучи 3",
      "Левый потомок arr[1] > arr[0], largest = 1",
      "Обмен arr[0] и arr[1]",
      "Рекурсивный вызов heapify для индекса 1",
      "Вход в heapify для индекса 1, размер кучи 3",
      "Выход из heapify для индекса 1",
      "Выход из heapify для индекса 0",
      "Обмен arr[0] и arr[2]",
      "Вызов heapify для уменьшенной кучи с размером 2 и корнем 0",
      "Вход в heapify для индекса 0, размер кучи 2",
      "Левый потомок arr[1] > arr[0], largest = 1",
      "Обмен arr[0] и arr[1]",
      "Рекурсивный вызов heapify для индекса 1",
      "Вход в heapify для индекса 1, размер кучи 2",
      "Выход из heapify для индекса 1",
      "Выход из heapify для индекса 0",
      "Обмен arr[0] и arr[1]",
      "Вызов heapify для уменьшенной кучи с размером 1 и корнем 0",
      "Вход в heapify для индекса 0, размер кучи 1",
      "Выход из heapify для индекса 0",
      "Завершение извлечения элементов и сортировки"
    );

    List<String> actualLog = heapSort.getExecutionLog();
    assertEquals(expectedLog.size(), actualLog.size(), "Размер лога не совпадает");

    for (int i = 0; i < expectedLog.size(); i++) {
      assertEquals(expectedLog.get(i), actualLog.get(i), "Несовпадение в точке " + i);
    }
  }


  @Test
  @DisplayName("Проверка последовательности характерных точек для большего массива")
  void testExecutionLogLargerArray() {
    int[] arr = {12, 11, 13, 5, 6, 7};
    heapSort.sort(arr);

    // Эталонная последовательность для {12, 11, 13, 5, 6, 7}
    List<String> expectedLog = Arrays.asList(
      "Начало построения max-кучи",
      "Вход в heapify для индекса 2, размер кучи 6",
      "Выход из heapify для индекса 2",
      "Вход в heapify для индекса 1, размер кучи 6",
      "Левый потомок arr[3] > arr[1], largest = 3",
      "Обмен arr[1] и arr[3]",
      "Рекурсивный вызов heapify для индекса 3",
      "Вход в heapify для индекса 3, размер кучи 6",
      "Выход из heapify для индекса 3",
      "Выход из heapify для индекса 1",
      "Вход в heapify для индекса 0, размер кучи 6",
      "Левый потомок arr[1] > arr[0], largest = 1",
      "Правый потомок arr[2] > arr[1], largest = 2",
      "Обмен arr[0] и arr[2]",
      "Рекурсивный вызов heapify для индекса 2",
      "Вход в heapify для индекса 2, размер кучи 6",
      "Выход из heapify для индекса 2",
      "Выход из heapify для индекса 0",
      "Завершение построения max-кучи",
      "Начало извлечения элементов из кучи и сортировки",
      "Обмен arr[0] и arr[5]",
      "Вызов heapify для уменьшенной кучи с размером 5 и корнем 0",
      "Вход в heapify для индекса 0, размер кучи 5",
      "Левый потомок arr[1] > arr[0], largest = 1",
      "Обмен arr[0] и arr[1]",
      "Рекурсивный вызов heapify для индекса 1",
      "Вход в heapify для индекса 1, размер кучи 5",
      "Правый потомок arr[4] > arr[3], largest = 4",
      "Обмен arr[1] и arr[4]",
      "Рекурсивный вызов heapify для индекса 4",
      "Вход в heapify для индекса 4, размер кучи 5",
      "Выход из heapify для индекса 4",
      "Выход из heapify для индекса 1",
      "Выход из heapify для индекса 0",
      "Обмен arr[0] и arr[4]",
      "Вызов heapify для уменьшенной кучи с размером 4 и корнем 0",
      "Вход в heapify для индекса 0, размер кучи 4",
      "Правый потомок arr[2] > arr[1], largest = 2",
      "Обмен arr[0] и arr[2]",
      "Рекурсивный вызов heapify для индекса 2",
      "Вход в heapify для индекса 2, размер кучи 4",
      "Выход из heapify для индекса 2",
      "Выход из heapify для индекса 0",
      "Обмен arr[0] и arr[3]",
      "Вызов heapify для уменьшенной кучи с размером 3 и корнем 0",
      "Вход в heapify для индекса 0, размер кучи 3",
      "Левый потомок arr[1] > arr[0], largest = 1",
      "Обмен arr[0] и arr[1]",
      "Рекурсивный вызов heapify для индекса 1",
      "Вход в heapify для индекса 1, размер кучи 3",
      "Выход из heapify для индекса 1",
      "Выход из heapify для индекса 0",
      "Обмен arr[0] и arr[2]",
      "Вызов heapify для уменьшенной кучи с размером 2 и корнем 0",
      "Вход в heapify для индекса 0, размер кучи 2",
      "Левый потомок arr[1] > arr[0], largest = 1",
      "Обмен arr[0] и arr[1]",
      "Рекурсивный вызов heapify для индекса 1",
      "Вход в heapify для индекса 1, размер кучи 2",
      "Выход из heapify для индекса 1",
      "Выход из heapify для индекса 0",
      "Обмен arr[0] и arr[1]",
      "Вызов heapify для уменьшенной кучи с размером 1 и корнем 0",
      "Вход в heapify для индекса 0, размер кучи 1",
      "Выход из heapify для индекса 0",
      "Завершение извлечения элементов и сортировки"
    );

    List<String> actualLog = heapSort.getExecutionLog();
    assertEquals(expectedLog.size(), actualLog.size(), "Размер лога не совпадает");

    for (int i = 0; i < expectedLog.size(); i++) {
      assertEquals(expectedLog.get(i), actualLog.get(i), "Несовпадение в точке " + i + ":\nОжидалось: " + expectedLog.get(i) + "\nПолучено:   " + actualLog.get(i));
    }
  }
}
EOF_HEAPSORTTEST

echo "Создание App.java (демонстрационного класса)..."
cat << 'EOF_APP' > src/main/java/${GROUP_ID//.//}/App.java
package lab1.task2;

import lab1.task2.sorting.HeapSort;

import java.util.Arrays;
import java.util.List;

public class App {
  public static void main(String[] args) {
    int[] arr = {12, 11, 13, 5, 6, 7};
    System.out.println("Исходный массив: " + Arrays.toString(arr));

    HeapSort sorter = new HeapSort();
    sorter.sort(arr);

    System.out.println("Отсортированный массив: " + Arrays.toString(arr));

    List<String> executionLog = sorter.getExecutionLog();
    System.out.println("\nЛог выполнения алгоритма HeapSort:");
    for (String logEntry : executionLog) {
      System.out.println(logEntry);
    }

    int[] arr2 = {4, 1, 3, 2};
    System.out.println("\n---");
    System.out.println("Исходный массив 2: " + Arrays.toString(arr2));
    HeapSort sorter2 = new HeapSort(); // Создаем новый экземпляр для нового лога
    sorter2.sort(arr2);
    System.out.println("Отсортированный массив 2: " + Arrays.toString(arr2));
    System.out.println("\nЛог выполнения алгоритма HeapSort 2:");
    for (String logEntry : sorter2.getExecutionLog()) {
      System.out.println(logEntry);
    }
  }
}
EOF_APP

echo "Структура проекта создана. Вы можете перейти в папку '$PROJECT_DIR' и выполнить 'mvn clean install' или 'mvn test'."
echo "Для запуска демонстрационного приложения используйте: mvn clean compile exec:java -Dexec.mainClass=\"${GROUP_ID}.App\""