// Reto 2 · Máquina de bebidas (do-while + validación)
// Precio $1.75 (175 centavos). Acepta monedas de 25, 50 y 100. Pide hasta completar y muestra el vuelto.
//
// Monedas                →  Rechazadas · Vuelto
//   100, 50, 25          →  0 · 0
//   100, 100             →  0 · 25
//   100, 30, 100         →  1 · 25
//   50, 10, 5, 100, 25   →  2 · 0
//
// Versiones: A = do-while · B = while
//            C = FALLA: repite mientras pagado != precio; con 100, 100 no termina nunca (cierra con Ctrl+C)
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
        int precio = 175;   // $1.75 en centavos
        int pagado = 0;
        do
        {
            Console.Write("Faltan " + (precio - pagado) + " centavos. Moneda: ");
            int moneda = int.Parse(Console.ReadLine());
            if (moneda == 25 || moneda == 50 || moneda == 100)
                pagado += moneda;
            else
                Console.WriteLine("Moneda no válida");
        } while (pagado < precio);
        Console.WriteLine("Vuelto: " + (pagado - precio) + " centavos");
    }

    static void VersionB()
    {
        int precio = 175;
        int pagado = 0;
        while (pagado < precio)
        {
            int moneda = int.Parse(Console.ReadLine());
            if (moneda != 25 && moneda != 50 && moneda != 100)
            {
                Console.WriteLine("Moneda no válida");
            }
            else
            {
                pagado += moneda;
            }
        }
        Console.WriteLine("Vuelto: " + (pagado - precio) + " centavos");
    }

    static void VersionC()
    {
        int precio = 175;
        int pagado = 0;
        do
        {
            int moneda = int.Parse(Console.ReadLine());
            if (moneda == 25 || moneda == 50 || moneda == 100)
                pagado += moneda;
            else
                Console.WriteLine("Moneda no válida");
        } while (pagado != precio);   // error: si se pasa de 175, nunca termina
        Console.WriteLine("Vuelto: " + (pagado - precio) + " centavos");
    }
}
