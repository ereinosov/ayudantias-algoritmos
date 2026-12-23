// Reto · La bodega de agua (Random + for + while)
// Una tienda empieza con 40 botellas. Lee n y simula n días: cada día piden entre 5 y 20 (Random).
// Si no alcanza, vende lo que hay y el resto es venta perdida.
// Al cerrar el día, si quedan menos de 15, compra cajas de 12 hasta tener al menos 40.
// Muestra el total vendido, las ventas perdidas y las cajas compradas.
//
// Pedidos por día      →  Vendidas · Perdidas · Cajas · Stock final
//   10                 →  10 · 0 · 0 · 30
//   20, 18, 10         →  48 · 0 · 4 · 40
//   20, 5, 20          →  40 · 5 · 4 · 48
//   15, 12, 20, 9      →  56 · 0 · 3 · 20
//
// Versiones: A = while para las cajas · B = cajas con una división
//            C = FALLA: usa if en lugar de while y compra una sola caja
// Semilla: Enter = aleatoria; número = se repite; M = escribir los pedidos a mano (para los casos de prueba)
#nullable disable
using System;

class Program
{
    static Random r;

    static void Main()
    {
        Console.Write("Versión (A/B/C): ");
        string v = Console.ReadLine().Trim().ToUpper();
        Console.Write("Días: ");
        int n = int.Parse(Console.ReadLine());
        Console.Write("Semilla (Enter = aleatoria, M = a mano): ");
        string s = Console.ReadLine().Trim().ToUpper();
        r = s == "M" ? null : s == "" ? new Random() : new Random(int.Parse(s));

        if (v == "A") VersionA(n);
        else if (v == "B") VersionB(n);
        else if (v == "C") VersionC(n);
        else Console.WriteLine("Versión no válida");
    }

    static int Pedido()
    {
        return r == null ? int.Parse(Console.ReadLine()) : r.Next(5, 21);
    }

    static void VersionA(int n)
    {
        int stock = 40, vendidas = 0, perdidas = 0, cajas = 0;
        for (int dia = 1; dia <= n; dia++)
        {
            int pedido = Pedido();
            int venta = pedido;
            if (pedido > stock)
            {
                venta = stock;
                perdidas += pedido - stock;
            }
            vendidas += venta;
            stock -= venta;
            if (stock < 15)
            {
                while (stock < 40)
                {
                    stock += 12;
                    cajas++;
                }
            }
        }
        Mostrar(vendidas, perdidas, cajas, stock);
    }

    static void VersionB(int n)
    {
        int stock = 40, vendidas = 0, perdidas = 0, cajas = 0;
        for (int dia = 1; dia <= n; dia++)
        {
            int pedido = Pedido();
            int venta = Math.Min(pedido, stock);
            perdidas += pedido - venta;
            vendidas += venta;
            stock -= venta;
            if (stock < 15)
            {
                int compra = (40 - stock + 11) / 12;   // división entera redondeada hacia arriba
                stock += compra * 12;
                cajas += compra;
            }
        }
        Mostrar(vendidas, perdidas, cajas, stock);
    }

    static void VersionC(int n)
    {
        int stock = 40, vendidas = 0, perdidas = 0, cajas = 0;
        for (int dia = 1; dia <= n; dia++)
        {
            int pedido = Pedido();
            int venta = Math.Min(pedido, stock);
            perdidas += pedido - venta;
            vendidas += venta;
            stock -= venta;
            if (stock < 15)   // error: compra una caja y no llega a 40
            {
                stock += 12;
                cajas++;
            }
        }
        Mostrar(vendidas, perdidas, cajas, stock);
    }

    static void Mostrar(int vendidas, int perdidas, int cajas, int stock)
    {
        Console.WriteLine("Vendidas: " + vendidas);
        Console.WriteLine("Perdidas: " + perdidas);
        Console.WriteLine("Cajas: " + cajas);
        Console.WriteLine("Stock final: " + stock);
    }
}
