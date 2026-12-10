// Reto 2 · Secuencia de Collatz (while)
// Lee n (1 a 10000). Si n es par: n / 2. Si es impar: 3n + 1. Termina al llegar a 1. Muestra los pasos.
//
// Entrada  →  Salida
//   1      →  Pasos: 0
//   2      →  Pasos: 1
//   6      →  Pasos: 8     (6 3 10 5 16 8 4 2 1)
//   7      →  Pasos: 16
//   27     →  Pasos: 111
//
// Versiones: A = while · B = while mostrando la secuencia · C = do-while (FALLA con n = 1: da 3 pasos)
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
        int n = int.Parse(Console.ReadLine());
        int pasos = 0;
        while (n != 1)
        {
            if (n % 2 == 0)
                n = n / 2;
            else
                n = 3 * n + 1;
            pasos++;
        }
        Console.WriteLine("Pasos: " + pasos);
    }

    static void VersionB()
    {
        int n = int.Parse(Console.ReadLine());
        int pasos = 0;
        Console.Write(n);
        while (n != 1)
        {
            if (n % 2 == 0)
                n = n / 2;
            else
                n = 3 * n + 1;
            Console.Write(" " + n);
            pasos++;
        }
        Console.WriteLine();
        Console.WriteLine("Pasos: " + pasos);
    }

    static void VersionC()
    {
        int n = int.Parse(Console.ReadLine());
        int pasos = 0;
        do
        {
            if (n % 2 == 0)
                n = n / 2;
            else
                n = 3 * n + 1;
            pasos++;
        } while (n != 1);
        Console.WriteLine("Pasos: " + pasos);
    }
}
