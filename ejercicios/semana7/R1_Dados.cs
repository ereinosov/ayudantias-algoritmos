// Reto 1 · Pares de dados (ciclos anidados)
// Lee s (2 a 12). Muestra las parejas de dos dados (1 a 6) cuya suma es s y cuántas hay.
//
// Entrada  →  Salida
//   2      →  1 y 1 · Combinaciones: 1
//   5      →  1 y 4 / 2 y 3 / 3 y 2 / 4 y 1 · Combinaciones: 4
//   7      →  6 parejas · Combinaciones: 6
//   8      →  Combinaciones: 5
//   12     →  6 y 6 · Combinaciones: 1
//
// Versiones: A = dos for anidados · B = un solo for · C = FALLA (b no vuelve a 1; con 7 cuenta solo 1)
#nullable disable
using System;

class Program
{
    static void Main()
    {
        Console.Write("Versión (A/B/C): ");
        switch (Console.ReadLine().Trim().ToUpper())
        {
            case "A": VersionA(); break;
            case "B": VersionB(); break;
            case "C": VersionC(); break;
            default: Console.WriteLine("Versión no válida"); break;
        }
    }

    static void VersionA()
    {
        int s = int.Parse(Console.ReadLine());
        int cantidad = 0;
        for (int a = 1; a <= 6; a++)
        {
            for (int b = 1; b <= 6; b++)
            {
                if (a + b == s)
                {
                    Console.WriteLine(a + " y " + b);
                    cantidad++;
                }
            }
        }
        Console.WriteLine("Combinaciones: " + cantidad);
    }

    static void VersionB()
    {
        int s = int.Parse(Console.ReadLine());
        int cantidad = 0;
        for (int a = 1; a <= 6; a++)
        {
            int b = s - a;
            if (b >= 1 && b <= 6)
            {
                Console.WriteLine(a + " y " + b);
                cantidad++;
            }
        }
        Console.WriteLine("Combinaciones: " + cantidad);
    }

    static void VersionC()
    {
        int s = int.Parse(Console.ReadLine());
        int cantidad = 0;
        int b = 1;   // error: se declara fuera y nunca se reinicia
        for (int a = 1; a <= 6; a++)
        {
            while (b <= 6)
            {
                if (a + b == s)
                {
                    Console.WriteLine(a + " y " + b);
                    cantidad++;
                }
                b++;
            }
        }
        Console.WriteLine("Combinaciones: " + cantidad);
    }
}
