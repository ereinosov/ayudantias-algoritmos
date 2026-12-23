// Ejercicio guiado · El bus de la universidad (Random + while + for)
// Un bus de 30 asientos sale vacío a recoger estudiantes. En cada parada esperan entre 1 y 8.
// Nadie se baja antes de llegar y nadie viaja de pie: si no caben todos, suben los que alcanzan y el resto se queda.
// ¿En cuántas paradas se llena? Simula 5 viajes: muestra las paradas de cada uno y el promedio.
//
// Versiones: A = while dentro de for
//            B = igual, con break (ruptura de ciclos)
//            C = FALLA: ocupados se declara fuera del for; los viajes 2 a 5 dan 0 paradas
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
        int total = 0;
        for (int viaje = 1; viaje <= 5; viaje++)
        {
            int ocupados = 0, paradas = 0;
            while (ocupados < 30)
            {
                int suben = r.Next(1, 9);
                if (suben > 30 - ocupados)
                    suben = 30 - ocupados;   // solo entran los que caben
                ocupados += suben;
                paradas++;
            }
            Console.WriteLine("Viaje " + viaje + ": " + paradas + " paradas");
            total += paradas;
        }
        Console.WriteLine("Promedio: " + total / 5.0);
    }

    static void VersionB()
    {
        Random r = CrearRandom();
        int total = 0;
        for (int viaje = 1; viaje <= 5; viaje++)
        {
            int ocupados = 0, paradas = 0;
            while (true)
            {
                int suben = r.Next(1, 9);
                paradas++;
                if (ocupados + suben >= 30)
                    break;   // se llenó: sale del while, no del for
                ocupados += suben;
            }
            Console.WriteLine("Viaje " + viaje + ": " + paradas + " paradas");
            total += paradas;
        }
        Console.WriteLine("Promedio: " + total / 5.0);
    }

    static void VersionC()
    {
        Random r = CrearRandom();
        int total = 0;
        int ocupados = 0;   // error: el bus no se vacía entre viajes
        for (int viaje = 1; viaje <= 5; viaje++)
        {
            int paradas = 0;
            while (ocupados < 30)
            {
                int suben = r.Next(1, 9);
                if (suben > 30 - ocupados)
                    suben = 30 - ocupados;
                ocupados += suben;
                paradas++;
            }
            Console.WriteLine("Viaje " + viaje + ": " + paradas + " paradas");
            total += paradas;
        }
        Console.WriteLine("Promedio: " + total / 5.0);
    }
}
