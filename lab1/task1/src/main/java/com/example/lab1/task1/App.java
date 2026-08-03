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
