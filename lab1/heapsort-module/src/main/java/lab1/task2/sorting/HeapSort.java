package lab1.task2.sorting;


/**
 * Реализация алгоритма пирамидальной сортировки (HeapSort).
 * Пирамидальная сортировка - это алгоритм сортировки на основе сравнений,
 * который использует бинарную кучу (heap) для сортировки элементов.
 */
public class HeapSort {
  /**
   * Сортирует массив целых чисел с использованием алгоритма пирамидальной сортировки.
   *
   * @param arr Массив для сортировки.
   */
  public void sort(int[] arr) {
    
    int n = arr.length;

    
    for (int i = n / 2 - 1; i >= 0; i--) {
      heapify(arr, n, i);
    }
    
    
    for (int i = n - 1; i > 0; i--) {
      int temp = arr[0];
      arr[0] = arr[i];
      arr[i] = temp;
      heapify(arr, i, 0);
    }
 
  }




  /**
   * Восстанавливает свойство max-кучи для поддерева с корнем 'i'.
   *
   * @param arr Массив, представляющий кучу.
   * @param n   Размер кучи.
   * @param i   Индекс корня поддерева.
   */
  public void heapify(int[] arr, int n, int i) {
 
    int largest = i; 
    int left = 2 * i + 1; 
    int right = 2 * i + 2;
 
    if (left < n && arr[left] > arr[largest]) {
      largest = left;
    }

    if (right < n && arr[right] > arr[largest]) {
      largest = right;
    }

 
    if (largest != i) {
      int swap = arr[i];
      arr[i] = arr[largest];
      arr[largest] = swap;
      heapify(arr, n, largest);
    }
 
  }

 
 
}