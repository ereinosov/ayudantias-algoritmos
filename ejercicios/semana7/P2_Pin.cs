// Problema 2 · PIN del cajero (do-while)
// El PIN correcto es 1234 y hay hasta 3 intentos.
// Si acierta: "Acceso concedido". Si falla los tres: "Tarjeta bloqueada".
//
// Entrada (una por línea)  →  Salida
//   1234                   →  Acceso concedido
//   1111, 1234             →  Acceso concedido
//   1111, 2222, 1234       →  Acceso concedido   (acierta justo en el tercero)
//   1111, 2222, 3333       →  Tarjeta bloqueada
//
// Versiones: A = do-while · B = for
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
        int pin;
        int intentos = 0;
        do
        {
            pin = int.Parse(Console.ReadLine());
            intentos++;
        } while (pin != 1234 && intentos < 3);

        if (pin == 1234)
            Console.WriteLine("Acceso concedido");
        else
            Console.WriteLine("Tarjeta bloqueada");
    }

    static void VersionB()
    {
        int pin = 0;   // valor inicial artificial para entrar al ciclo
        for (int i = 1; i <= 3 && pin != 1234; i++)
        {
            pin = int.Parse(Console.ReadLine());
        }

        if (pin == 1234)
            Console.WriteLine("Acceso concedido");
        else
            Console.WriteLine("Tarjeta bloqueada");
    }
}
