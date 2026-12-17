// Reto 1 · Racha de caras (for + Random)
// Lee n, simula n lanzamientos de moneda, muestra C/S, caras, sellos y la racha más larga de caras.
//
// Secuencia        →  Caras · Sellos · Racha
//   C C S C C C S  →  5 · 2 · 3
//   S S S          →  0 · 3 · 0
//   S C C C        →  3 · 1 · 3   (la C falla aquí: muestra 0)
//
// Versiones: A = récord en cada cara · B = récord al cortarse la racha + comparación final
//            C = FALLA: B sin la comparación final (si termina en caras, esa racha no cuenta)
// Pide primero la semilla y luego n. Usa la misma semilla para comparar las versiones.
// Ejemplo: semilla 9 y n = 8 dan S S S S S S C C. A y B muestran racha 2; C muestra 0.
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
        int n = int.Parse(Console.ReadLine());
        int caras = 0, racha = 0, mejor = 0;
        for (int i = 1; i <= n; i++)
        {
            if (r.Next(0, 2) == 1)
            {
                Console.Write("C ");
                caras++;
                racha++;
                if (racha > mejor) mejor = racha;
            }
            else
            {
                Console.Write("S ");
                racha = 0;
            }
        }
        Mostrar(n, caras, mejor);
    }

    static void VersionB()
    {
        Random r = CrearRandom();
        int n = int.Parse(Console.ReadLine());
        int caras = 0, racha = 0, mejor = 0;
        for (int i = 1; i <= n; i++)
        {
            if (r.Next(0, 2) == 1)
            {
                Console.Write("C ");
                caras++;
                racha++;
            }
            else
            {
                Console.Write("S ");
                if (racha > mejor) mejor = racha;
                racha = 0;
            }
        }
        if (racha > mejor) mejor = racha;   // la última racha
        Mostrar(n, caras, mejor);
    }

    static void VersionC()
    {
        Random r = CrearRandom();
        int n = int.Parse(Console.ReadLine());
        int caras = 0, racha = 0, mejor = 0;
        for (int i = 1; i <= n; i++)
        {
            if (r.Next(0, 2) == 1)
            {
                Console.Write("C ");
                caras++;
                racha++;
            }
            else
            {
                Console.Write("S ");
                if (racha > mejor) mejor = racha;
                racha = 0;
            }
        }
        // error: falta comparar la última racha
        Mostrar(n, caras, mejor);
    }

    static void Mostrar(int n, int caras, int mejor)
    {
        Console.WriteLine();
        Console.WriteLine("Caras: " + caras + "  Sellos: " + (n - caras));
        Console.WriteLine("Racha más larga: " + mejor);
    }
}
