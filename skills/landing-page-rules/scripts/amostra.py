#!/usr/bin/env python3
"""Quantos visitantes são precisos para um teste A/B de conversão.

Uso:
  python3 scripts/amostra.py 3 20 --visitas 10000

  3    conversão actual, em %
  20   melhoria mais pequena que queres conseguir ver, em % da actual
       (20 quer dizer passar de 3 % para 3,6 %)

Duas versões, tráfego dividido ao meio, teste bilateral.
Por omissão: 95 % de confiança e 80 % de potência.
"""
import argparse
import math
from statistics import NormalDist


def por_versao(p1, p2, confianca=0.95, potencia=0.80):
    """Visitantes por versão para distinguir p1 de p2 (duas proporções)."""
    z_a = NormalDist().inv_cdf(1 - (1 - confianca) / 2)
    z_b = NormalDist().inv_cdf(potencia)
    media = (p1 + p2) / 2
    a = z_a * math.sqrt(2 * media * (1 - media))
    b = z_b * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))
    return math.ceil((a + b) ** 2 / (p2 - p1) ** 2)


def numero(n):
    return f"{n:,}".replace(",", " ")


def main():
    ap = argparse.ArgumentParser(
        description="Quantos visitantes são precisos para um teste A/B."
    )
    ap.add_argument("conversao", type=float, help="conversão actual, em %%")
    ap.add_argument("melhoria", type=float, help="melhoria a detectar, em %% da actual")
    ap.add_argument("--visitas", type=int, help="visitas por mês à página")
    ap.add_argument("--confianca", type=float, default=95, help="em %% (95)")
    ap.add_argument("--potencia", type=float, default=80, help="em %% (80)")
    a = ap.parse_args()

    p1 = a.conversao / 100
    p2 = p1 * (1 + a.melhoria / 100)
    if not 0 < p1 < 1 or not 0 < p2 < 1 or p1 == p2:
        ap.error("a conversão e a conversão melhorada têm de ficar entre 0 e 100 %, e ser diferentes")
    if not 50 < a.confianca < 100 or not 50 <= a.potencia < 100:
        ap.error("confiança e potência têm de ficar entre 50 e 100")

    n = por_versao(p1, p2, a.confianca / 100, a.potencia / 100)
    pct = lambda v: f"{v * 100:.2f}".rstrip("0").rstrip(".").replace(".", ",")
    print(f"De {pct(p1)} % para {pct(p2)} %")
    print(f"Por versão: {numero(n)} visitantes")
    print(f"No total:   {numero(2 * n)} visitantes")
    if a.visitas:
        meses = 2 * n / a.visitas
        print(f"Com {numero(a.visitas)} visitas por mês: {meses:.1f} meses".replace(".", ","))
        if meses > 2:
            print("Não vale a pena testar assim. Testa uma mudança maior ou fala com clientes.")


if __name__ == "__main__":
    main()
