---
name: ux-design-rules
description: Regras de UX para desenhar, corrigir ou rever qualquer ecrã, página, protótipo ou canvas de interface. Aplica as Laws of UX, as 10 heurísticas da NN/g, hierarquia visual, hierarquia tipográfica, whitespace, design minimalista, o design system do projecto e testes de acessibilidade (WCAG 2.2 AA) e de usabilidade, com relatório dos testes na entrega. Usar sempre que o pedido envolva desenhar, refazer, rever ou auditar UI, mesmo que estas regras não sejam nomeadas.
---

# Regras de UX

Todo o ecrã que se desenha ou corrige assenta nestas bases. Nenhuma decisão visual fica sem fundamento: se não tem apoio numa lei, numa heurística, no design system ou na especificação do projecto, levanta-se como questão em vez de se inventar.

## 0. Antes de desenhar

1. **Fonte da verdade.** Ler as regras de negócio e os planos do projecto. O ecrã cumpre a especificação; não a altera. Se a especificação não cobre um caso, aplicar a opção mais conservadora, marcá-la como «Por omissão» e perguntar.
2. **Design system.** Abrir o design system do projecto antes de desenhar e usar só os seus tokens e componentes (cores semânticas, escala de tipo, espaços, raios, sombras). Nunca criar um componente do zero sem o ver. Se faltar, dizê-lo, criá-lo seguindo as regras do design system e registá-lo lá (documentação, pré-visualização, estilos), para que o próximo ecrã o reutilize.
3. **Referências aprovadas.** Ver os ecrãs já aprovados do projecto e manter os mesmos padrões (Jakob).

## 1. Bases obrigatórias

| Base | O que exige | Detalhe |
| --- | --- | --- |
| Laws of UX | Cada decisão cita a lei que a sustenta | `references/laws-of-ux.md` |
| 10 heurísticas da NN/g | Cada ecrã passa pelas dez | `references/nngroup-heuristics.md` |
| Hierarquia visual | Um só `h1`; uma só acção principal; a cor da marca só na acção principal, no item activo e no foco; ordem de leitura clara | §2 |
| Hierarquia tipográfica | Escala do design system, sem tamanhos soltos; níveis de título em ordem | §3 |
| Whitespace | Espaços da escala; mais espaço entre grupos do que dentro deles | §4 |
| Minimalismo | Cada elemento justifica a sua presença; texto mínimo | §5 |
| Acessibilidade | WCAG 2.2 AA | §6 |
| Usabilidade | O utilizador consegue completar a tarefa sem ajuda | §7 |

## 2. Hierarquia visual

- Um só `h1` por ecrã, e títulos sem saltar níveis.
- Uma só acção principal (botão preenchido). As outras acções são secundárias (contorno) ou terciárias (ghost ou link). *Von Restorff, Hick.*
- A cor da marca aparece só na acção principal, no item activo do menu e no foco. Os estados usam cores semânticas, sempre com texto e ícone, nunca só cor (H1; WCAG 1.4.1).
- O olhar deve seguir esta ordem: título, informação-chave, acção principal, resto.
- **Teste de semicerrar os olhos:** com a imagem desfocada, o título e a acção principal continuam a ser os dois pontos mais fortes.

## 3. Hierarquia tipográfica

- Usar só os estilos da escala do design system (títulos, subtítulos, corpo, botão).
- No máximo três níveis visíveis por bloco. O contraste entre níveis faz-se pelo tamanho e pelo peso, não por cores novas.
- Títulos com `text-wrap: balance` e sem uma palavra sozinha na última linha (usar espaço inseparável entre as duas últimas palavras). Parágrafos com `text-wrap: pretty`.
- Algarismos tabulares (`font-variant-numeric: tabular-nums`) em tabelas, valores e controlos.
- Linhas de texto corrido entre 45 e 75 caracteres. Nunca partir palavras com hífen próprio (ex.: «palavra-passe»).

## 4. Whitespace

- Usar a escala de espaços do design system, sem valores soltos (ex.: 2, 6 ou 10 px).
- **Proximidade:** o espaço dentro de um grupo é sempre menor que o espaço entre grupos. *Lei da proximidade, região comum.*
- Os raios são concêntricos: raio interior = raio exterior − padding.
- O espaço em branco é intencional: separa, agrupa e dá foco. Não se enche só porque está vazio.

## 5. Minimalismo

- **H8:** cada elemento, palavra ou ícone tem uma razão de estar no ecrã. Se não tiver, sai.
- Os botões começam pelo verbo («Enviar convite», não «Convite»). Os títulos dizem o que o ecrã faz.
- Sem decoração que concorra com o conteúdo. Mostrar só o que a tarefa pede agora (divulgação progressiva). *Tesler, Occam, carga cognitiva.*

## 6. Acessibilidade (WCAG 2.2 AA)

- **Contraste:** texto 4,5:1; texto grande e componentes 3:1.
- **Alvos:** 44 × 44 px em botões, ícones, links e campos. É a regra desta skill e o valor do critério 2.5.5 (AAA); o mínimo AA (2.5.8) é 24 × 24 px. *Fitts.*
- **Foco:** visível em todos os controlos; ordem de tabulação lógica. Nas janelas, o foco inicial fica na opção segura e não sai da janela.
- **Formulários:** etiqueta visível (nunca só o placeholder); erros junto ao campo, com texto e exemplo; o foco vai para o primeiro erro.
- **Estrutura:** HTML semântico (`table` com `caption` e `th scope`, `nav`, `main`, `button`); nomes acessíveis nos ícones; `aria-sort` e `aria-current` quando se aplicam.
- **Teste automático:** axe-core sem violações. Correr `scripts/a11y_check.mjs` (ver §8).

## 7. Usabilidade

Percorrer a tarefa principal do ecrã como o perfil que o usa e responder a quatro perguntas:
1. Sabe onde está? (breadcrumbs, título, item activo — H1)
2. Sabe o que fazer a seguir? (uma acção principal evidente — Hick, Von Restorff)
3. Consegue recuperar de um erro? (desfazer, cancelar, mensagens claras — H3, H9)
4. Reconhece os padrões de outros ecrãs? (consistência — H4, Jakob)

Rever também os estados vazio, a carregar, de erro, de sucesso e sem permissão.

## 8. Testes e relatório de entrega

Correr os seis testes em todos os ecrãs desenhados ou corrigidos **e em cada componente criado ou alterado no design system** (sobre a pré-visualização), à largura combinada com o projecto, e dizer sempre o resultado na entrega. O teste 6 compara com os ecrãs aprovados abertos de facto, não de memória:

1. **Hierarquia visual:** um `h1`, uma acção principal, cor da marca restrita, teste de semicerrar os olhos.
2. **Tipografia:** só estilos da escala, níveis em ordem, sem títulos partidos nem texto cortado.
3. **Whitespace:** só valores da escala, proximidade correcta, raios concêntricos.
4. **WCAG 2.2 AA:** axe sem violações, contraste de 4,5:1, foco visível; e alvos de 44 px (regra desta skill).
5. **Minimalismo:** nada a mais; texto mínimo.
6. **Referências:** coerente com os ecrãs aprovados e com as referências visuais do projecto.

Teste automático (Playwright e axe-core; mede também os alvos abaixo de 44 px e conta os `h1`):

```bash
# uma vez, dentro da pasta da skill:
npm install --prefix scripts
npx --prefix scripts playwright install chromium

node scripts/a11y_check.mjs pagina.html --width 1440
# com o Google Chrome já instalado, sem descarregar o Chromium:
node scripts/a11y_check.mjs pagina.html --channel chrome
```

O que o axe marcar como «needs manual review» (por exemplo, contraste sobre fundos desconhecidos) verifica-se à mão; não conta como passado.

Modelo de relatório:

```
Testes (1440 px) — <ecrã>
1 Hierarquia ✅ um h1, acção principal «…»
2 Tipografia ✅
3 Whitespace ✅
4 WCAG 2.2 AA ✅ axe 0 violações · alvos ≥ 44 px · foco visível
5 Minimalismo ✅ retirado: …
6 Referências ✅ segue o padrão de …
Decisões: <decisão> — <lei/heurística>
Questões em aberto: …
```

Se um teste falhar, corrigir antes de entregar. Se não for possível, dizer qual falhou e porquê; nunca dar como passado um teste que não correu.
