// Preguntas de la clase · Semana 9
// Escribe el número de la pregunta (1 a 6) para ejecutar su código y comprobar la respuesta.
#nullable disable
using System;

class Program
{
    static void Main()
    {
        Console.Write("Pregunta (1 a 6): ");
        switch (Console.ReadLine().Trim())
        {
            case "1": P1(); break;
            case "2": P2(); break;
            case "3": P3(); break;
            case "4": P4(); break;
            case "5": P5(); break;
            case "6": P6(); break;
            default: Console.WriteLine("Pregunta no válida"); break;
        }
    }

    // El ; al final del for deja el ciclo vacío (Visual Studio lo marca como advertencia)
    static void P1()
    {
        int i, suma = 0;
        for (i = 1; i <= 4; i++);
            suma += i;
        Console.WriteLine(suma);
    }

    // Prueba con 17 y 5
    static void P2()
    {
        int a = int.Parse(Console.ReadLine());
        int b = int.Parse(Console.ReadLine());
        int c = 0;
        while (a >= b)
        {
            a -= b;
            c++;
        }
        Console.WriteLine(c + " y " + a);
    }

    static void P3()
    {
        int n = 5283, r = 0, p = 1;
        while (n > 0)
        {
            int d = n % 10;
            if (d % 2 == 0)
            {
                r += d * p;
                p *= 10;
            }
            n /= 10;
        }
        Console.WriteLine(r);
    }

    // Prueba con 3, 5 y 0
    static void P4()
    {
        int n = int.Parse(Console.ReadLine());
        int t = 20, k = 1;
        do
        {
            Console.Write(t + " ");
            if (k % 2 != 0)
                t -= 5;
            else
                t += 2;
            k++;
        } while (k <= n);
        Console.WriteLine();
    }

    // Prueba con 7, 4, 9, 6, 8: debería mostrar 4
    static void P5()
    {
        int menor = 0;   // error: ninguna nota de 0 a 10 es menor que 0. Se corrige con 10
        for (int i = 1; i <= 5; i++)
        {
            int nota = int.Parse(Console.ReadLine());
            if (nota < menor)
                menor = nota;
        }
        Console.WriteLine(menor);
    }

    static void P6()
    {
        int x = 10, k = 0;
        while (k < 3)
        {
            int d = 0;
            for (int j = 1; j <= x; j++)
                if (x % j == 0)
                    d++;
            if (d == 4)
            {
                Console.Write(x + " ");
                k++;
            }
            x++;
        }
        Console.WriteLine();
    }
}
