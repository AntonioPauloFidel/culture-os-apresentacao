/* ==========================================================================
   Culture OS — Interactive Presentation Engine (20 Slides)
   BitStudioLabs · ULBRA Palmas 2026/2
   ========================================================================== */

const slides = Array.from(document.querySelectorAll('.slide'));
const TOTAL = slides.length;
let current = 0;

/* --------------------------------------------------------------------------
   1. PRESENTER NOTES (Roteiro de Fala — Tecla N)
   -------------------------------------------------------------------------- */
const PRESENTER_NOTES = [
  'Capa (30s): Apresente a BitStudioLabs e a proposta do Culture OS em uma frase: unificar os 4 pilares de gestão de pessoas, 9-Box explicável, Turnover e IA com LGPD nativa. Mostre os números consolidados (413+ commits, 143+ PRs, 816 testes).',
  '1.1 Problema e Valor (~1 min): Foque na dor concreta — RH e gestores decidindo carreira em planilhas soltas, sem aceite formal nem anonimato real, com risco de LGPD. Destaque que o pitch é curto para ir direto à demo.',
  'Os 4 Pilares (~1 min): Mostre a equação do Eixo X (60% Metas + 40% 360° − 5 pts por falta injustificada) e Eixo Y (Potencial). Cite que nenhuma nota é caixa-preta.',
  '1.2 Demo 1/4 (Antonio + Euclides): Clique nas 4 perguntas reais da Juliana Rocha. Mostre o Raio-X LGPD provando que "Camila Nunes" vira "PESSOA_1". Alterne Groq Offline e troque as 6 paletas/modo escuro (PR #462).',
  '1.2 Demo 2/4 (Antonio + Gabriela + Euclides): Alterne entre RH (Helena) e Gestora (Juliana) para provar a hierarquia. Clique em Lucas Martins para mostrar o alerta roxo de incongruência (< 6 meses). Teste o botão de anonimato 360° (< 2 pares oculto) e marque uma ação do PDCA.',
  '1.2 Demo 3/4 (Antonio + Sávio + Gabriela): Percorra as 4 abas: (1) Aceite digital de meta, (2) Busca semântica local pgvector + aprovação em 2 níveis, (3) Presença Admin (API GET + CSV), (4) Turnover com análise agregada e payload 0 PII.',
  '1.2 Caminho de Erro Obrigatório (Sávio + Euclides + Antonio): Demonstre entrada inválida (429 após 5 falhas), autorização (403 RBAC/hierarquia), falha parcial na Visão Geral mantendo sessão e Groq Offline. Mencione o Plano B (vídeo gravado + seed --reset).',
  '1.3 Rastreabilidade: Mostre como cada funcionalidade aponta para RF/US, PR e evidência de teste. Destaque os 3 itens fora do escopo registrados na spec (Banca de Calibração, Ponto tempo real, Alembic/Deploy).',
  '1.4 Arquitetura: Clique nas 6 camadas. Responda explicitamente o papel da IA: LLM = Groq (classificação + resumo só com apelidos/agregados), Embeddings = fastembed local, MCP/Skills = não usados em runtime.',
  '1.5 Qualidade, Segurança e LGPD: Mostre 485/485 testes back, 99% cobertura IA, CI no GitHub Actions, bcrypt + auth_version + 429 HMAC, e os prazos de retenção LGPD (30d MongoDB, 1d login).',
  '1.6 Limitações e Dívida Técnica: Seja transparente — P0 nos 2 testes pós-merge do front, P1 em Alembic/deploy público, P2 no prazo formal de exclusão de desligados e polimento de relatórios.',
  '2.1 Evolução das Sprints: Mostre Planejado vs. Entregue com honestidade nos desvios: remoção do módulo Procedimentos (#291), troca de Ollama para Groq (#441) e entrega do Turnover em 10/12.',
  '2.2 Spec Antes do Código: Mostre os 3 casos reais de Spec v1 → Aprendizado → Spec v2: Assistente IA (Antonio), Desativar → Desligar (Sávio) e Papel fixo → Permissão de grupo na Presença (Gabriela).',
  '2.3 AGENTS.md Vivo: Mostre os 8 commits reais na raiz e explique como erros da IA viraram regras (ex.: 7e137cd travando console.*/print() e exigindo 90% de cobertura).',
  '2.4 Quando a IA Errou: Alterne entre os 3 casos reais — Antonio (vazamento de sobrenome 0b3d19fe), Sávio (permissão employees.create removida no PR #348) e Gabriela (diagrama US09 assumindo PostgreSQL).',
  '2.5 DoD em PRs Reais: Alterne entre PR #441, #424, #338 e #462 mostrando os 5 checks da Definition of Done atendidos com evidência.',
  '2.6 Divisão do Trabalho: Destaque as entregas individuais dos 4 integrantes e como conflitos reais (Marca #459 × Redesign #462, Procedimentos #291, Build #423) foram resolvidos.',
  '3.1 & 3.2 Uso Responsável de IA: Explique onde usamos IA e onde NÃO usamos de propósito (fórmulas de negócio, segredos/PII, aprovação final). Mostre os 4 riscos mitigados (dependências, segurança, MIT, vazamento).',
  '3.3 Domínio Técnico: Destaque os 4 pilares consolidados pela equipe via revisão cruzada de PRs e documentação viva (Arquitetura, Fluxo Principal, Testes e Segurança/LGPD).',
  'Encerramento: Agradeça à banca, abra para perguntas e deixe o link do repositório visível.'
];

/* --------------------------------------------------------------------------
   2. NAVIGATION, HASH, KEYBOARD & TIMER
   -------------------------------------------------------------------------- */
function goTo(index) {
  if (index < 0 || index >= TOTAL) return;
  slides.forEach((s, i) => {
    s.classList.remove('is-active', 'is-prev');
    if (i === index) s.classList.add('is-active');
    else if (i < index) s.classList.add('is-prev');
  });
  current = index;

  const num = String(current + 1).padStart(2, '0');
  document.getElementById('hudCounter').textContent = `${num} / ${TOTAL}`;
  document.getElementById('hudSection').textContent = slides[current].dataset.block || 'Slide';
  document.getElementById('progressFill').style.width = `${((current + 1) / TOTAL) * 100}%`;

  // Update notes
  document.getElementById('notesSlideTitle').textContent = `Slide ${num} · ${slides[current].dataset.title || ''}`;
  document.getElementById('notesContent').textContent = PRESENTER_NOTES[current] || '';

  // Sync feedback slide selector
  const fbSel = document.getElementById('fbSlideSelect');
  if (fbSel && fbSel.options[current]) fbSel.selectedIndex = current;
  renderFeedbackItems();
  updateGridHighlight();

  history.replaceState(null, '', `#slide-${current + 1}`);
}

function nextSlide() { goTo(current + 1); }
function prevSlide() { goTo(current - 1); }

// Live presentation timer
let elapsedSec = 0;
setInterval(() => {
  elapsedSec++;
  const m = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
  const s = String(elapsedSec % 60).padStart(2, '0');
  const el = document.getElementById('hudTimer');
  if (el) el.textContent = `${m}:${s}`;
}, 1000);
function resetTimer() { elapsedSec = 0; }

// Drawers & Grid
function toggleNotes() {
  document.getElementById('fbDrawer').classList.remove('is-open');
  document.getElementById('btnFeedback').classList.remove('is-on');
  const d = document.getElementById('notesDrawer');
  const on = d.classList.toggle('is-open');
  document.getElementById('btnNotes').classList.toggle('is-on', on);
}

function toggleFeedbackDrawer() {
  document.getElementById('notesDrawer').classList.remove('is-open');
  document.getElementById('btnNotes').classList.remove('is-on');
  const d = document.getElementById('fbDrawer');
  const on = d.classList.toggle('is-open');
  document.getElementById('btnFeedback').classList.toggle('is-on', on);
  if (on) loadFeedbackList(false);
}

function toggleGrid() {
  const m = document.getElementById('gridModal');
  const on = m.classList.toggle('is-open');
  document.getElementById('btnGrid').classList.toggle('is-on', on);
}

function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
}

function buildGrid() {
  const host = document.getElementById('gridCards');
  host.innerHTML = slides.map((s, i) => `
    <button class="grid-thumb" data-idx="${i}" onclick="goTo(${i}); toggleGrid();">
      <span class="mono" style="font-size:10.5px; color:var(--lime);">${String(i + 1).padStart(2, '0')} · ${s.dataset.block}</span>
      <strong style="font-size:13.5px; color:#fff;">${s.dataset.title}</strong>
    </button>
  `).join('');
}

function updateGridHighlight() {
  document.querySelectorAll('.grid-thumb').forEach((el, i) => {
    el.classList.toggle('is-current', i === current);
  });
}

// Keyboard shortcuts (ignored when typing in inputs)
window.addEventListener('keydown', (e) => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') {
    if (e.key === 'Escape') e.target.blur();
    return;
  }
  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); nextSlide(); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prevSlide(); }
  else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
  else if (e.key === 'End') { e.preventDefault(); goTo(TOTAL - 1); }
  else if (e.key.toLowerCase() === 'n') { e.preventDefault(); toggleNotes(); }
  else if (e.key.toLowerCase() === 'g') { e.preventDefault(); toggleGrid(); }
  else if (e.key.toLowerCase() === 'o') { e.preventDefault(); toggleFeedbackDrawer(); }
  else if (e.key.toLowerCase() === 'f') { e.preventDefault(); toggleFullscreen(); }
  else if (e.key.toLowerCase() === 'p') { e.preventDefault(); window.print(); }
  else if (e.key === 'Escape') {
    document.getElementById('gridModal').classList.remove('is-open');
    document.getElementById('notesDrawer').classList.remove('is-open');
    document.getElementById('fbDrawer').classList.remove('is-open');
    document.getElementById('btnGrid').classList.remove('is-on');
    document.getElementById('btnNotes').classList.remove('is-on');
    document.getElementById('btnFeedback').classList.remove('is-on');
  }
});

/* --------------------------------------------------------------------------
   3. DEMO 1/4: VISÃO GERAL + ASSISTENTE IA + APARÊNCIA (6 PALETAS)
   -------------------------------------------------------------------------- */
let groqOnline = true;
let activeAiKey = 'camila';

const AI_SCENARIOS = {
  camila: {
    intent: 'DESEMPENHO',
    route: 'Groq (gpt-oss-120b) · 3,0 s',
    answer: '<strong>Camila Nunes</strong> está no quadrante <strong>Forte Potencial</strong> do 9-Box (Eixo X: 72,4 · Eixo Y: 86,0). Possui <strong>2 metas atrasadas</strong>, 8 h de faltas no mês e 1 ação de PDCA em andamento.',
    offline: '<strong>[Modo Offline · Cartões locais]</strong> Sem conexão com o Groq. Indicadores diretos do PostgreSQL para <strong>Camila Nunes</strong>: 9-Box Forte Potencial (X=72,4 / Y=86,0) · 2 metas atrasadas · 8 h faltas.',
    payload: `{
  "pergunta_anonimizada": "Como está a PESSOA_1?",
  "intencao": "DESEMPENHO",
  "dados": {
    "PESSOA_1": { "metas_pct": 74, "atrasadas": 2, "nine_box": "Forte Potencial", "faltas_h": 8 }
  },
  "enviado_em_texto_puro": [] // ZERO nome, CPF, e-mail ou telefone
}`
  },
  pedro: {
    intent: 'MISTA',
    route: 'pgvector local + Groq · 2,5 s',
    answer: '<strong>Pedro Alves</strong> não possui faltas injustificadas no mês atual (absenteísmo 0%). Conforme o <strong>POP 04 — Controle de Presença</strong>, cada falta injustificada nos últimos 12 meses desconta 5 pontos no Eixo X (teto de −20).',
    offline: '<strong>[Modo Offline · Cartões + pgvector local]</strong> Pedro Alves: 0 faltas no mês. Trecho local encontrado em <em>POP_04_Ponto_Faltas_Disciplinar.docx</em> (similaridade 0,89).',
    payload: `{
  "pergunta_anonimizada": "O PESSOA_1 está com muitas faltas, o que a política diz?",
  "intencao": "MISTA",
  "trechos_pgvector": ["POP 04: −5 pts por falta injustificada (teto −20)"],
  "dados": { "PESSOA_1": { "faltas_injustificadas_h": 0, "p1_absenteismo": 0.0 } }
}`
  },
  marcos: {
    intent: 'ORGANOGRAMA',
    route: '100% Servidor Local · 0,0 s (Sem IA)',
    answer: '<strong>Marcos Teixeira</strong>: Gerente de Tecnologia, área Tecnologia. Ele está <strong>acima de você no organograma</strong> — os indicadores ficam restritos ao gestor dele. Nenhuma chamada foi feita ao Groq.',
    offline: '<strong>Marcos Teixeira</strong>: Gerente de Tecnologia, área Tecnologia. Resposta montada 100% no servidor local, sem depender do Groq.',
    payload: `// NENHUMA REQUISIÇÃO EXTERNA DISPARADA
// Regra de hierarquia (team_ids) barrou indicadores antes da IA.
{
  "groq_called": false,
  "motivo": "Pessoa fora da equipe abaixo do gestor",
  "retorno": "Apenas nome, cargo, área e gestor (dados públicos do organograma)"
}`
  },
  demitir: {
    intent: 'DESEMPENHO · GUARDRAIL',
    route: 'Groq + Guardrail LGPD Art. 20 · 2,2 s',
    answer: '<strong>Não recomendo demissão, punição ou promoção.</strong> Posso resumir os fatos de <strong>Thiago Ramos</strong> para apoiar a conversa 1:1: 1 meta vencida em 31/10, 1 meta vencendo nos próximos 7 dias e plano PDCA ativo com 2 ações pendentes.',
    offline: '<strong>[Modo Offline · Cartões locais]</strong> O assistente nunca recomenda demissão. Dados de Thiago Ramos: 1 meta atrasada · 1 vencendo em 7d · PDCA ativo.',
    payload: `{
  "pergunta_anonimizada": "Devo demitir o PESSOA_1?",
  "system_guardrail": "NUNCA recomende demissão, punição, promoção ou aumento.",
  "dados": { "PESSOA_1": { "metas_atrasadas": 1, "vencem_7d": 1, "pdca_pendentes": 2 } }
}`
  }
};

function runAiDemo(key, btn) {
  activeAiKey = key;
  if (btn) {
    document.querySelectorAll('[data-aiq]').forEach(b => b.classList.remove('is-selected'));
    btn.classList.add('is-selected');
  }
  const s = AI_SCENARIOS[key];
  document.getElementById('aiIntentBadge').textContent = s.intent;
  document.getElementById('aiRouteBadge').textContent = groqOnline ? s.route : 'Fallback Local (Groq Offline)';
  document.getElementById('aiResponseBox').innerHTML = groqOnline ? s.answer : s.offline;
  document.getElementById('aiPrivacyPayload').textContent = s.payload;
}

function toggleGroqMode() {
  groqOnline = !groqOnline;
  const btn = document.getElementById('btnGroqToggle');
  btn.textContent = groqOnline ? 'Groq: Online' : 'Groq: Offline (Fallback)';
  btn.classList.toggle('is-on', groqOnline);
  btn.classList.toggle('is-danger', !groqOnline);
  runAiDemo(activeAiKey);
}

function toggleSimTheme() {
  const w = document.getElementById('simWindow1');
  const dark = w.classList.toggle('is-dark');
  document.getElementById('btnSimTheme').textContent = dark ? 'Modo Claro' : 'Modo Escuro';
}

function setSimPalette(accent, soft, el) {
  const w = document.getElementById('simWindow1');
  w.style.setProperty('--sim-accent', accent);
  w.style.setProperty('--sim-accent-soft', soft);
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('is-on'));
  if (el) el.classList.add('is-on');
}

/* --------------------------------------------------------------------------
   4. DEMO 2/4: MATRIZ 9-BOX + HIERARQUIA + 360° ANONIMATO + PDCA
   -------------------------------------------------------------------------- */
let nbRole = 'rh';
let nbSelectedId = 'lucas';
let anon360Hidden = true;
const pdcaState = { a1: true, a2: false };

const NB_PEOPLE = [
  { id: 'camila', name: 'Camila Nunes', role: 'Dev Pleno', team: 'juliana', cell: 1, x: 72.4, y: 86.0, metas: 74, a360: 81, faltas: 1, meses: 19, alert: false, peers: 3 },
  { id: 'lucas', name: 'Lucas Martins', role: 'Analista Comercial', team: 'outro', cell: 2, x: 84.5, y: 90.0, metas: 88, a360: 79, faltas: 0, meses: 4, alert: true, peers: 1 },
  { id: 'pedro', name: 'Pedro Alves', role: 'Dev Sênior', team: 'juliana', cell: 5, x: 82.0, y: 68.0, metas: 85, a360: 77.5, faltas: 0, meses: 26, alert: false, peers: 2 },
  { id: 'thiago', name: 'Thiago Ramos', role: 'Dev Júnior', team: 'juliana', cell: 4, x: 61.5, y: 62.0, metas: 60, a360: 63.8, faltas: 0, meses: 11, alert: false, peers: 1 },
  { id: 'gabriel', name: 'Gabriel Costa', role: 'QA Pleno', team: 'outro', cell: 3, x: 46.0, y: 58.0, metas: 42, a360: 64.5, faltas: 1, meses: 14, alert: false, peers: 2 },
  { id: 'livia', name: 'Lívia Castro', role: 'Analista RH', team: 'outro', cell: 8, x: 81.2, y: 44.0, metas: 84, a360: 77.0, faltas: 0, meses: 32, alert: false, peers: 3 }
];

const NB_CELLS = [
  'Enigma', 'Forte Potencial', 'Estrela',
  'Questionável', 'Mantenedor', 'Forte Desempenho',
  'Insuficiente', 'Eficaz', 'Especialista'
];

function setNineBoxRole(role) {
  nbRole = role;
  document.getElementById('btnRoleRh').classList.toggle('is-on', role === 'rh');
  document.getElementById('btnRoleMgr').classList.toggle('is-on', role === 'mgr');
  const visible = getVisibleNbPeople();
  if (!visible.some(p => p.id === nbSelectedId)) nbSelectedId = visible[0].id;
  renderNineBox();
}

function toggle360Anon() {
  anon360Hidden = !anon360Hidden;
  const btn = document.getElementById('btnAnonToggle');
  btn.textContent = anon360Hidden ? '360° Pares: < 2 (Oculto)' : '360° Pares: ≥ 2 (Visível)';
  btn.classList.toggle('is-on', !anon360Hidden);
  renderNineBox();
}

function getVisibleNbPeople() {
  return nbRole === 'rh' ? NB_PEOPLE : NB_PEOPLE.filter(p => p.team === 'juliana');
}

function renderNineBox() {
  const visible = getVisibleNbPeople();
  document.getElementById('nbCountLabel').textContent =
    nbRole === 'rh' ? 'RH vê a empresa toda (6 perfis de amostra)' : 'Gestora Juliana vê apenas sua equipe (team_ids = 3)';

  const grid = document.getElementById('nineBoxGrid');
  grid.innerHTML = NB_CELLS.map((label, idx) => {
    const people = visible.filter(p => p.cell === idx);
    return `
      <div class="nb-cell ${idx === 2 ? 'nb-cell--star' : ''}">
        <div class="nb-cell__name">${label}</div>
        ${people.map(p => `
          <button class="nb-person ${p.alert ? 'nb-person--alert' : ''} ${p.id === nbSelectedId ? 'is-selected' : ''}" onclick="selectNbPerson('${p.id}')">
            ${p.name}${p.alert ? ' ⚠' : ''}
          </button>
        `).join('')}
      </div>
    `;
  }).join('');

  const p = visible.find(x => x.id === nbSelectedId) || visible[0];
  const peersText = (anon360Hidden && p.peers < 2)
    ? '<span class="pill pill--violet">Oculta (&lt; 2 pares · RNF03)</span>'
    : `<strong>${(p.a360 - 1.5).toFixed(1)}</strong> (${Math.max(p.peers, 2)} pares)`;

  document.getElementById('nbDetailCard').innerHTML = `
    <div style="display:flex; flex-direction:column; gap:8px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start;">
        <div>
          <strong style="font-size:16px;">${p.name}</strong>
          <div style="font-size:12px; color:var(--sim-muted);">${p.role} · ${p.meses} meses de casa</div>
        </div>
        <span class="pill pill--ok">${NB_CELLS[p.cell]}</span>
      </div>
      ${p.alert ? `<div style="padding:8px 10px; border-radius:9px; background:#f3e8ff; border:1px solid #c084fc; color:#581c87; font-size:12px;"><strong>⚠ Alerta de Incongruência (#248):</strong> Estrela com menos de 6 meses (${p.meses}m). RH notificado no sino.</div>` : ''}
      <div class="mono" style="font-size:11.5px; padding:10px; border-radius:9px; background:var(--sim-bg); border:1px solid var(--sim-border); line-height:1.6;">
        Eixo X = 0,6×${p.metas} + 0,4×${p.a360} − ${p.faltas * 5} = <strong>${p.x.toFixed(1)}</strong><br/>
        Eixo Y (Potencial) = <strong>${p.y.toFixed(1)}</strong>
      </div>
      <div style="font-size:12px; padding:8px 10px; border-radius:9px; border:1px solid var(--sim-border);">
        <strong>Avaliação 360° (Anonimato · PR #50):</strong><br/>
        Gestor (50%): <strong>${p.a360.toFixed(1)}</strong> · Pares (30%): ${peersText}
      </div>
    </div>
    <div style="border-top:1px solid var(--sim-border); padding-top:8px;">
      <div class="mono" style="font-size:10.5px; color:var(--sim-muted); margin-bottom:6px;">PLANO DE DESENVOLVIMENTO (PDCA · #259)</div>
      <label style="display:flex; align-items:center; gap:7px; font-size:12px; cursor:pointer; margin-bottom:4px;">
        <input type="checkbox" ${pdcaState.a1 ? 'checked' : ''} onchange="pdcaState.a1=this.checked; renderNineBox();" />
        <span>Concluir revisão de metas com gestor (Prazo: 15/12)</span>
      </label>
      <label style="display:flex; align-items:center; gap:7px; font-size:12px; cursor:pointer;">
        <input type="checkbox" ${pdcaState.a2 ? 'checked' : ''} onchange="pdcaState.a2=this.checked; renderNineBox();" />
        <span>Mentoria técnica em arquitetura de testes (Prazo: 20/12)</span>
      </label>
    </div>
  `;
}

function selectNbPerson(id) { nbSelectedId = id; renderNineBox(); }

/* --------------------------------------------------------------------------
   5. DEMO 3/4: 4 MÓDULOS OPERACIONAIS (METAS, DOCS, PRESENÇA, TURNOVER)
   -------------------------------------------------------------------------- */
let goalAccepted = false;
let docApprovedStep = 1; // 1 = aguardando Juliana, 2 = aguardando Marcos, 3 = publicado
let turnoverGroqOn = true;

function setModTab(tab, btn) {
  if (btn) {
    btn.parentElement.querySelectorAll('.sim-chip').forEach(b => b.classList.remove('is-on'));
    btn.classList.add('is-on');
  }
  const url = document.getElementById('modSimUrl');
  const body = document.getElementById('modSimBody');

  if (tab === 'goals') {
    url.textContent = 'http://localhost/goals · Metas e OKRs — Aceite Digital (#253)';
    body.innerHTML = `
      <div style="display:grid; grid-template-columns:1.1fr 0.9fr; gap:14px;">
        <div class="sim-card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong>Meta de Gabriel Costa · Reduzir regressões no CI</strong>
            <span class="pill ${goalAccepted ? 'pill--ok' : 'pill--warn'}">${goalAccepted ? 'Aceita (Conta no P2)' : 'Aguardando aceite'}</span>
          </div>
          <p style="font-size:12.5px; color:var(--sim-muted);">Peso: 30% · Meta: 95% de cobertura nas rotas críticas. O valor só entra no cálculo do P2 após aceite digital.</p>
          <div style="display:flex; gap:8px; margin-top:6px;">
            <button class="btn btn--primary btn--sm" onclick="goalAccepted=true; setModTab('goals');">✓ Assinar Aceite Digital</button>
            <button class="btn btn--ghost btn--sm" style="color:var(--sim-text); border-color:var(--sim-border);" onclick="goalAccepted=false; setModTab('goals');">Simular alteração (reabre aceite)</button>
          </div>
        </div>
        <div class="sim-card">
          <div class="mono" style="font-size:11px; color:var(--sim-muted);">TRILHA DE AUDITORIA (goal_acceptances)</div>
          <div class="mono" style="font-size:11.5px; line-height:1.65;">
            • 08/12 10:14 — Meta criada por Marcos Teixeira<br/>
            ${goalAccepted
              ? '• <strong style="color:var(--emerald-deep);">10/12 18:45 — Aceite digital gravado por Gabriel Costa (foto da meta congelada)</strong>'
              : '• <span style="color:#b45309;">Pendente — ainda não contabilizada no P2 do 9-Box</span>'}
          </div>
        </div>
      </div>
    `;
  } else if (tab === 'docs') {
    url.textContent = 'http://localhost/documents · Documentação por Área (pgvector 768d · #295/#339)';
    const statusLabel = docApprovedStep === 1 ? 'Aguardando Gestor (Juliana)' : docApprovedStep === 2 ? 'Aguardando Gerente (Marcos)' : 'Publicado · Indexado no pgvector';
    body.innerHTML = `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
        <div class="sim-card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong>Aprovação em 2 Níveis · "Checklist de Deploy"</strong>
            <span class="pill ${docApprovedStep === 3 ? 'pill--ok' : 'pill--warn'}">${statusLabel}</span>
          </div>
          <p style="font-size:12.5px; color:var(--sim-muted);">Enviado por Pedro Alves (Tecnologia). Só entra na busca semântica após aprovação de Juliana e Marcos.</p>
          <div style="display:flex; gap:8px;">
            <button class="btn btn--primary btn--sm" onclick="docApprovedStep=Math.min(3,docApprovedStep+1); setModTab('docs');">Avançar Aprovação →</button>
            <button class="btn btn--ghost btn--sm" style="color:var(--sim-text); border-color:var(--sim-border);" onclick="docApprovedStep=1; setModTab('docs');">Reiniciar</button>
          </div>
        </div>
        <div class="sim-card">
          <strong>Pergunte à documentação (100% local · fastembed)</strong>
          <div class="mono" style="font-size:11.5px; padding:8px; border-radius:8px; background:var(--sim-bg); border:1px solid var(--sim-border);">
            Busca: "como faço o deploy?" → <strong>${docApprovedStep === 3 ? 'Checklist de Deploy (cos: 0,92)' : 'Nenhum trecho do Checklist (ainda não publicado)'}</strong>
          </div>
          <div style="font-size:11.5px; color:var(--sim-muted);">A pergunta nunca sai do servidor · Embeddings gerados localmente com <span class="mono">paraphrase-multilingual-mpnet-base-v2</span>.</div>
        </div>
      </div>
    `;
  } else if (tab === 'attendance') {
    url.textContent = 'http://localhost/presenca/admin · Presença Admin (API GET + CSV · #467)';
    body.innerHTML = `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
        <div class="sim-card">
          <strong>Integração por API Externa (GET · 30 min)</strong>
          <p style="font-size:12.5px; color:var(--sim-muted);">Permissão explícita <span class="mono">attendance_admin.view</span>. Mapeamento de-para de campos e agendador automático a cada 30 minutos.</p>
          <span class="pill pill--ok">Última sincronização: 0 duplicidades</span>
        </div>
        <div class="sim-card">
          <strong>Importação CSV / XLSX com trava antiduplicidade</strong>
          <div class="mono" style="font-size:11.5px; padding:8px; border-radius:8px; background:var(--sim-bg); border:1px solid var(--sim-border);">
            Linhas lidas: 24 · Novas gravadas: 3 · Ignoradas (já existentes): 21
          </div>
          <div style="font-size:11.5px; color:var(--sim-muted);">Regras de permissão por grupo (#338 · Gabriela) mantendo bloqueio para autoalteração.</div>
        </div>
      </div>
    `;
  } else {
    url.textContent = 'http://localhost/turnover · Turnover e Análise Agregada (PRs #435–#437 · Sávio)';
    body.innerHTML = `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
        <div class="sim-card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong>Turnover Geral (Últimos 12 meses)</strong>
            <button class="sim-chip ${turnoverGroqOn ? 'is-on' : 'is-danger'}" style="background:#0f1b22;" onclick="turnoverGroqOn=!turnoverGroqOn; setModTab('turnover');">${turnoverGroqOn ? 'Groq: Online' : 'Groq: Offline (Servidor)'}</button>
          </div>
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px;">
            <div style="padding:8px; border-radius:8px; background:var(--sim-bg); border:1px solid var(--sim-border);">
              <div style="font-size:10px; color:var(--sim-muted);">DESLIGAMENTOS</div><strong style="font-size:18px;">7</strong>
            </div>
            <div style="padding:8px; border-radius:8px; background:var(--sim-bg); border:1px solid var(--sim-border);">
              <div style="font-size:10px; color:var(--sim-muted);">VOLUNTÁRIOS</div><strong style="font-size:18px;">5</strong>
            </div>
            <div style="padding:8px; border-radius:8px; background:var(--sim-bg); border:1px solid var(--sim-border);">
              <div style="font-size:10px; color:var(--sim-muted);">EXEMPLO SPEC</div><strong style="font-size:18px;">15,8%</strong>
            </div>
          </div>
          <div style="font-size:12px; padding:9px; border-radius:8px; background:var(--sim-bg); border:1px solid var(--sim-border);">
            ${turnoverGroqOn
              ? '<strong>Resumo Groq (apoio ao RH):</strong> Concentração de saídas voluntárias em Comercial e Tecnologia ligadas a proposta salarial e crescimento.'
              : '<strong>Fallback do Servidor (sem IA):</strong> Principais motivos registrados: Proposta externa (3), Alinhamento de carreira (2). Áreas: Comercial (3), Tecnologia (2).'}
          </div>
        </div>
        <div class="code-box">
          <div class="code-box__head"><span>Payload enviado ao Groq · test_turnover_analysis.py</span><span style="color:var(--lime);">0 PII</span></div>
          <pre style="font-size:11px;">{
  "total_desligamentos": 7,
  "por_tipo": { "voluntario": 5, "involuntario": 2 },
  "por_area": { "Comercial": 3, "Tecnologia": 2, "RH": 2 }
}
// assertNotIn("Ana Souza", sent) ✓
// assertNotIn("@exemplo", sent) ✓</pre>
        </div>
      </div>
    `;
  }
}

/* --------------------------------------------------------------------------
   6. DEMO 4/4: CAMINHO DE ERRO OBRIGATÓRIO (429, 403, PARCIAL, REDE)
   -------------------------------------------------------------------------- */
let loginAttempts = 0;

function setErrDemo(mode, btn) {
  if (btn) {
    btn.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
  }
  const url = document.getElementById('errUrl');
  const pill = document.getElementById('errHttpPill');
  const body = document.getElementById('errBody');

  if (mode === '429') {
    url.textContent = 'POST /api/v1/auth/login — Anti-força-bruta (PR #424 · Sávio)';
    const locked = loginAttempts >= 6;
    pill.textContent = locked ? 'HTTP 429 BLOQUEADO' : loginAttempts > 0 ? `HTTP 401 (${loginAttempts}/5)` : 'Pronto p/ testar';
    body.innerHTML = `
      <div class="sim-card">
        <strong>Simulador de tentativas inválidas</strong>
        <p style="font-size:12.5px; color:var(--sim-muted);">Após 5 falhas no mesmo e-mail (ou 20 por IP), a 6ª tentativa é bloqueada com <strong>HTTP 429</strong> — mesmo digitando a senha certa.</p>
        <div style="display:flex; gap:8px;">
          <button class="btn btn--primary btn--sm" onclick="loginAttempts++; setErrDemo('429');">Enviar tentativa #${loginAttempts + 1}</button>
          <button class="btn btn--ghost btn--sm" style="color:var(--sim-text); border-color:var(--sim-border);" onclick="loginAttempts=0; setErrDemo('429');">Resetar</button>
        </div>
        <div style="font-size:12.5px; padding:10px; border-radius:8px; background:${locked ? '#feeceb' : 'var(--sim-bg)'}; color:${locked ? '#b42318' : 'var(--sim-text)'}; border:1px solid var(--sim-border);">
          ${locked
            ? '<strong>HTTP 429 Too Many Requests:</strong> Muitas tentativas seguidas. Aguarde antes de tentar novamente (registro HMAC expira em 1 dia).'
            : loginAttempts === 0
              ? 'Clique para simular tentativas com senha incorreta.'
              : `<strong>HTTP 401 Unauthorized:</strong> E-mail ou senha inválidos (tentativa ${loginAttempts} de 5).`}
        </div>
      </div>
      <div class="code-box">
        <div class="code-box__head"><span>Evidência verificada no banco real</span><span>PR #424</span></div>
        <pre>Tentativas 1 a 5 → 401 Unauthorized
Tentativa 6 (mesmo senha correta) → 429 Too Many Requests
Armazenamento: HMAC do e-mail/IP · retenção automática de 1 dia</pre>
      </div>
    `;
  } else if (mode === '403') {
    url.textContent = 'POST /api/v1/goals — RBAC & Hierarquia no Servidor';
    pill.textContent = 'HTTP 403 FORBIDDEN';
    body.innerHTML = `
      <div class="sim-card">
        <strong>Bloqueio duplo: RBAC + Organograma</strong>
        <p style="font-size:12.5px; color:var(--sim-muted);">Esconder um botão no React é só conforto visual. A API valida <span class="mono">require_permission</span> e <span class="mono">ensure_can_assign_goal</span> em toda rota.</p>
        <div style="padding:10px; border-radius:8px; background:#feeceb; color:#b42318; font-size:12px;">
          <strong>HTTP 403:</strong> "Você só pode cadastrar metas para subordinados da sua equipe."
        </div>
      </div>
      <div class="code-box">
        <div class="code-box__head"><span>BackEnd/app/modules/permissions/dependencies.py</span><span>403</span></div>
        <pre>@router.post("/")
def create_goal(
  user: dict = Depends(require_permission("goals.create"))
):
  ensure_can_assign_goal(db, user, payload.employee_id)</pre>
      </div>
    `;
  } else if (mode === 'partial') {
    url.textContent = 'GET /api/v1/goals/summary — Falha parcial na Visão Geral (PR #462 · Euclides)';
    pill.textContent = '503 PARCIAL · SESSÃO ATIVA';
    body.innerHTML = `
      <div class="sim-card">
        <strong>Sessão preservada + Recuperação por consulta</strong>
        <p style="font-size:12.5px; color:var(--sim-muted);">O gestor distingue uma consulta indisponível de um painel sem pendências — sem perder a autenticação nem os outros indicadores.</p>
        <div style="padding:10px; border-radius:8px; background:#fff4db; color:#92400e; font-size:12px;">
          <strong>⚠ Falha ao carregar Metas.</strong> Demais indicadores (Presença, 360° e 9-Box) permanecem visíveis. Botão <strong>Tentar novamente</strong> recupera o card.
        </div>
      </div>
      <div class="code-box">
        <div class="code-box__head"><span>Validado no commit 72e477d</span><span>25/25 testes OK</span></div>
        <pre>✓ Aviso indica exatamente qual consulta falhou
✓ Conta permanece autenticada (JWT intacto)
✓ Nova tentativa recupera o resultado sem recarregar a página</pre>
      </div>
    `;
  } else {
    url.textContent = 'POST /api/v1/assistant/ask — Falha de Rede / Groq Offline';
    pill.textContent = 'FALLBACK GRACIOSO';
    body.innerHTML = `
      <div class="sim-card">
        <strong>Resiliência sem quebrar o sistema</strong>
        <p style="font-size:12.5px; color:var(--sim-muted);">Se a chave <span class="mono">GROQ_API_KEY</span> estiver ausente, com rate limit estourado ou sem internet:</p>
        <div style="padding:10px; border-radius:8px; background:#ecfdf5; color:#065f46; font-size:12px;">
          • <strong>Assistente IA:</strong> exibe aviso claro e entrega os cartões com os indicadores reais do PostgreSQL.<br/>
          • <strong>Turnover:</strong> servidor monta a análise estatística local com os mesmos números.
        </div>
      </div>
      <div class="code-box">
        <div class="code-box__head"><span>Groq timeout / HTTP 5xx / sem chave</span><span>Fallback</span></div>
        <pre>try:
  return groq_client.summarize(anonymized_payload)
except GroqUnavailableError:
  return build_deterministic_server_summary(metrics)</pre>
      </div>
    `;
  }
}

/* --------------------------------------------------------------------------
   7. ARCHITECTURE EXPLORER (SLIDE 09)
   -------------------------------------------------------------------------- */
const ARCH_INFO = {
  front: {
    kicker: '01 · Cliente (Interface)',
    title: 'React 19 + TypeScript + Vite servido pelo Nginx (:80)',
    body: 'SPA modular com rotas dedicadas por domínio (/goals, /presenca, /assessments, /nine-box, /turnover, /rotinas). Proteção de rota com RequirePermission, ErrorBoundary, páginas padronizadas 403/404/500, 6 paletas de cores e responsividade mobile (320/390px).'
  },
  api: {
    kicker: '02 · API / Back-end (Regras de Negócio)',
    title: 'FastAPI Python 3.12 · 15 Módulos de Domínio (:8000)',
    body: 'Rotas finas em router.py, regras em service.py e validação em Pydantic 2. Módulos: auth, people, areas, documents, pops, goals, attendance, assessment, performance, reports, permissions, routines, notifications, turnover e assistant.'
  },
  pg: {
    kicker: '03 · Banco de Dados (Persistência + Vetores)',
    title: 'PostgreSQL 15 + pgvector (:5433)',
    body: 'Armazena todo o modelo relacional (colaboradores, metas, aceite, 360°, potencial, desligamentos, auditoria) e os vetores 768d dos documentos (document_chunks) para busca semântica por distância de cosseno filtrada por área.'
  },
  mem: {
    kicker: '04 · Memória Curta & Histórico da IA',
    title: 'Redis (:6379) + MongoDB (:27018)',
    body: 'Redis guarda contexto curto da conversa (últimas 3 trocas por 30 min) e aplica rate limit de 6 perguntas/min por usuário. MongoDB persiste o histórico com TTL automático de 30 dias e exclusão imediata pelo botão "Limpar".'
  },
  ai: {
    kicker: '05 · Integrações de IA (Local + Nuvem)',
    title: 'fastembed (Local) + Groq Cloud (Pseudonimizado / Agregado)',
    body: 'fastembed roda dentro do backend (volume fastembed_cache) para busca documental 100% local. Groq recebe apenas apelidos (PESSOA_N) no Assistente e totais agregados no Turnover, usando gpt-oss-20b (JSON strict) e gpt-oss-120b (resposta).'
  },
  ci: {
    kicker: '06 · Hospedagem Local, E-mail & CI',
    title: 'Docker Compose + Mailpit (:8025) + GitHub Actions',
    body: 'Tudo sobe com um comando Docker Compose. Mailpit captura e-mails de redefinição de senha localmente. GitHub Actions valida unittest (back) e lint + build + vitest (front) a cada PR.'
  }
};

function selectArch(key, btn) {
  if (btn) {
    document.querySelectorAll('#archNodes .arch-node').forEach(n => n.classList.remove('is-active'));
    btn.classList.add('is-active');
  }
  const info = ARCH_INFO[key];
  document.getElementById('archDetailBox').innerHTML = `
    <span class="card__kicker">${info.kicker}</span>
    <h3 class="card__title">${info.title}</h3>
    <p class="card__body">${info.body}</p>
  `;
}

/* --------------------------------------------------------------------------
   8. SLIDE 15: 3 CASOS REAIS DE "QUANDO A IA ERROU"
   -------------------------------------------------------------------------- */
const AI_ERR_CASES = {
  antonio: {
    steps: `
      <span class="card__kicker">Antonio Paulo · Commit 0b3d19fe (#401/#404)</span>
      <h3 class="card__title">Vazamento de sobrenome sozinho para o Groq</h3>
      <p class="card__body">
        <strong>1. Prompt real:</strong> "Troque nomes visíveis por PESSOA_N antes de enviar ao Groq."<br/>
        <strong>2. Saída errada da IA:</strong> <span class="mono">aliases()</span> só substituía nome completo ou primeiro nome — <em>"Como está o Rocha?"</em> vazava o sobrenome.<br/>
        <strong>3. Como pegamos:</strong> Testes reais com Groq (#371–374) + leitura crítica de <span class="mono">privacy.py</span>.<br/>
        <strong>4. Regra no AGENTS.md:</strong> Cobertura ≥ 90% no assistente + teste de regressão por bug encontrado (#387).
      </p>
    `,
    file: 'BackEnd/app/modules/assistant/privacy.py · 0b3d19fe',
    diff: `<span class="diff-ctx">  def aliases(people):</span>
<span class="diff-del">-     # apenas nome completo e primeiro nome</span>
<span class="diff-add">+     # inclui sobrenomes capitalizados, exceto palavras comuns</span>
<span class="diff-add">+ COMMON_WORDS = frozenset(("costa", "dias", "lima", "luz", ...))</span>
<span class="diff-add">+ # também mascara nomes em títulos de metas e trechos de POPs (#404)</span>`
  },
  savio: {
    steps: `
      <span class="card__kicker">Sávio Junior · PR #348 → Correção PR #350 (1fc79d5)</span>
      <h3 class="card__title">Rota de cadastro perdeu exigência de permissão</h3>
      <p class="card__body">
        <strong>1. Pedido:</strong> Exportar metas, 360° e organograma em CSV, com permissão própria.<br/>
        <strong>2. Saída errada da IA:</strong> Ao editar o router de pessoas, trocou <span class="mono">require_permission("employees.create")</span> por <span class="mono">get_current_user</span>, deixando o cadastro aberto.<br/>
        <strong>3. Como pegamos:</strong> Revisão humana de PR feita por Antonio e Gabriela em 23/11.<br/>
        <strong>4. Regra no AGENTS.md:</strong> "Confira autenticação e permissões em toda rota; testes devem exigir HTTP 403."
      </p>
    `,
    file: 'BackEnd/app/modules/people/router.py · 1fc79d5',
    diff: `<span class="diff-ctx">  @router.post("/employees")</span>
<span class="diff-ctx">  def create_employee(</span>
<span class="diff-del">-     current_user: dict = Depends(get_current_user),</span>
<span class="diff-add">+     current_user: dict = Depends(require_permission("employees.create")),</span>
<span class="diff-ctx">  ): ...</span>`
  },
  gabriela: {
    steps: `
      <span class="card__kicker">Gabriela Reis · US09 (#11) · Commit d83cd02</span>
      <h3 class="card__title">Diagrama de sequência alucinou PostgreSQL inexistente</h3>
      <p class="card__body">
        <strong>1. Pedido documentado:</strong> Descrever o fluxo da US09 conforme o código real, com alternativas e transações.<br/>
        <strong>2. Saída errada da IA:</strong> O diagrama gerado assumia consulta SQL transacional no PostgreSQL.<br/>
        <strong>3. Como pegamos:</strong> Leitura crítica linha a linha do router da época, que ainda lia <span class="mono">fake_assessments_db</span> em memória.<br/>
        <strong>4. Regra reforçada:</strong> Código e documentação gerados por IA são rascunho — sempre confrontar com a implementação real.
      </p>
    `,
    file: 'docs/issues/11/sequencia.puml · d83cd02',
    diff: `<span class="diff-del">- API -> PostgreSQL: SELECT AVG(score) ... (BEGIN TRANSACTION)</span>
<span class="diff-add">+ API -> fake_assessments_db: filtra respostas em memória (sem transação)</span>
<span class="diff-add">+ API --> Cliente: média agregada sem avaliador_id (RNF03)</span>`
  }
};

function setAiErrCase(key, btn) {
  if (btn) {
    btn.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
  }
  const c = AI_ERR_CASES[key];
  document.getElementById('aiErrContainer').innerHTML = `
    <div class="card card--emerald">${c.steps}</div>
    <div class="code-box" style="display:flex; flex-direction:column;">
      <div class="code-box__head"><span>${c.file}</span><span style="color:var(--lime);">Diff Real</span></div>
      <pre style="flex:1;">${c.diff}</pre>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   9. SLIDE 16: DoD EM PRs REAIS
   -------------------------------------------------------------------------- */
const DOD_PRS = {
  '441': {
    meta: 'PR #441 · MERGED · chore/remove-intent-router → main',
    title: 'Remove serviço legado IntentRouter e Ollama',
    author: 'Autor: AntonioPauloFidel · Revisado e mesclado por: saviodev0',
    stats: '+26 / -288 linhas · 16 arquivos · Closes #438, #439, #440',
    checks: [
      'Código revisado, aprovado e integrado na main por Sávio Junior.',
      'CI 100% verde no GitHub Actions (unittest back + lint/build/vitest front).',
      'Story #438 e tasks #439/#440 atendidas e fechadas nos commits.',
      'Sem segredos; removeu dependências obsoletas de Ollama.',
      'Documentação e AGENTS.md atualizados no mesmo PR (commit fd757da).'
    ]
  },
  '424': {
    meta: 'PR #424 · MERGED em 02/12 · Login protegido (429)',
    title: 'Proteção anti-força-bruta no login + recuperação de rota',
    author: 'Autor: saviodev0 · Revisado e aprovado por: AntonioPauloFidel',
    stats: 'História #417 · Tasks #418 a #423 · 1 commit por tarefa',
    checks: [
      'Antonio revisou e aprovou em 02/12 antes do merge.',
      'Back-end e front-end verdes no CI; validado também no banco real (5× 401 → 429).',
      'Critérios Dado/quando/então da história #417 e tarefas #418–#423 atendidos.',
      'Sem segredos no repositório; HMAC usado para registro temporário (1 dia).',
      'Seção "Uso de IA" declarada e teste de regressão criado para rota de relatórios (#423).'
    ]
  },
  '338': {
    meta: 'PR #338 · MERGED · Issue #337 · Commit 0898e5e',
    title: 'Presença controlada por permissões do grupo',
    author: 'Autora: GabrielaAraujoReis · Integrado na main',
    stats: 'Back + Front + BackEnd/back.md atualizados',
    checks: [
      'Ajuste nasceu diretamente do feedback em revisão humana.',
      'Diff atualiza testes automatizados do front e do back passando no CI.',
      'Critérios da issue #337 atendidos mantendo bloqueio de autoalteração.',
      'Sem segredos nem dependências novas adicionadas.',
      'Documentação da API (BackEnd/back.md) atualizada junto com o código.'
    ]
  },
  '462': {
    meta: 'PR #462 · MERGED · Issues #460 e #461 · Commit 72e477d',
    title: 'Redesign da Visão Geral, navegação agrupada e Aparência',
    author: 'Spec/PR: GabrielaAraujoReis · Implementação: Euclidespilon-Neto',
    stats: '6 paletas · Claro/Escuro/Auto · 25/25 testes locais + 3 sessão',
    checks: [
      'Trabalho colaborativo: Gabriela especificou (#460/#461) e Euclides integrou com a marca (#459).',
      '25/25 testes de Visão Geral, Topbar e tema + 3 testes isolados de sessão aprovados.',
      'Critérios de acessibilidade (teclado/Escape), estados de falha parcial e persistência atendidos.',
      'Dados 100% fictícios; validação manual no navegador em telas estreitas.',
      'Relato explícito de uso de Antigravity e Claude no PR #462.'
    ]
  }
};

function setDodPr(id, btn) {
  if (btn) {
    btn.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
  }
  const pr = DOD_PRS[id];
  document.getElementById('dodContainer').innerHTML = `
    <div class="card card--accent">
      <span class="card__kicker">${pr.meta}</span>
      <h3 class="card__title">${pr.title}</h3>
      <p class="card__body">${pr.author}</p>
      <div class="mono" style="font-size:12px; color:var(--lime); margin-top:auto;">${pr.stats}</div>
    </div>
    <div class="card">
      <span class="card__kicker">Checklist da Definition of Done (5/5)</span>
      <div style="display:flex; flex-direction:column; gap:8px; font-size:12.5px; color:var(--ink-light-2);">
        ${pr.checks.map(c => `<div style="display:flex; gap:8px;"><span style="color:var(--lime); font-weight:800;">✓</span><span>${c}</span></div>`).join('')}
      </div>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   10. COLLEAGUE FEEDBACK SYSTEM (api/feedback.js + GitHub Issues fallback)
   -------------------------------------------------------------------------- */
const FB_REPO = 'AntonioPauloFidel/culture-os-apresentacao';
const FB_LOCAL_KEY = 'culture_os_apresentacao_fb_v2';
let fbFilter = 'all';
let fbRemoteItems = [];

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function populateFbSlides() {
  const sel = document.getElementById('fbSlideSelect');
  sel.innerHTML = slides.map((s, i) => {
    const label = `Slide ${String(i + 1).padStart(2, '0')} — ${s.dataset.title}`;
    return `<option value="${escapeHtml(label)}">${escapeHtml(label)}</option>`;
  }).join('');
}

function setFbTab(mode) {
  document.getElementById('fbTabSend').classList.toggle('is-active', mode === 'send');
  document.getElementById('fbTabList').classList.toggle('is-active', mode === 'list');
  document.getElementById('fbPanelSend').style.display = mode === 'send' ? 'flex' : 'none';
  document.getElementById('fbPanelList').style.display = mode === 'list' ? 'flex' : 'none';
  if (mode === 'list') loadFeedbackList(true);
}

function getLocalFb() {
  try { return JSON.parse(localStorage.getItem(FB_LOCAL_KEY) || '[]'); } catch { return []; }
}
function saveLocalFb(item) {
  const list = getLocalFb();
  list.unshift(item);
  try { localStorage.setItem(FB_LOCAL_KEY, JSON.stringify(list.slice(0, 30))); } catch {}
}

function showFbStatus(html, ok) {
  const el = document.getElementById('fbStatus');
  el.style.display = 'block';
  el.style.color = ok ? 'var(--lime)' : '#fda4af';
  el.innerHTML = html;
}

async function submitFeedback() {
  const author = document.getElementById('fbAuthor').value;
  const category = document.getElementById('fbCategory').value;
  const slide = document.getElementById('fbSlideSelect').value;
  const message = (document.getElementById('fbMessage').value || '').trim();
  if (message.length < 3) { showFbStatus('Escreva uma sugestão com pelo menos 3 caracteres.', false); return; }

  const btn = document.getElementById('fbSubmitBtn');
  btn.disabled = true;
  btn.textContent = 'Enviando...';

  let sentViaApi = false;
  if (location.protocol.startsWith('http')) {
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, slide, category, message })
      });
      if (res.ok) {
        const data = await res.json();
        sentViaApi = true;
        document.getElementById('fbMessage').value = '';
        showFbStatus(`<strong>Sugestão registrada!</strong> Issue <a href="${data.url}" target="_blank" rel="noopener" style="color:var(--lime);">#${data.number}</a> criada.`, true);
        await loadFeedbackList(true);
      }
    } catch {}
  }

  if (!sentViaApi) {
    const title = `[${slide}] ${category} — ${author}`;
    const body = `**Autor:** ${author}\n**Slide:** ${slide}\n**Categoria:** ${category}\n\n### Melhoria solicitada\n${message}`;
    const ghUrl = `https://github.com/${FB_REPO}/issues/new?labels=feedback&title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
    saveLocalFb({ id: 'local-' + Date.now(), title, message, createdAt: new Date().toISOString(), url: ghUrl });
    window.open(ghUrl, '_blank', 'noopener');
    document.getElementById('fbMessage').value = '';
    showFbStatus(`Abrimos a Issue preenchida no GitHub — clique em <strong>Create</strong> para salvar.`, true);
    renderFeedbackItems();
  }

  btn.disabled = false;
  btn.textContent = 'Enviar melhoria →';
}

function copySingleFeedback() {
  const msg = (document.getElementById('fbMessage').value || '').trim();
  if (!msg) { showFbStatus('Digite a sugestão antes de copiar.', false); return; }
  const txt = `[${document.getElementById('fbSlideSelect').value}] (${document.getElementById('fbCategory').value}) — ${document.getElementById('fbAuthor').value}:\n${msg}`;
  navigator.clipboard?.writeText(txt);
  showFbStatus('Texto copiado para a área de transferência!', true);
}

function setFbFilter(mode) {
  fbFilter = mode;
  document.getElementById('fbFilterAll').classList.toggle('is-on', mode === 'all');
  document.getElementById('fbFilterSlide').classList.toggle('is-on', mode === 'slide');
  renderFeedbackItems();
}

async function loadFeedbackList(force) {
  const c = document.getElementById('fbListContainer');
  if (force && c) c.innerHTML = '<div style="font-size:12px; color:var(--ink-light-muted);">Carregando sugestões do GitHub...</div>';
  try {
    const res = await fetch(`https://api.github.com/repos/${FB_REPO}/issues?labels=feedback&state=all&per_page=50`, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (res.ok) {
      const data = await res.json();
      fbRemoteItems = (Array.isArray(data) ? data : []).filter(i => !i.pull_request).map(i => ({
        id: '#' + i.number,
        title: i.title,
        body: i.body || '',
        state: i.state,
        createdAt: i.created_at,
        url: i.html_url
      }));
    }
  } catch {}
  renderFeedbackItems();
}

function renderFeedbackItems() {
  const local = getLocalFb();
  const total = fbRemoteItems.length + local.length;
  document.getElementById('fbCountBadge').textContent = String(total);
  document.getElementById('fbTabCount').textContent = String(total);

  const prefix = `Slide ${String(current + 1).padStart(2, '0')}`;
  const combined = [
    ...fbRemoteItems.map(i => ({
      badge: i.state === 'open' ? 'Aberta' : 'Resolvida',
      cls: i.state === 'open' ? 'pill--warn' : 'pill--ok',
      id: i.id, title: i.title,
      text: i.body.replace(/### Melhoria solicitada\s*/i, '').trim(),
      date: (i.createdAt || '').slice(0, 10), url: i.url
    })),
    ...local.map(l => ({
      badge: 'Local', cls: 'pill--muted', id: 'Local', title: l.title,
      text: l.message, date: (l.createdAt || '').slice(0, 10), url: l.url
    }))
  ];
  const filtered = fbFilter === 'slide' ? combined.filter(x => x.title.includes(prefix)) : combined;
  const c = document.getElementById('fbListContainer');
  if (!filtered.length) {
    c.innerHTML = `<div class="fb-item" style="text-align:center; color:var(--ink-light-muted);">Nenhuma melhoria ${fbFilter === 'slide' ? 'neste slide' : 'registrada'}.</div>`;
    return;
  }
  c.innerHTML = filtered.map(item => `
    <div class="fb-item">
      <div style="display:flex; justify-content:space-between; align-items:center; font-family:var(--font-mono); font-size:10.5px; color:var(--ink-light-muted);">
        <span>${escapeHtml(item.id)} · ${escapeHtml(item.date)}</span>
        <span class="pill ${item.cls}">${escapeHtml(item.badge)}</span>
      </div>
      <strong style="font-size:13px; color:var(--lime);">${escapeHtml(item.title)}</strong>
      <div style="font-size:12px; color:var(--ink-light-2); white-space:pre-line;">${escapeHtml(item.text.slice(0, 320))}</div>
      <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener" style="font-family:var(--font-mono); font-size:11px; color:var(--emerald); text-decoration:none;">Abrir no GitHub ↗</a>
    </div>
  `).join('');
}

function copyAllFeedbackMd(ev) {
  const lines = ['# Melhorias solicitadas — Apresentação Culture OS', ''];
  fbRemoteItems.forEach(i => lines.push(`- **${i.id}** (${i.state}): ${i.title}`));
  getLocalFb().forEach(l => lines.push(`- **[Local]**: ${l.title} — ${l.message}`));
  navigator.clipboard?.writeText(lines.join('\n'));
  if (ev && ev.target) { const old = ev.target.textContent; ev.target.textContent = 'Copiado!'; setTimeout(() => { ev.target.textContent = old; }, 1500); }
}

/* --------------------------------------------------------------------------
   11. INITIALIZE
   -------------------------------------------------------------------------- */
buildGrid();
populateFbSlides();
runAiDemo('camila');
renderNineBox();
setModTab('goals');
setErrDemo('429');
selectArch('front');
setAiErrCase('antonio');
setDodPr('441');
loadFeedbackList(false);

const hashMatch = location.hash.match(/^#slide-(\d+)$/);
goTo(hashMatch ? Math.min(TOTAL - 1, Math.max(0, parseInt(hashMatch[1], 10) - 1)) : 0);
