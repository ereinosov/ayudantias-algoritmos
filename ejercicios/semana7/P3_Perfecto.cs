// Problema 3 · Número perfecto (for)
// Un número es perfecto si es igual a la suma de sus divisores propios (los menores que él).
// Lee un entero positivo n y di si es perfecto.
//
// Entrada  →  Salida
//   6      →  Es perfecto      (1 + 2 + 3)
//   28     →  Es perfecto
//   496    →  Es perfecto
//   12     →  No es perfecto   (1 + 2 + 3 + 4 + 6 = 16)
//   1      →  No es perfecto
//
// Versiones: A = for hasta n / 2 · B = do-while (FALLA con n = 1: dice "Es perfecto")
#nullable disable
using System;

class Program
{
    static void Main()
    {
        Console.Write("Versión (A/B): ");
        switch (Console.ReadLine().Trim().ToUpper())
        {
            case "A": VersionA(); break;
            case "B": VersionB(); break;
            default: Console.WriteLine("Versión no válida"); break;
        }
    }

    static void VersionA()
    {
        int n = int.Parse(Console.ReadLine());
        int suma = 0;
        for (int d = 1; d <= n / 2; d++)
        {
            if (n % d == 0)
                suma += d;
        }
        if (suma == n)
            Console.WriteLine("Es perfecto");
        else
            Console.WriteLine("No es perfecto");
    }

    static void VersionB()
    {
        int n = int.Parse(Console.ReadLine());
        int d = 1;
        int suma = 0;
        do
        {
            if (n % d == 0)
                suma += d;
            d++;
        } while (d <= n / 2);
        if (suma == n)
            Console.WriteLine("Es perfecto");
        else
            Console.WriteLine("No es perfecto");
    }
}
