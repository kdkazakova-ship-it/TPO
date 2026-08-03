package lab1.task2.sorting;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

import org.mockito.Mockito;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.intThat;

public class HeapSortHeapifyTest {

  private HeapSort heapSort;

  @BeforeEach
  void setUp() {
    heapSort = new HeapSort();
  }

  /**
   * Проверяет, является ли подмассив (куча) max-кучей.
   * Этот метод проверяет всю кучу от индекса 0 до n-1.
   *
   * @param arr Массив для проверки.
   * @param n   Эффективный размер кучи (количество элементов в куче).
   * @return true, если это max-куча, false в противном случае.
   */
  private boolean isMaxHeap(int[] arr, int n) {
    if (n <= 1) {
      return true;
    }

    for (int i = 0; i < n / 2; i++) {
      int leftChild = 2 * i + 1;
      int rightChild = 2 * i + 2;


      if (leftChild < n && arr[i] < arr[leftChild]) {
        return false;
      }

      if (rightChild < n && arr[i] < arr[rightChild]) {
        return false;
      }
    }
    return true;
  }



  @Test
  @DisplayName("heapify для пустого массива")
  void testHeapifyEmptyArray() {
    int[] arr = {};
    assertDoesNotThrow(() -> heapSort.heapify(arr, 0, 0));
    assertArrayEquals(new int[]{}, arr);
    assertTrue(isMaxHeap(arr, 0));
  }

  @Test
  @DisplayName("heapify для массива из одного элемента")
  void testHeapifySingleElementArray() {
    int[] arr = {7};
    int[] expected = {7};
    heapSort.heapify(arr, 1, 0);
    assertArrayEquals(expected, arr);
    assertTrue(isMaxHeap(arr, 1));
  }

  @Test
  @DisplayName("heapify для узла-листа (нет потомков) в уже max-куче")
  void testHeapifyLeafNodeInMaxHeap() {

    int[] arr = {20, 10, 5};
    int[] original = arr.clone();
    heapSort.heapify(arr, arr.length, 2);
    assertArrayEquals(original, arr, "Листовой узел не должен изменяться при heapify");
    assertTrue(isMaxHeap(arr, arr.length), "Массив должен оставаться max-кучей");
  }

  @Test
  @DisplayName("heapify для узла, у которого левый потомок больше корня")
  void testHeapifyLeftChildLargerThanRoot() {
    int[] arr = {5, 10, 3};
    int[] expected = {10, 5, 3};
    heapSort.heapify(arr, arr.length, 0);
    assertArrayEquals(expected, arr);
    assertTrue(isMaxHeap(arr, arr.length));
  }

  @Test
  @DisplayName("heapify для узла, у которого правый потомок больше корня")
  void testHeapifyRightChildLargerThanRoot() {
    int[] arr = {5, 3, 10};
    int[] expected = {10, 3, 5};
    heapSort.heapify(arr, arr.length, 0);
    assertArrayEquals(expected, arr);
    assertTrue(isMaxHeap(arr, arr.length));
  }

  @Test
  @DisplayName("heapify для узла, где оба потомка больше, но левый больше правого")
  void testHeapifyBothChildrenLargerLeftWins() {
    int[] arr = {5, 12, 10, 1, 2};
    int[] expected = {12, 5, 10, 1, 2};
    heapSort.heapify(arr, arr.length, 0);
    assertArrayEquals(expected, arr);
    assertTrue(isMaxHeap(arr, arr.length));
  }

  @Test
  @DisplayName("heapify для узла, где оба потомка больше, но правый больше левого")
  void testHeapifyBothChildrenLargerRightWins() {
    int[] arr = {5, 10, 12, 1, 2};
    int[] expected = {12, 10, 5, 1, 2};
    heapSort.heapify(arr, arr.length, 0);
    assertArrayEquals(expected, arr);
    assertTrue(isMaxHeap(arr, arr.length));
  }

  @Test
  @DisplayName("heapify для уже корректного поддерева")
  void testHeapifyAlreadyMaxHeap() {
    int[] arr = {10, 5, 3, 1, 2};
    int[] original = arr.clone();
    heapSort.heapify(arr, arr.length, 0);
    assertArrayEquals(original, arr, "Куча не должна меняться, если уже max-куча");
    assertTrue(isMaxHeap(arr, arr.length));
  }

  @Test
  @DisplayName("heapify с рекурсивным спуском (многоуровневый)")
  void testHeapifyMultiLevelRecursive() {
    int[] arr = {1, 10, 3, 5, 2, 8, 4};
    int[] expected = {10, 5, 3, 1, 2, 8, 4};
    heapSort.heapify(arr, arr.length, 0);
    assertArrayEquals(expected, arr);
  }

  @Test
  @DisplayName("heapify с рекурсивным спуском и большим размером кучи")
  void testHeapifyLargeHeapMultiLevelRecursive() {
    int[] arr = {1, 4, 3, 7, 8, 9, 10, 14, 16};
    int[] expected = {4, 8, 3, 7, 1, 9, 10, 14, 16};

    heapSort.heapify(arr, arr.length, 0);
    assertArrayEquals(expected, arr);

  }

  @Test
  @DisplayName("heapify для кучи с n меньше, чем arr.length")
  void testHeapifyPartialArray() {
    int[] arr = {10, 5, 20, 3, 15};
    int[] originalFullArray = arr.clone();
    int[] expectedHeapPart = {20, 5, 10}; // Если n=3 и i=0, то {10, 5, 20} -> {20, 5, 10}
    int n = 3;
    heapSort.heapify(arr, n, 0);


    assertArrayEquals(expectedHeapPart, new int[]{arr[0], arr[1], arr[2]});

    assertEquals(originalFullArray[3], arr[3]);
    assertEquals(originalFullArray[4], arr[4]);

    assertTrue(isMaxHeap(new int[]{arr[0], arr[1], arr[2]}, n));
  }

  @Test
  @DisplayName("heapify с отрицательными числами")
  void testHeapifyNegativeNumbers() {
    int[] arr1 = {5, -10, 3, -15, -2};
    int[] expected1 = {5, -10, 3, -15, -2}; // Здесь 5 уже корень, потомки меньше.
    heapSort.heapify(arr1, arr1.length, 0);
    assertArrayEquals(expected1, arr1);


    int[] arr2 = {-5, -10, -3};
    int[] expected2 = {-3, -10, -5}; // -5 (корень), левый -10, правый -3. -3 > -5. Меняем местами.
    // { -3, -10, -5 }
    heapSort.heapify(arr2, arr2.length, 0);
    assertArrayEquals(expected2, arr2);
    assertTrue(isMaxHeap(arr2, arr2.length), "arr2 должен быть max-кучей после heapify(0)");


    int[] arr3 = {-5, -3, -10};
    int[] expected3 = {-3, -5, -10}; // -5 (корень), левый -3, правый -10. -3 > -5. Меняем местами.
    // { -3, -5, -10 }
    heapSort.heapify(arr3, arr3.length, 0);
    assertArrayEquals(expected3, arr3);
    assertTrue(isMaxHeap(arr3, arr3.length), "arr3 должен быть max-кучей после heapify(0)");
  }

  @Test
  @DisplayName("heapify с дубликатами, которые не меняют порядок")
  void testHeapifyDuplicatesNoChange() {
    int[] arr = {10, 10, 5, 3, 2};
    int[] original = arr.clone();
    heapSort.heapify(arr, arr.length, 0);
    assertArrayEquals(original, arr);
    assertTrue(isMaxHeap(arr, arr.length));
  }

  @Test
  @DisplayName("heapify с дубликатами, требующими изменения")
  void testHeapifyDuplicatesWithChange() {
    int[] arr = {5, 10, 10, 3, 2};
    int[] expected = {10, 5, 10, 3, 2}; // 5 (root), 10 (left), 10 (right). Первый 10 (left) будет выбран largest. Swap с 5.
    heapSort.heapify(arr, arr.length, 0);
    assertArrayEquals(expected, arr);
    assertTrue(isMaxHeap(arr, arr.length));
  }

  @Test
  @DisplayName("heapify с n=0")
  void testHeapifyWithZeroN() {
    int[] arr = {1, 2, 3};
    int[] original = arr.clone();
    assertDoesNotThrow(() -> heapSort.heapify(arr, 0, 0));
    assertArrayEquals(original, arr, "Массив не должен измениться при n=0");
  }

  @Test
  @DisplayName("heapify с i за пределами n (но в пределах arr.length)")
  void testHeapifyWithIOutOfBoundsN() {
    int[] arr = {10, 5, 20};
    int[] original = arr.clone();
    assertDoesNotThrow(() -> heapSort.heapify(arr, 3, 3)); // i=3, n=3. i >= n, поэтому ничего не происходит.
    assertArrayEquals(original, arr, "Массив не должен измениться при i >= n");
  }

  @Test
  @DisplayName("heapify с i, который сам является largest, но не корректным потомком")
  void testHeapifySelfLargestNoRecursiveCall() {
    int[] arr = {10, 5, 3};
    int[] original = arr.clone();

    HeapSort spyHeapSort = Mockito.spy(heapSort);

    spyHeapSort.heapify(arr, arr.length, 0);

    assertArrayEquals(original, arr);
    assertTrue(isMaxHeap(arr, arr.length));

    // Проверяем, что heapify вызывается один раз для начального индекса
    Mockito.verify(spyHeapSort, Mockito.times(1)).heapify(Mockito.eq(arr), Mockito.eq(arr.length), Mockito.eq(0));

    // Проверяем, что рекурсивный вызов heapify для другого индекса не происходит
    Mockito.verify(spyHeapSort, Mockito.never()).heapify(Mockito.any(), Mockito.anyInt(), intThat(idx -> idx != 0));
  }

  // --- ДОБАВЛЕННЫЕ ТЕСТЫ ---

  @Test
  @DisplayName("heapify: Только левый потомок, он больше корня (T2 истинно, T3 истинно, T4 ложно)")
  void testHeapifyOnlyLeftChildLargerThanRoot() {

    int[] arr = {1, 5, 3};
    int n = 2;
    int[] expected = {5, 1, 3};

    heapSort.heapify(arr, n, 0);

    assertArrayEquals(new int[]{5, 1}, new int[]{arr[0], arr[1]});
    assertEquals(3, arr[2], "Элементы вне n не должны меняться");
    assertTrue(isMaxHeap(new int[]{arr[0], arr[1]}, n));
  }

  @Test
  @DisplayName("heapify: Tройное равенство arr[i] == arr[left] == arr[right] (не меняет порядок)")
  void testHeapifyTripleEqualityNoChange() {

    int[] arr = {10, 10, 10, 5, 3};
    int[] original = arr.clone();

    heapSort.heapify(arr, arr.length, 0);

    assertArrayEquals(original, arr, "При тройном равенстве не должно быть изменений, если корень является 'largest'");
    assertTrue(isMaxHeap(arr, arr.length));
  }
}