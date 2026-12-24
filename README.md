# Skills de design para o Claude, em português

Duas skills para quem desenha, escreve ou revê páginas e ecrãs com o Claude. Estão escritas em português europeu, com a ortografia anterior ao Acordo de 1990.

*Two Claude skills, written in Portuguese: one for the message and structure of landing pages, one for UX and accessibility reviews.*

| Skill | Para que serve |
|---|---|
| [`landing-page-rules`](skills/landing-page-rules/SKILL.md) | Decidir o que uma página que vende diz, a quem e por que ordem. Inclui um método de revisão com nota e uma calculadora de amostra para testes A/B |
| [`ux-design-rules`](skills/ux-design-rules/SKILL.md) | Desenhar e rever ecrãs com as Laws of UX, as 10 heurísticas da NN/g e as WCAG 2.2 AA. Inclui um teste automático com axe-core |

Usam-se bem juntas: primeiro a mensagem, depois o desenho. Cada uma também funciona sozinha.

## Instalar no Claude Code

```bash
git clone https://github.com/EulalioFrancisco/Minhas-Skills-Claude-.git
mkdir -p ~/.claude/skills
cp -R Minhas-Skills-Claude-/skills/* ~/.claude/skills/
```

Se já tiveres uma pasta com o mesmo nome em `~/.claude/skills`, guarda-a antes: a cópia escreve por cima.

## Usar

Pede normalmente, ou chama a skill pelo nome:

- «Porque é que esta página não converte?»
- «Escreve três primeiros ecrãs para este produto.»
- `/ux-design-rules` «Revê este ecrã e entrega o relatório dos testes.»

## Scripts

Quantos visitantes pede um teste A/B (Python 3, sem instalar nada):

```bash
python3 skills/landing-page-rules/scripts/amostra.py 3 20 --visitas 10000
```

Teste de acessibilidade a um ficheiro ou endereço (Node.js):

```bash
npm install --prefix skills/ux-design-rules/scripts
npx --prefix skills/ux-design-rules/scripts playwright install chromium
node skills/ux-design-rules/scripts/a11y_check.mjs exemplos/pagina-simples.html
```

Com o Google Chrome instalado, salta a segunda linha e junta `--channel chrome` à última. Um teste automático não encontra todos os problemas de acessibilidade: a revisão à mão continua a ser precisa.

## Fontes e créditos

- As regras de `landing-page-rules` vêm de posts públicos de [@richardrx](https://x.com/richardrx), escritas por outras palavras e com ligação a cada original. Ele não fez nem aprovou a skill. Os limites e a força de cada regra estão em [`fontes.md`](skills/landing-page-rules/references/fontes.md).
- `ux-design-rules` resume, por palavras próprias, as [Laws of UX](https://lawsofux.com), de Jon Yablonski, as [10 heurísticas](https://www.nngroup.com/articles/ten-usability-heuristics/) de Jakob Nielsen e as [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Nenhum dos autores está ligado a este projecto.

## Contribuir

Abre uma issue com o caso concreto: o que pediste, o que a skill respondeu e o que esperavas. Nos pull requests, uma mudança de cada vez; uma regra nova traz a fonte e diz que tipo de prova é. Não juntes textos copiados nem dados de clientes.

## Licença

[MIT](LICENSE). Os posts, artigos e normas ligados são dos seus autores.
