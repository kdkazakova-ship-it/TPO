package com.example.lab1.task1.utils;

public class Arccos {

    public static double arccos(double x) {
        return arccos(x, 100); // Количество итераций по умолчанию 100 достаточно при оптимизации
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



        double arcsinArgument;
        if (x >= 0) {

            arcsinArgument = Math.sqrt((1.0 - x) / 2.0);
            return 2.0 * arcsinSeries(arcsinArgument, n);
        } else {

            arcsinArgument = Math.sqrt((1.0 + x) / 2.0);
            return Math.PI - 2.0 * arcsinSeries(arcsinArgument, n);
        }
    }


    private static double arcsinSeries(double y, int n) {

        if (Double.isNaN(y) || Math.abs(y) > 1.0 + Double.MIN_NORMAL) {
             return Double.NaN;
        }
        if (y == 0.0) {
            return 0.0;
        }



        double arcsinSum = y;
        double currentTerm = y;
        

        final double REL_TOLERANCE = 1e-15; 
        final double ABS_TOLERANCE = Double.MIN_NORMAL;

        for (int k = 0; k < n; k++) {
            double termFactor = (2.0 * k + 1.0) * (2.0 * k + 1.0) / ((2.0 * k + 2.0) * (2.0 * k + 3.0));
            double nextTerm = currentTerm * y * y * termFactor;
            

            if (Math.abs(nextTerm) < REL_TOLERANCE * Math.abs(arcsinSum) || Math.abs(nextTerm) < ABS_TOLERANCE) { 
                break;
            }

            arcsinSum += nextTerm;
            currentTerm = nextTerm;
        }
        return arcsinSum;
    }
}