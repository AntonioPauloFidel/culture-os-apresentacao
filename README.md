# Apresentação Final — Culture OS

Apresentação interativa em HTML/CSS/JS (**20 slides full-bleed**, estética editorial inspirada em Linear/Stripe/Vercel) da entrega final do **Culture OS** (BitStudioLabs · Desenvolvimento de Sistemas · ULBRA Palmas 2026/2).

Consolida integralmente o roteiro oficial da banca (**1. Produto**, **2. Processo** e **3. Uso Responsável de IA e Domínio Individual**) e as contribuições reais dos 4 integrantes (**Antonio Paulo**, **Euclides Neto**, **Gabriela Reis** e **Sávio Junior**).

## Destaques

- **Arquitetura modular limpa:** `index.html` + `styles.css` + `app.js` + `api/feedback.js` (deploy estático zero-config na Vercel).
- **4 Telas Interativas Clicáveis:**
  1. **Visão Geral + Assistente de IA (Groq + LGPD) + Painel Aparência** (6 paletas + claro/escuro + raio-X de pseudonimização + toggle Groq Offline).
  2. **Matriz 9-Box + Hierarquia + Avaliação 360° (Anonimato < 2 pares) + PDCA** (alternância RH vs. Gestora + alerta de incongruência).
  3. **Workbench de 4 Módulos:** Metas com aceite digital, Documentação (`pgvector` + aprovação em 2 níveis), Presença Admin (API GET + CSV) e Turnover com análise agregada (0 PII).
  4. **Caminho de Erro Obrigatório:** simulador interativo de `HTTP 429` (força bruta), `HTTP 403` (RBAC/hierarquia), falha parcial na Visão Geral e fallback Groq Offline.
- **Exploração Interativa de Processo e IA:** diagrama de arquitetura clicável, 3 casos reais de *Quando a IA Errou* (Antonio, Sávio e Gabriela) e alternador de PRs reais com checklist da DoD.
- **Dois modos em 1 clique (Capa e HUD):** **Apresentação Completa (20 slides)** para a banca técnica ou **Modo Pitch (7 slides)** para apresentação enxuta de ~5 minutos.
- **Navegação & Recursos:** mapa geral (`G`), tela cheia (`F`), exportação PDF 16:9 (`P`) e painel de sugestões via GitHub Issues (`O`).

## Deploy na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new) e importe `AntonioPauloFidel/culture-os-apresentacao`.
2. Mantenha **Framework Preset: Other** e clique em **Deploy**.
3. *(Opcional)* Adicione `GITHUB_TOKEN` (permissão *Issues: Read & Write*) para que [`api/feedback.js`](api/feedback.js) grave sugestões em 1 clique. Sem o token, o painel abre a Issue preenchida direto no GitHub.

## Atalhos de teclado

| Tecla | Ação |
|---|---|
| `←` / `→` ou `Espaço` | Navegar entre os 20 slides |
| `G` | Mapa geral dos 20 slides |
| `F` | Tela cheia |
| `P` | Exportar em PDF (paisagem 16:9) |
| `O` | Abrir/fechar painel de sugestões da equipe |
