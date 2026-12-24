---
name: landing-page-rules
description: >-
  Regras para criar, escrever e rever páginas que vendem: landing pages, páginas iniciais, de campanha, de preços e de registo. Decide para quem é a página, que promessa faz, por que ordem, que prova mostra, onde responde aos receios, o texto dos botões, os planos e o que medir. Usar sempre que o trabalho envolva uma landing page, LP, página de vendas, site de produto, hero, título principal, copy, CTA, prova social, testemunhos, preços ou planos, formulário, registo ou cadastro, lista de espera, checkout ou conversão, mesmo que ninguém fale em regras. Usar também em pedidos como «porque é que a página não converte?», «revê este site», «que título ponho?» ou "review my landing page". Trata da mensagem e da ordem; para desenhar a interface juntar ux-design-rules e, para a revisão técnica da página pronta, website-audit. Não serve para painéis internos nem para ecrãs que não vendem.
---

# Regras para páginas que vendem

Uma página vende quando a pessoa certa percebe em segundos o que ganha, acredita, e sabe o que fazer a seguir. Esta skill trata disso: mensagem, ordem, prova, receios, botões, preços e medição. O desenho vem depois, porque quem começa pelo desenho já decidiu tudo isto sem dar por isso.

As regras vêm de posts públicos de @richardrx, designer de produto que trabalha conversão. Nas referências, «ele» é o autor desses posts e cada ligação abre o original. A skill não foi feita nem aprovada por ele.

## Com que outras skills trabalha

| Pergunta | Quem responde |
|---|---|
| O que a página diz, a quem, e por que ordem | Esta skill |
| Como se desenha: hierarquia, tipo, espaços, acessibilidade | `ux-design-rules` e o design system do projecto |
| Se a página pronta está bem feita: rapidez, pesquisa, código | `website-audit` |

Usam-se por esta ordem. Se uma delas não estiver instalada, diz isso e continua com esta. Quando um conselho daqui chocar com o design system ou com a acessibilidade, ganham eles: procura outra forma de chegar ao mesmo efeito.

## Antes de começar

Lê primeiro o que já existe: o site, o produto, a documentação, as conversas com clientes e os números. Depois pergunta, de uma só vez, apenas o que não encontraste e que muda a página:

1. De onde vem quem chega à página, e o que lhe prometeram lá?
2. Quem é essa pessoa, e o que já sabe sobre o problema e as soluções?
3. Qual é a única acção que a página pede?
4. Que prova existe, com autorização para publicar?

Sem resposta, avança com a hipótese mais prudente e marca-a «Por omissão». Sem estas quatro respostas, a página sai genérica, por melhor que seja o desenho.

Responde na língua de quem pede. O texto da página segue a língua, o país e o tratamento (tu, você, o senhor) do público.

## Criar uma página

**1. Folha de partida.** Preenche-a antes de escrever o título:

```
Quem chega:        de onde vem, com que promessa
Pessoa:            quem é, em que situação está
Já sabe:           só sente o problema | conhece o problema | compara soluções | já nos conhece
Quer:              o resultado, nas palavras dela
Trava:             três receios, por ordem
Promessa:          uma frase, do tamanho da prova
Porque resulta:    o mecanismo, numa frase
Prova:             o que existe e como se confirma
Acção:             uma só
Depois do clique:  o que acontece, quanto demora, quanto custa
```

**2. Fio da promessa.** Põe lado a lado o que dizem o anúncio, o título, o ecrã de criar conta e o primeiro ecrã do produto. Se um deles falar de outra coisa, resolve isso primeiro: é onde se perde mais gente. (`references/mensagem.md`, secção 2)

**3. Esqueleto.** Uma secção por cada pergunta da pessoa, pela ordem em que ela a faz. Para cada uma: a pergunta, a resposta numa frase, a prova e o que se mostra. Secção sem pergunta sai. (`references/mensagem.md`, secção 5)

**4. Texto.** Escreve três primeiros ecrãs com ângulos diferentes (a dor, o resultado, o que te distingue), recomenda um e diz porquê. Só depois escreve o resto. (`mensagem.md`, `prova-e-risco.md`, `botoes-e-registo.md`; `precos.md` se houver preços)

**5. Desenho.** Só agora, com o design system e a `ux-design-rules`. Um ponto forte por secção, o produto verdadeiro à vista, o botão mais visível do que tudo o resto. (`references/visual-e-movimento.md`)

**6. Verificação.** Passa a página pelas dez perguntas em baixo e corrige antes de entregar.

**7. Medição.** Deixa escrito o que se mede, o valor de hoje e a primeira hipótese a testar. (`references/medir.md`)

## Rever uma página

1. Começa pelo que se lê antes de chegar: o anúncio, se existir, e o título e a descrição que aparecem na pesquisa (`<title>` e `meta description`). É a primeira promessa.
2. Abre a página no telemóvel e depois no computador. Olha para a imagem dela, e não só para o código: há cortes, campos e contrastes que só se vêem assim. Sem telemóvel à mão, usa a simulação do navegador e diz que foi simulação.
3. Olha 5 segundos, tapa, e escreve o que percebeste.
4. Lê só os títulos, de cima a baixo. Têm de contar a história sozinhos.
5. Conta quantos ecrãs se deslizam sem encontrar o botão principal.
6. Segue o botão até ao ecrã de criar conta, sem enviar dados.
7. Responde às dez perguntas, citando a frase ou o elemento que o mostra.

| # | Pergunta | Aprofundar em |
|---|---|---|
| 1 | Em 5 segundos percebe-se o que é, para quem, e porque interessa? | `mensagem.md` |
| 2 | O título diz um resultado que um concorrente não poderia assinar? | `mensagem.md` |
| 3 | A promessa é a mesma no anúncio ou na pesquisa, na página, no registo e no primeiro ecrã? | `mensagem.md` |
| 4 | Vê-se o produto a fazer a tarefa prometida? | `visual-e-movimento.md` |
| 5 | Há uma só acção principal, que diz o que acontece, repetida ao longo da página? | `botoes-e-registo.md` |
| 6 | A prova responde a um receio e pode confirmar-se? | `prova-e-risco.md` |
| 7 | Os receios são respondidos onde nascem, junto ao botão e ao preço? | `prova-e-risco.md` |
| 8 | Percebe-se quanto custa, ou quanto custa o próximo passo? | `precos.md` |
| 9 | O registo pede só o que muda o ecrã seguinte? | `botoes-e-registo.md` |
| 10 | Funciona num telemóvel verdadeiro, depressa, sem parecer que acaba no primeiro ecrã? | `visual-e-movimento.md` |

**Nota:** 1 cumpre, 0,5 fica a meio, 0 falha. O que não deu para ver não conta, e diz-se o que foi. Nota = soma ÷ perguntas avaliadas × 10. Serve para comparar versões da mesma página, não para comparar sites.

Usa este relatório:

```
<página> · <data> · vista a <larguras>
Nota: x/10 (avaliadas n de 10)
Pontos: 1) 0,5 razão curta · 2) 0 razão curta · … · 10) não deu para ver

Em 5 segundos percebe-se: …

O que funciona
- duas ou três coisas, com o exemplo

O que mudar primeiro (até cinco, por impacto)
1. Problema, com a citação → porque custa → o texto ou a solução já escrita

O que falta saber
- números, prova ou acesso que podiam mudar a conclusão

Primeira hipótese a testar: se mudarmos A, esperamos B, medido por C
```

Escreve a solução e não só a crítica: um título fraco vem com um melhor ao lado. Mesmo uma página boa leva pelo menos uma melhoria, mas não inventes problemas para encher a lista.

## Exemplo

Pedido: «Preciso do primeiro ecrã da página de um programa de stocks para restaurantes.» (produto inventado)

| Elemento | Proposta | Razão |
|---|---|---|
| Título | Sabes o que falta na cozinha antes de abrir | O resultado, na linguagem de quem gere |
| Subtítulo | Para restaurantes com uma a três casas. Contas o stock no telemóvel e a lista de compras sai feita. | Para quem é e como acontece |
| Botão | Experimentar com a minha ementa | O que se passa a seguir |
| Por baixo | [CONFIRMAR: sem cartão, cinco minutos] | Só se for verdade |
| Imagem | O ecrã da contagem, direito e legível, com produtos reais | O produto a fazer a tarefa |
| Prova | [FALTA: nome e frase de um restaurante cliente] | Não se inventa |

## Honestidade

Uma página que engana ganha um registo e perde o cliente logo a seguir.

- Não inventes clientes, testemunhos, números, prazos nem urgência. O que falta fica à vista como [FALTA: …].
- Os números das referências são de outras empresas. Servem para decidir, não para prometer resultados nem para pôr na página.
- Separa facto, hipótese e opinião, e diz quando uma regra é só experiência dele.
- Se pedirem algo que engana (contador falso, custo escondido, plano mau de propósito), explica o risco e propõe outra forma.

## Referências

Lê só o que a tarefa pede:

| Ficheiro | Quando |
|---|---|
| `references/mensagem.md` | Sempre: público, promessa, primeiro ecrã, texto, ordem das secções, uma ou várias páginas, negócios que não são software |
| `references/prova-e-risco.md` | A página pede dinheiro, dados ou tempo a quem não te conhece |
| `references/botoes-e-registo.md` | Botões, formulários, criar conta, demonstrações, listas de espera, pagamento |
| `references/precos.md` | Preços, planos, período grátis, desconto anual, créditos |
| `references/visual-e-movimento.md` | Aspecto, contraste, imagens, vídeo, 3D, telemóvel, rapidez |
| `references/medir.md` | Página no ar, valores de referência, testes A/B |
| `references/depois-do-registo.md` | As pessoas criam conta e não voltam |
| `references/fontes.md` | Regras que chocam, origem e força de cada uma, limites |
