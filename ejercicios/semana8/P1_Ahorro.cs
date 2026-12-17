// Problema 1 · Plan de ahorro
// Mes 1 deposita $10 y cada mes $5 más. Lee n y muestra mes, depósito y acumulado.
//
// Entrada  →  Último acumulado
//   1      →  10
//   4      →  70   (10, 15, 20, 25)
//   6      →  135
//   0      →  nada con for y while; el do-while muestra igual el mes 1
//
// Versiones: A = for · B = while · C = do-while
//            D = extra: ¿en qué mes el acumulado supera $200? (sin entrada) → mes 8, acumulado 220
#nullable disable
using System;

class Program
{
    static void Main()
    {
        Console.Write("Versión (A/B/C/D): ");
        switch (Console.ReadLine().Trim().ToUpper())
        {
            case "A": VersionA(); break;
            case "B": VersionB(); break;
            case "C": VersionC(); break;
            case "D": VersionD(); break;
            default: Console.WriteLine("Versión no válida"); break;
        }
    }

    static void VersionA()
    {
        int n = int.Parse(Console.ReadLine());
        int deposito = 10, acumulado = 0;
        for (int mes = 1; mes <= n; mes++)
        {
            acumulado += deposito;
            Console.WriteLine(mes + " " + deposito + " " + acumulado);
            deposito += 5;
        }
    }

    static void VersionB()
    {
        int n = int.Parse(Console.ReadLine());
        int mes = 1, deposito = 10, acumulado = 0;
        while (mes <= n)
        {
            acumulado += deposito;
            Console.WriteLine(mes + " " + deposito + " " + acumulado);
            deposito += 5;
            mes++;
        }
    }

    static void VersionC()
    {
        int n = int.Parse(Console.ReadLine());
        int mes = 1, deposito = 10, acumulado = 0;
        do
        {
            acumulado += deposito;
            Console.WriteLine(mes + " " + deposito + " " + acumulado);
            deposito += 5;
            mes++;
        } while (mes <= n);
    }

    static void VersionD()
    {
        // No se sabe cuántos meses serán
        int mes = 0, deposito = 10, acumulado = 0;
        while (acumulado <= 200)
        {
            mes++;
            acumulado += deposito;
            deposito += 5;
        }
        Console.WriteLine("Mes " + mes + ": acumulado " + acumulado);
    }
}
