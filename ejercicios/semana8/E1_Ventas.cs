// Ejemplo en la pizarra · Ventas de la semana
// Simula 7 días de ventas (entre $20 y $100). Muestra cada día, el total, el promedio y el mejor día.
// Versiones: A = for · B = while · C = do-while
// Con la misma semilla, las tres dan el mismo resultado.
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

    // Semilla: Enter = aleatoria; un número = misma secuencia en cada ejecución
    static Random CrearRandom()
    {
        Console.Write("Semilla (Enter = aleatoria): ");
        string s = Console.ReadLine().Trim();
        return s == "" ? new Random() : new Random(int.Parse(s));
    }

    static void VersionA()
    {
        Random r = CrearRandom();
        int total = 0, mejor = 0, diaMejor = 0;
        for (int dia = 1; dia <= 7; dia++)
        {
            int venta = r.Next(20, 101);
            Console.WriteLine("Día " + dia + ": $" + venta);
            total += venta;
            if (venta > mejor)
            {
                mejor = venta;
                diaMejor = dia;
            }
        }
        Mostrar(total, diaMejor);
    }

    static void VersionB()
    {
        Random r = CrearRandom();
        int total = 0, mejor = 0, diaMejor = 0;
        int dia = 1;
        while (dia <= 7)
        {
            int venta = r.Next(20, 101);
            Console.WriteLine("Día " + dia + ": $" + venta);
            total += venta;
            if (venta > mejor)
            {
                mejor = venta;
                diaMejor = dia;
            }
            dia++;
        }
        Mostrar(total, diaMejor);
    }

    static void VersionC()
    {
        Random r = CrearRandom();
        int total = 0, mejor = 0, diaMejor = 0;
        int dia = 1;
        do
        {
            int venta = r.Next(20, 101);
            Console.WriteLine("Día " + dia + ": $" + venta);
            total += venta;
            if (venta > mejor)
            {
                mejor = venta;
                diaMejor = dia;
            }
            dia++;
        } while (dia <= 7);
        Mostrar(total, diaMejor);
    }

    static void Mostrar(int total, int diaMejor)
    {
        Console.WriteLine("Total: $" + total);
        Console.WriteLine("Promedio: $" + total / 7.0);
        Console.WriteLine("Mejor día: " + diaMejor);
    }
}
