# Medir e testar

Lê este ficheiro quando a página já está no ar, ou quando alguém pede um teste A/B. «Ele» é @richardrx, e cada ligação é o post de onde vem a regra.

## Índice
1. Primeiro, onde se perde
2. Valores de referência
3. A conta do custo por cliente
4. Teste A/B só com volume
5. O que vale a pena testar
6. Sem volume, conversas
7. Medir até ao dinheiro

## 1. Primeiro, onde se perde

O problema pode estar antes da página ou depois dela. Segue a ordem: anúncio, página, registo, primeiro uso, pagamento. ([1](https://x.com/richardrx/status/2085056354360729949), [2](https://x.com/richardrx/status/2081821820936929760))

- **Quase ninguém clica no anúncio:** a mensagem fala para toda a gente. Um caso passou de 0,3 % para 1,5 % só por escolher um sector. ([1](https://x.com/richardrx/status/2088270847324594453))
- **Chegam e saem logo:** o primeiro ecrã não cumpre o que o anúncio prometeu.
- **Deslizam e não clicam:** falta responder a um receio, ou o botão não se vê.
- **Clicam e não acabam:** o formulário pede demais ou assusta.
- **Criam conta e não usam:** vê `depois-do-registo.md`.

**Na página, olha para três coisas antes de mudar seja o que for:** até onde deslizam, onde clicam sem que nada aconteça, e a conversão por origem. Depois escreve a hipótese em forma de pergunta: «param aqui porque o texto não respondeu a quê?» ([1](https://x.com/richardrx/status/2039065673561759943), [2](https://x.com/richardrx/status/2034254108115271835))

| O que devia ser visto | Por quantas pessoas |
|---|---|
| A promessa | Mais de 85 % |
| A primeira prova | Mais de 70 % |
| Pelo menos um botão forte | Mais de 60 % |

São os valores que ele usa, por experiência. Uma garantia vista por 4 % das pessoas trabalha como rodapé: sobe-a e mede outra vez. Um clique em algo que não reage resolve-se de duas formas: ou passa a reagir, ou deixa de parecer botão. ([1](https://x.com/richardrx/status/2079900733957136737))

## 2. Valores de referência

| O que se mede | Referência | De onde vem |
|---|---|---|
| Página de software, todas as conversões | Mediana 3,8 % (todos os sectores: 6,6 %) | Unbounce, 41 mil páginas, fim de 2024 ([1](https://x.com/richardrx/status/2116228538588107068)) |
| Do plano grátis para pago | 3 a 5 % bom; 8 a 12 % óptimo | ChartMogul e Kyle Poyar, 200 produtos, 2026 ([1](https://x.com/richardrx/status/2120951006821228969)) |
| Período grátis sem cartão | 4 a 6 % bom; 10 a 15 % óptimo | Idem |
| Período grátis com cartão | 25 a 35 % bom; 50 a 60 % óptimo | Idem; em troca, entra muito menos gente |
| Lista de espera para pago | 15 a 20 % boa; acima de 30 % excelente | Experiência dele ([1](https://x.com/richardrx/status/2045094511106220220)) |

Compara sempre com o mesmo sector, a mesma origem e a mesma definição de conversão. Um registo grátis e um pedido de demonstração não se comparam. O valor mais útil é o teu, no mês passado. ([1](https://x.com/richardrx/status/2116228538588107068), [2](https://x.com/richardrx/status/1970791040303923380))

## 3. A conta do custo por cliente

Custo por cliente = custo por clique ÷ (visita para registo × registo para pago).

Exemplo dele: cliques a 8, 5 % criam conta, 20 % desses pagam. São 800 por cliente, mesmo com uma página acima da mediana. Com o registo a contar como venda, o painel de anúncios mostra lucro onde há prejuízo. ([1](https://x.com/richardrx/status/2118319881418330519))

## 4. Teste A/B só com volume

**Com 3 % de conversão, são precisos cerca de 28 mil visitantes, somando as duas versões, para ver uma melhoria de 20 %.** Com menos de 10 mil visitas por mês, o teste não prova nada. ([1](https://x.com/richardrx/status/2125956931567182050))

Faz a conta antes de começar, a partir da pasta desta skill:

```bash
python3 scripts/amostra.py 3 20 --visitas 10000
```

(conversão actual em %, melhoria que queres detectar em %, visitas por mês)

- Escreve a hipótese antes. Nos dados da Optimizely (173 mil experiências), as bem montadas venceram 58 % das vezes e as mal montadas 35 %. ([1](https://x.com/richardrx/status/2116154769895039477))
- Não pares o teste porque o número ficou bonito a meio. ([1](https://x.com/richardrx/status/2061463480868229189))
- Com pouco tráfego, não se testa preço em A/B. ([1](https://x.com/richardrx/status/2061463480868229189))

## 5. O que vale a pena testar

**Coisas grandes:** título, oferta, estrutura de preços, primeiro uso. Um efeito grande vê-se com menos gente. ([1](https://x.com/richardrx/status/2061463480868229189))

| Tipo de hipótese (Optimizely) | Vence |
|---|---|
| Ajudar a pessoa a encontrar o que procura | 60 % |
| Urgência verdadeira | 56 % |
| Deixar o valor mais claro | 41 % |

As duas primeiras são só 14 % dos testes que se fazem. Antes de testar um botão, vê quantas pessoas lá chegam. ([1](https://x.com/richardrx/status/2116154769895039477))

## 6. Sem volume, conversas

- 5 pessoas do público, 5 segundos cada, com o primeiro ecrã. ([1](https://x.com/richardrx/status/2122754671672479838))
- Pelo menos 25 clientes que pagam: porque compraram, com que palavras o explicam. ([1](https://x.com/richardrx/status/2125956931567182050))
- Pelo menos 10 que não compraram: o que faltou. ([1](https://x.com/richardrx/status/2125956931567182050))
- A gravação de uma boa venda, comparada com a página. ([1](https://x.com/richardrx/status/2110364139549773892))

Cinco entrevistas bem feitas valem mais do que um teste sem gente. ([1](https://x.com/richardrx/status/2061463480868229189))

## 7. Medir até ao dinheiro

Uma página que promete menos pode converter menos e dar mais receita, porque quem entra fica. Compara versões pelo que cada grupo pagou meses depois, e não só pelos registos. ([1](https://x.com/richardrx/status/2103089400749904285), [2](https://x.com/richardrx/status/2008171052828877221), [3](https://x.com/richardrx/status/2014758629719658553))
