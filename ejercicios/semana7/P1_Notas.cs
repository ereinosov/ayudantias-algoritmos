// Problema 1 · Notas del curso (for)
// Lee n y luego n notas (0 a 10). Muestra el promedio, cuántas aprueban (7 o más) y la nota más alta.
//
// Entrada (una por línea)  →  Salida
//   4, 8, 5, 10, 7         →  Promedio: 7.5 · Aprobados: 3 · Mayor: 10
//   3, 4, 5, 6             →  Promedio: 5 · Aprobados: 0 · Mayor: 6
//   1, 7                   →  Promedio: 7 · Aprobados: 1 · Mayor: 7
//
// Versiones: A = for · B = while
#nullable disable
using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        CultureInfo.CurrentCulture = CultureInfo.InvariantCulture;   // decimales con punto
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
        double suma = 0, mayor = 0;
        int aprobados = 0;
        for (int i = 1; i <= n; i++)
        {
            double nota = double.Parse(Console.ReadLine());
            suma += nota;
            if (nota >= 7) aprobados++;
            if (nota > mayor) mayor = nota;
        }
        Console.WriteLine("Promedio: " + suma / n);
        Console.WriteLine("Aprobados: " + aprobados);
        Console.WriteLine("Mayor: " + mayor);
    }

    static void VersionB()
    {
        int n = int.Parse(Console.ReadLine());
        double suma = 0, mayor = 0;
        int aprobados = 0;
        int i = 1;
        while (i <= n)
        {
            double nota = double.Parse(Console.ReadLine());
            suma += nota;
            if (nota >= 7) aprobados++;
            if (nota > mayor) mayor = nota;
            i++;
        }
        Console.WriteLine("Promedio: " + suma / n);
        Console.WriteLine("Aprobados: " + aprobados);
        Console.WriteLine("Mayor: " + mayor);
    }
}
