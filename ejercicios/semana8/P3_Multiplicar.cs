// Problema 3 · Práctica de multiplicar (for + do-while + Random)
// 5 multiplicaciones al azar (factores 1 a 10). Si la respuesta es incorrecta, se repite la misma.
// Al final muestra cuántos errores hubo.
// Con la misma semilla (por ejemplo 1), todos reciben las mismas preguntas.
#nullable disable
using System;

class Program
{
    // Semilla: Enter = aleatoria; un número = misma secuencia en cada ejecución
    static Random CrearRandom()
    {
        Console.Write("Semilla (Enter = aleatoria): ");
        string s = Console.ReadLine().Trim();
        return s == "" ? new Random() : new Random(int.Parse(s));
    }

    static void Main()
    {
        Random r = CrearRandom();
        int errores = 0;
        for (int i = 1; i <= 5; i++)
        {
            int a = r.Next(1, 11);   // se sortean fuera del do-while
            int b = r.Next(1, 11);
            int resp;
            do
            {
                Console.Write(a + " x " + b + " = ");
                resp = int.Parse(Console.ReadLine());
                if (resp != a * b) errores++;
            } while (resp != a * b);
        }
        Console.WriteLine("Errores: " + errores);
    }
}
