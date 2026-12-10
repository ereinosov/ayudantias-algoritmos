// Problema 4 · Raíz digital (ciclos anidados)
// Suma los dígitos de n. Si el resultado tiene más de un dígito, repite con ese resultado.
//
// Entrada  →  Salida
//   9875   →  2     (9+8+7+5 = 29 → 2+9 = 11 → 1+1 = 2)
//   38     →  2
//   999    →  9
//   5      →  5
//   10     →  1
//   0      →  0
//
// Versiones: A = while por fuera · B = do-while por fuera (las dos son correctas)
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
        while (n >= 10)
        {
            int suma = 0;
            while (n > 0)
            {
                suma += n % 10;
                n /= 10;
            }
            n = suma;
        }
        Console.WriteLine(n);
    }

    static void VersionB()
    {
        int n = int.Parse(Console.ReadLine());
        do
        {
            int suma = 0;
            while (n > 0)
            {
                suma += n % 10;
                n /= 10;
            }
            n = suma;
        } while (n >= 10);
        Console.WriteLine(n);
    }
}
