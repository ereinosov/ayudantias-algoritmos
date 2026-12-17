// Problema 2 · Caja de la tienda
// Lee precios hasta un 0. Muestra productos, total y el más caro; con total >= 50 descuenta 10%.
//
// Entrada (un valor por línea)  →  Salida
//   12.5, 30, 10, 0   →  Productos 3 · Total 52.5 · Más caro 30 · Descuento 5.25 · A pagar 47.25
//   20, 15, 0         →  Productos 2 · Total 35 · sin descuento
//   50, 0             →  Descuento 5 · A pagar 45
//   0                 →  Productos 0 · Total 0
//
// Versiones: A = for (el avance lee el siguiente precio) · B = while (lee antes y al final) · C = do-while (if para el 0)
// Nota: si tu Windows usa coma decimal, escribe 12,5 en lugar de 12.5.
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
        double total = 0, mayor = 0;
        int productos = 0;
        for (double precio = double.Parse(Console.ReadLine());
             precio != 0;
             precio = double.Parse(Console.ReadLine()))
        {
            total += precio;
            productos++;
            if (precio > mayor) mayor = precio;
        }
        Mostrar(productos, total, mayor);
    }

    static void VersionB()
    {
        double total = 0, mayor = 0;
        int productos = 0;
        double precio = double.Parse(Console.ReadLine());
        while (precio != 0)
        {
            total += precio;
            productos++;
            if (precio > mayor) mayor = precio;
            precio = double.Parse(Console.ReadLine());
        }
        Mostrar(productos, total, mayor);
    }

    static void VersionC()
    {
        double precio, total = 0, mayor = 0;
        int productos = 0;
        do
        {
            precio = double.Parse(Console.ReadLine());
            if (precio != 0)
            {
                total += precio;
                productos++;
                if (precio > mayor) mayor = precio;
            }
        } while (precio != 0);
        Mostrar(productos, total, mayor);
    }

    static void Mostrar(int productos, double total, double mayor)
    {
        double descuento = 0;
        if (total >= 50) descuento = total * 0.10;
        Console.WriteLine("Productos: " + productos);
        Console.WriteLine("Total: " + total);
        Console.WriteLine("Más caro: " + mayor);
        Console.WriteLine("Descuento: " + descuento);
        Console.WriteLine("A pagar: " + (total - descuento));
    }
}
