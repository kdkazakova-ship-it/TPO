package lab1.task2;

import java.util.Arrays;

import lab1.task2.sorting.HeapSort;

public class App {
  public static void main(String[] args) {
    int[] arr = {12, 11, 13, 5, 6, 7};
    System.out.println("Исходный массив: " + Arrays.toString(arr));

    HeapSort sorter = new HeapSort();
    sorter.sort(arr);

    System.out.println("Отсортированный массив: " + Arrays.toString(arr));


    int[] arr2 = {4, 1, 3, 2};
    System.out.println("\n---");
    System.out.println("Исходный массив 2: " + Arrays.toString(arr2));
    HeapSort sorter2 = new HeapSort(); // Создаем новый экземпляр для нового лога
    sorter2.sort(arr2);
    System.out.println("Отсортированный массив 2: " + Arrays.toString(arr2));
    
  }
}
