# Apresentação Final — Culture OS

Apresentação interativa em HTML (19 slides full-bleed) da entrega final do **Culture OS** (BitStudioLabs · Desenvolvimento de Sistemas · ULBRA Palmas 2026/2), cobrindo os 3 blocos da banca (**Produto com 4 telas clicáveis simulando o sistema**, **Processo** e **Uso Responsável de IA**).

## Deploy na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório `AntonioPauloFidel/culture-os-apresentacao`.
2. Mantenha **Framework Preset: Other** (site estático com `index.html` na raiz) e clique em **Deploy**.

## Como funcionam as sugestões de melhoria dos colegas

A apresentação inclui um painel **"Sugerir melhoria"** (botão no canto inferior direito ou tecla `O`) com duas abas:

- **Enviar melhoria:** o colega escolhe o nome (`Sávio`, `Gabriela`, `Euclides` ou `Outro`), o slide atual já vem preenchido automaticamente, seleciona a categoria e escreve a melhoria.
- **Melhorias recebidas:** lista ao vivo todas as sugestões registradas nas **Issues** deste repositório (`label: feedback`), com filtro por slide e botão **Copiar tudo em Markdown**.

### Dois modos de envio
- **Sem nenhuma configuração extra (funciona na hora):** ao clicar em *Enviar melhoria*, abre a Issue já preenchida neste repositório (o colega só clica em *Create* no GitHub e a sugestão aparece imediatamente para todos).
- **Envio direto em 1 clique sem abrir o GitHub (opcional):** crie um *Fine-grained Personal Access Token* no GitHub com permissão **Issues: Read & Write** apenas neste repositório e adicione na Vercel como variável de ambiente `GITHUB_TOKEN`. A função serverless em [`api/feedback.js`](api/feedback.js) passa a gravar a issue automaticamente em segundo plano.

## Atalhos de apresentação

| Tecla | Ação |
|---|---|
| `←` / `→` ou `Espaço` | Navegar entre slides |
| `O` | Abrir/fechar painel de sugestões dos colegas |
| `N` | Exibir/ocultar roteiro de fala do apresentador |
| `G` | Mapa geral dos 19 slides |
| `F` | Tela cheia |
| `P` | Exportar em PDF (paisagem 16:9) |
