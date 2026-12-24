// Mude Sua Vida · web app
// Sem build: HTML + CSS + JS. Login e dados pelo Supabase (quando configurado);
// sem Supabase, roda em modo de teste com tudo salvo no aparelho.

const CFG = window.MSV_CONFIG;
const C = window.MSV_CONTENT;
const $app = document.getElementById('app');
const player = document.getElementById('player');
const DEMO = !CFG.SUPABASE_URL || !CFG.SUPABASE_ANON_KEY;

// ---------------------------------------------------------------- ícones
const I = {
  menu: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  chev: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  back: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  check: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  play: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
  playSm: '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
  pause: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>',
  sun: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',
  moon: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  phones: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>',
  pen: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/></svg>',
  leaf: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V11"/><path d="M12 14c0-5 3-8 8-8 0 5-3 8-8 8z"/><path d="M12 17c0-4-2.5-6.5-7-6.5 0 4 2.5 6.5 7 6.5z"/></svg>',
  bell: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
  wpp: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z"/></svg>',
  lock: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  mail: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
};
const logo = (s) => `<svg class="logo" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 34 34"><circle class="halo" cx="17" cy="17" r="15"/><path class="sun" d="M8 22a9 9 0 0 1 18 0z"/><path class="hz" d="M4 22h26" stroke-width="1.8" stroke-linecap="round"/></svg>`;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------------------------------------------------------------- tema pelo horário
function isNight(d = new Date()) {
  const h = d.getHours();
  return h < CFG.DIA_INICIO || h >= CFG.NOITE_INICIO;
}
function applyTheme() {
  const night = isNight();
  document.body.classList.toggle('noite', night);
  document.getElementById('theme-color').content = night ? '#24171A' : '#FBE9D6';
}
applyTheme();
setInterval(applyTheme, 60 * 1000);

// ---------------------------------------------------------------- estado
const EMPTY = () => ({ audio: {}, notes: {}, font: 'hand', lembretes: { manha: '07:00', noite: '21:00' }, viva: { feitas: {}, notas: {} } });
let user = null;      // { id, email }
let S = EMPTY();      // estado da aluna
let sb = null;        // cliente Supabase
let A = { mude: true, viva: false }; // o que a pessoa comprou
let saveTimer = null;

// localStorage pode falhar (modo anônimo de alguns navegadores): nunca deixa o app quebrar
const mem = {};
const LS = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return mem[k] ?? null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { mem[k] = v; } },
  del: (k) => { try { localStorage.removeItem(k); } catch { delete mem[k]; } },
};
const cacheKey = () => `msv_state_${user ? user.id : 'anon'}`;
const fill = (st) => { st.viva = { feitas: {}, notas: {}, ...(st.viva || {}) }; return st; };
function loadCache() {
  try { return fill({ ...EMPTY(), ...JSON.parse(LS.get(cacheKey()) || '{}') }); } catch { return EMPTY(); }
}
function persist(now = false) {
  S.updated = Date.now();
  LS.set(cacheKey(), JSON.stringify(S));
  if (DEMO || !sb || !user) return Promise.resolve();
  clearTimeout(saveTimer);
  const run = () => sb.from('progresso').upsert({ user_id: user.id, dados: S, atualizado_em: new Date().toISOString() })
    .then(({ error }) => { if (error) console.warn('Não salvou na nuvem', error); return !error; });
  if (now) return run();
  return new Promise((res) => { saveTimer = setTimeout(() => run().then(res), 900); });
}
async function loadRemote() {
  if (DEMO || !sb) return;
  const { data, error } = await sb.from('progresso').select('dados').eq('user_id', user.id).maybeSingle();
  if (error) { console.warn(error); return; }
  const local = loadCache();
  const remote = data && data.dados ? fill({ ...EMPTY(), ...data.dados }) : null;
  // fica a versão mais nova
  S = remote && (remote.updated || 0) >= (local.updated || 0) ? remote : local;
  if (!remote || (local.updated || 0) > (remote.updated || 0)) persist(true);
}

const note = (n) => (S.notes[n] ||= { a: [], acao: false, done: false });
const dayDone = (n) => !!(S.notes[n] && S.notes[n].done);
const audioDone = (n) => !!S.audio[n];
const doneCount = () => C.dias.filter((d) => dayDone(d.n)).length;
const currentDay = () => (C.dias.find((d) => !dayDone(d.n)) || C.dias[8]).n;
// conta grátis: só o áudio do Dia 1. Quem comprou os 9 dias (A.mude) abre tudo.
const locked = () => !A.mude;
const dayOpen = (n) => !locked() || n === 1;
const currentAudioDay = () => locked() ? 1 : (C.dias.find((d) => !audioDone(d.n)) || C.dias[currentDay() - 1]).n;
document.body.dataset.font = S.font;

// ---------------------------------------------------------------- auth
let pendingAuthType = null;
{
  const h = new URLSearchParams(location.hash.replace(/^#/, ''));
  if (h.get('access_token')) pendingAuthType = h.get('type'); // convite ou recuperação de senha
  const err = h.get('error_description');
  if (err) sessionStorage.setItem('msv_auth_err', err);
}

async function loadAccess() {
  if (DEMO) { A = { mude: LS.get('msv_demo_mude') !== '0', viva: LS.get('msv_demo_viva') !== '0' }; return; }
  const { data, error } = await sb.rpc('meus_acessos');
  if (!error && data) A = { mude: !!data.mude, viva: !!data.viva };
}

async function initAuth() {
  if (DEMO) {
    const u = JSON.parse(LS.get('msv_demo_user') || 'null');
    if (u) { user = u; S = loadCache(); await loadAccess(); }
    return;
  }
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  sb = createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, { auth: { persistSession: true, detectSessionInUrl: true } });
  sb.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') location.hash = '#/nova-senha'; });
  const { data } = await sb.auth.getSession();
  if (data.session) {
    user = { id: data.session.user.id, email: data.session.user.email };
    S = loadCache();
    await Promise.all([loadRemote(), loadAccess()]);
  }
  if (pendingAuthType === 'invite' || pendingAuthType === 'recovery') location.hash = '#/nova-senha';
}

async function signIn(email, senha) {
  if (DEMO) {
    user = { id: 'demo-' + email.toLowerCase(), email };
    LS.set('msv_demo_user', JSON.stringify(user));
    S = loadCache();
    await loadAccess();
    return null;
  }
  const { data, error } = await sb.auth.signInWithPassword({ email, password: senha });
  if (error) return /invalid/i.test(error.message) ? 'E-mail ou senha não conferem.' : 'Não deu pra entrar agora. Tente de novo em instantes.';
  user = { id: data.user.id, email: data.user.email };
  S = loadCache();
  await Promise.all([loadRemote(), loadAccess()]);
  return null;
}
async function signOut() {
  player.pause();
  if (DEMO) LS.del('msv_demo_user');
  else await sb.auth.signOut();
  user = null; S = EMPTY();
  location.hash = '#/entrar';
}

// ---------------------------------------------------------------- pedaços de tela
function topBar({ back } = {}) {
  return `<header class="top">
    ${back ? `<a class="icon-btn" href="${back}" aria-label="Voltar">${I.back}</a>` : ''}
    <a class="brand" href="#/" style="${back ? 'margin-right:auto' : ''}">${logo(26)}<span>Mude Sua Vida</span></a>
    <button class="icon-btn" id="open-menu" aria-label="Abrir menu" aria-expanded="false">${I.menu}</button>
  </header>`;
}
function ticker() {
  const items = C.frases.map((f) => `<span>${esc(f)}<i>✦</i></span>`).join('');
  return `<div class="ticker" aria-hidden="true"><div class="ticker-track">${items}${items}</div></div>`;
}
function bars() {
  return C.dias.map((d) => `<span class="${dayDone(d.n) ? 'on' : audioDone(d.n) ? 'half' : ''}"></span>`).join('');
}
function hello() {
  const h = new Date().getHours();
  const t = h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  return `<span class="hello">${isNight() ? I.moon : I.sun}${t}</span>`;
}
function vivaCard() {
  if (A.viva) {
    const v = vivaNext();
    return `<a class="feature" href="#/pratica/${v.next}" style="display:block;text-decoration:none;color:inherit">
    <span class="leaf">${I.leaf}</span>
    <span class="eyebrow">Viva Sua Vida · volta ${v.volta}</span>
    <h3>Prática ${v.next} · ${esc(C.viva.praticas[v.next - 1])}</h3>
    <p>${v.feitasVolta} de 21 nesta volta. Dê play e leve a prática pro seu dia.</p>
    <span class="btn warm" style="margin-top:6px;height:44px;font-size:14px">Fazer a prática de hoje</span>
  </a>`;
  }
  return `<section class="feature">
    <span class="leaf">${I.leaf}</span>
    <span class="eyebrow">Viva Sua Vida · 21 práticas</span>
    <h3>E depois dos 9 dias?</h3>
    <p>Você descobriu o padrão que guiava as suas escolhas com dinheiro e abriu um caminho novo pra ele chegar até você. Caminho novo é como trilha no mato: quanto mais você passa, mais aberta ela fica.</p>
    <p>Viva Sua Vida são 21 práticas curtas. Você escolhe uma por dia e dá play. A cada ciclo de 21 dias, você vê o quanto mudou e a sua vida próspera fica mais firme.</p>
    ${gratis() ? `<p><b style="color:var(--ink)">As ${gratis()} primeiras já estão abertas pra você.</b></p>` : ''}
    <a class="btn warm" href="#/viva" style="margin-top:6px;height:44px;font-size:14px">Conhecer as 21 práticas</a>
  </section>`;
}

// ---------------------------------------------------------------- telas
const screens = {};

screens.entrar = () => {
  const err = sessionStorage.getItem('msv_auth_err');
  sessionStorage.removeItem('msv_auth_err');
  return `<main class="login">
    <div class="login-hero">
      <span class="brand">${logo(41)}<span>Mude Sua Vida</span></span>
      <p>9 dias para fazer o dinheiro encontrar o caminho até você</p>
    </div>
    <form class="form" id="login-form" novalidate>
      ${err ? `<div class="msg err">O link expirou ou já foi usado. Peça um novo em “Esqueci minha senha”.</div>` : ''}
      <div id="login-msg"></div>
      <label for="em">E-mail</label>
      <input id="em" name="email" type="email" autocomplete="email" inputmode="email" placeholder="voce@email.com" required>
      <label for="pw">Senha</label>
      <input id="pw" name="senha" type="password" autocomplete="current-password" placeholder="••••••••" required>
      <button class="btn full" type="submit">Entrar</button>
      <a class="btn ghost full" href="#/primeiro-acesso" style="margin-top:8px">Primeiro acesso? Criar minha senha</a>
      <a class="btn warm full" href="#/experimente" style="margin-top:8px">Experimente grátis</a>
      <button class="link-btn" type="button" id="forgot">Esqueci minha senha</button>
      ${DEMO ? '<p class="demo-note">Modo de teste: qualquer e-mail e senha entram, e tudo fica salvo só neste aparelho.</p>' : ''}
    </form>
  </main>`;
};
screens.entrar.bind = () => {
  const f = document.getElementById('login-form');
  const msg = document.getElementById('login-msg');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = f.email.value.trim(); const senha = f.senha.value;
    if (!email || !senha) { msg.innerHTML = '<div class="msg err">Preencha o e-mail e a senha.</div>'; return; }
    const b = f.querySelector('[type=submit]'); b.disabled = true; b.textContent = 'Entrando…';
    const er = await signIn(email, senha);
    if (er) { msg.innerHTML = `<div class="msg err">${esc(er)}</div>`; b.disabled = false; b.textContent = 'Entrar'; return; }
    location.hash = '#/';
  });
  document.getElementById('forgot').addEventListener('click', async () => {
    const email = f.email.value.trim();
    if (!email) { msg.innerHTML = '<div class="msg">Escreva o seu e-mail no campo acima e toque de novo em “Esqueci minha senha”.</div>'; f.email.focus(); return; }
    if (DEMO) { msg.innerHTML = '<div class="msg">No modo de teste não tem e-mail. Quando o app estiver no ar, chega um link no seu e-mail.</div>'; return; }
    const btn = document.getElementById('forgot'); btn.disabled = true;
    let ok = true;
    try {
      const r = await fetch(`${CFG.SUPABASE_URL}/functions/v1/acesso/esqueci`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', apikey: CFG.SUPABASE_ANON_KEY },
        body: JSON.stringify({ email }),
      });
      ok = r.ok;
    } catch { ok = false; }
    btn.disabled = false;
    msg.innerHTML = ok
      ? '<div class="msg">Se esse e-mail tiver conta, chega em 1 minuto um e-mail de “Mude Sua Vida” com o botão “Criar senha nova”. Olhe também o spam e a aba Promoções.</div>'
      : '<div class="msg err">Não deu pra enviar agora. Confira o e-mail e tente de novo em instantes.</div>';
  });
};

const CONTA = {
  'primeiro-acesso': {
    hero: 'Primeiro acesso: use o e-mail da sua compra e crie uma senha.',
    label: 'E-mail da compra', botao: 'Criar senha e entrar', depois: '#/', ok: 'Senha criada. Bem-vinda!',
    nota: '',
  },
  experimente: {
    hero: 'Experimente grátis. Crie a sua conta e ouça agora o áudio do Dia 1.',
    label: 'Seu e-mail', botao: 'Criar conta e ouvir o Dia 1', depois: '#/audios', ok: 'Conta criada. Dê play no Dia 1.',
    nota: 'Se depois quiser os 9 dias, compre com este mesmo e-mail: assim o acesso abre sozinho.',
  },
};
function contaScreen(modo) {
  const c = CONTA[modo];
  return `<main class="login">
  <div class="login-hero">
    <span class="brand">${logo(41)}<span>Mude Sua Vida</span></span>
    <p>${esc(c.hero)}</p>
  </div>
  <form class="form" id="first-form" novalidate>
    <div id="first-msg"></div>
    <label for="fe">${esc(c.label)}</label>
    <input id="fe" type="email" autocomplete="email" inputmode="email" placeholder="voce@email.com" required>
    <label for="fp">Crie uma senha</label>
    <input id="fp" type="password" autocomplete="new-password" minlength="6" placeholder="Pelo menos 6 letras ou números" required>
    ${c.nota ? `<p class="lead" style="margin:2px 0 6px">${esc(c.nota)}</p>` : ''}
    <button class="btn full" type="submit">${esc(c.botao)}</button>
    <a class="link-btn" href="#/entrar" style="text-align:center">Já tenho conta</a>
  </form>
</main>`;
}
function contaBind(modo) {
  const c = CONTA[modo];
  const f = document.getElementById('first-form');
  const m = document.getElementById('first-msg');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('fe').value.trim();
    const senha = document.getElementById('fp').value;
    if (!email || senha.length < 6) { m.innerHTML = '<div class="msg err">Escreva o seu e-mail e uma senha com pelo menos 6 caracteres.</div>'; return; }
    const b = f.querySelector('[type=submit]'); b.disabled = true; b.textContent = 'Criando…';
    let er = null; let existe = false;
    if (!DEMO) {
      try {
        const r = await fetch(`${CFG.SUPABASE_URL}/functions/v1/acesso/primeiro`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', apikey: CFG.SUPABASE_ANON_KEY },
          body: JSON.stringify({ email, senha }),
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) { er = j.erro || 'Não deu pra criar agora. Tente de novo em instantes.'; existe = !!j.existe; }
      } catch { er = 'Sem conexão. Confira a internet e tente de novo.'; }
    }
    if (existe) {
      // já tem conta (grátis ou não): tenta entrar com a senha digitada
      const er2 = await signIn(email, senha);
      if (!er2) { toast('Você já tinha conta. Entramos com ela.'); location.hash = c.depois; return; }
      m.innerHTML = `<div class="msg err">${esc(er)}</div><a class="btn ghost full" href="#/entrar" style="margin-bottom:8px">Entrar com a minha senha</a>`;
      b.disabled = false; b.textContent = c.botao; return;
    }
    if (!er) er = await signIn(email, senha);
    if (er) { m.innerHTML = `<div class="msg err">${esc(er)}</div>`; b.disabled = false; b.textContent = c.botao; return; }
    toast(c.ok);
    location.hash = c.depois;
  });
}
screens['primeiro-acesso'] = () => contaScreen('primeiro-acesso');
screens['primeiro-acesso'].bind = () => contaBind('primeiro-acesso');
screens.experimente = () => contaScreen('experimente');
screens.experimente.bind = () => contaBind('experimente');

// ---------------------------------------------------------------- desbloquear (conta grátis)
function unlockBox() {
  return `<a class="box" href="#/desbloquear" style="display:flex;gap:12px;align-items:center;text-decoration:none;border-color:var(--accent)">
    <span style="color:var(--accent)">${I.lock}</span>
    <span style="flex:1"><b style="color:var(--ink);display:block">Desbloqueie os 9 dias</b>Os 9 áudios e o caderno da noite. R$${esc(CFG.MUDE_PRECO || '27')}, uma vez só.</span>
    ${I.chev}
  </a>`;
}
screens.desbloquear = () => `${topBar({ back: '#/' })}
  <main class="screen">
    <div class="pad" style="padding-top:8px">
      <span class="eyebrow">Mude Sua Vida</span>
      <h2 style="margin-top:4px">9 dias para fazer o dinheiro encontrar o caminho até você</h2>
    </div>
    <section class="box">
      <p>O áudio do Dia 1 é seu. Desbloqueando, você recebe:</p>
      <p>• Os 9 áudios da manhã<br>• O caderno da noite, que guarda tudo o que você escreve<br>• Lembretes de manhã e de noite${gratisViva() ? `<br>• As 3 primeiras práticas do Viva Sua Vida` : ''}</p>
      <p><b style="color:var(--ink)">R$${esc(CFG.MUDE_PRECO || '27')}, pagamento único.</b> Garantia de 7 dias.</p>
    </section>
    <div class="pad" style="padding-top:16px">
      <a class="btn full" href="${esc(CFG.MUDE_URL)}" target="_blank" rel="noopener">Desbloquear por R$${esc(CFG.MUDE_PRECO || '27')}</a>
      <div class="msg" style="margin-top:12px">Pague com o mesmo e-mail da sua conta: <b>${esc(user && user.email)}</b>. Assim os 9 dias abrem sozinhos, em até 2 minutos.</div>
      <button class="btn ghost full" id="ja-paguei" style="margin-top:12px">Já paguei</button>
      <div id="pg-msg" aria-live="polite"></div>
    </div>
  </main>`;
screens.desbloquear.bind = () => {
  document.getElementById('ja-paguei').addEventListener('click', async (e) => {
    const b = e.currentTarget; b.disabled = true; b.textContent = 'Conferindo…';
    await loadAccess();
    if (A.mude) { toast('Pronto, os 9 dias estão abertos.'); location.hash = '#/'; return; }
    b.disabled = false; b.textContent = 'Já paguei';
    document.getElementById('pg-msg').innerHTML = '<div class="msg err" style="margin-top:12px">Ainda não chegou. Espere 1 ou 2 minutos e toque de novo. Se pagou com outro e-mail, toque em Sair no menu e crie a senha em “Primeiro acesso” com o e-mail da compra.</div>';
  });
};

screens['nova-senha'] = () => `<main class="login">
  <div class="login-hero">
    <span class="brand">${logo(41)}<span>Mude Sua Vida</span></span>
    <p>Crie a sua senha nova. É com ela e com o seu e-mail que você entra daqui pra frente.</p>
  </div>
  <form class="form" id="pw-form">
    <div id="pw-msg"></div>
    <label for="np">Nova senha</label>
    <input id="np" type="password" autocomplete="new-password" minlength="6" placeholder="Pelo menos 6 letras ou números" required>
    <button class="btn full" type="submit">Salvar e entrar</button>
  </form>
</main>`;
screens['nova-senha'].bind = () => {
  const f = document.getElementById('pw-form');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const v = document.getElementById('np').value;
    const m = document.getElementById('pw-msg');
    if (v.length < 6) { m.innerHTML = '<div class="msg err">A senha precisa ter pelo menos 6 caracteres.</div>'; return; }
    if (!DEMO) {
      const { error } = await sb.auth.updateUser({ password: v });
      if (error) { m.innerHTML = '<div class="msg err">O link expirou. Volte e toque em “Esqueci minha senha”.</div>'; return; }
      const { data } = await sb.auth.getUser();
      user = { id: data.user.id, email: data.user.email };
      S = loadCache(); await loadRemote();
    }
    toast('Senha criada. Bem-vinda!');
    location.hash = '#/';
  });
};

screens.inicio = () => {
  const n = currentDay();
  const an = currentAudioDay();
  const night = isNight();
  const all = doneCount() === 9;
  return `${topBar()}${ticker()}
  <main class="screen">
    <div class="pad">${hello()}<h1 style="margin-top:4px">${all ? 'Você fez os 9 dias.' : 'O que você quer fazer agora?'}</h1></div>
    <div class="choices">
      <a class="choice ${night && !locked() ? '' : 'hot'}" href="#/audios">${I.phones}<small>Manhã</small><strong>Áudios</strong><em>Dia ${an} · ${locked() ? 'grátis' : 'ouvir'}</em></a>
      <a class="choice ${night && !locked() ? 'hot' : ''}" href="${locked() ? '#/desbloquear' : `#/caderno/${n}`}">${I.pen}<small>Noite</small><strong>Caderno</strong><em>${locked() ? 'bloqueado' : `Dia ${n} · escrever`}</em></a>
    </div>
    ${locked() ? unlockBox() : ''}
    <div class="journey">
      <div class="journey-top"><span>Sua jornada</span><span>${doneCount()} de 9 feitos</span></div>
      <div class="bars" role="img" aria-label="${doneCount()} de 9 dias feitos">${bars()}</div>
    </div>
    <section class="box">
      <div class="eyebrow">Como funciona</div>
      <p>O áudio foi feito pra ouvir de manhã. O caderno, pra escrever à noite. No meio, o dia trabalha por você: as ideias amadurecem e você revê o que acredita e o que quer mudar. É assim que você constrói a sua identidade rica.</p>
      <p>Se na sua rotina tudo só cabe no mesmo horário, faça junto. Do jeito que der. Só faça. E se um dia não rolar, tudo bem: amanhã você continua de onde parou.</p>
    </section>
    <a class="box" href="#/lembretes" style="display:flex;gap:12px;align-items:center;text-decoration:none">
      <span style="color:var(--accent)">${I.bell}</span>
      <span style="flex:1"><b style="color:var(--ink);display:block">Lembretes de manhã e de noite</b>Escolha os horários e receba um aviso no celular.</span>
      ${I.chev}
    </a>
    ${vivaCard()}
  </main>`;
};

screens.audios = () => {
  const now = playingDay() || currentAudioDay();
  const items = C.dias.map((d) => {
    const done = audioDone(d.n);
    const isNow = d.n === now;
    if (!dayOpen(d.n)) return `<a class="item" href="#/desbloquear"><span class="dot">${I.lock}</span><span class="txt"><small>Dia ${d.n} · bloqueado</small><b>${esc(d.titulo)}</b></span><span class="chev">${I.chev}</span></a>`;
    const dot = done ? `<span class="dot done">${I.check}</span>` : isNow ? `<span class="dot play">${I.playSm}</span>` : '<span class="dot"></span>';
    const label = `Dia ${d.n}${done ? ' · ouvido' : isNow ? ' · agora' : locked() ? ' · grátis' : ''}`;
    return `<button class="item ${isNow ? 'now' : ''}" data-day="${d.n}">${dot}<span class="txt"><small>${label}</small><b>${esc(d.titulo)}</b></span><span class="chev">${I.chev}</span></button>`;
  }).join('');
  return `${topBar()}
  <main class="screen">
    <div class="pad"><h2>Áudios da manhã</h2><p class="lead">Os que você já ouviu ficam marcados. Pode ouvir de novo quando quiser.</p></div>
    <div class="list">${items}</div>
    ${locked() ? unlockBox() : ''}
    <div class="player" id="pl">
      <button class="play" id="pl-btn" aria-label="Tocar">${player.paused ? I.play : I.pause}</button>
      <div class="meta">
        <b id="pl-title"></b>
        <input type="range" id="pl-seek" min="0" max="1000" value="0" aria-label="Posição do áudio">
        <span class="note" id="pl-note" hidden></span>
      </div>
      <span class="time" id="pl-time">0:00</span>
    </div>
  </main>`;
};
screens.audios.bind = () => {
  const start = (dayOpen(playingDay()) && playingDay()) || currentAudioDay();
  if (playingDay() !== start) { player.pause(); loadAudio(start); }
  updatePlayerUI();
  document.querySelectorAll('button.item').forEach((b) => b.addEventListener('click', () => {
    const n = +b.dataset.day;
    if (playingDay() !== n) loadAudio(n);
    player.play().catch(() => {});
    render();
  }));
  document.getElementById('pl-btn').addEventListener('click', () => {
    if (player.paused) player.play().catch(() => {}); else player.pause();
  });
  const seek = document.getElementById('pl-seek');
  seek.addEventListener('input', () => { if (player.duration) player.currentTime = (seek.value / 1000) * player.duration; });
};

const playingDay = () => (player.dataset.kind === 'dia' ? +player.dataset.day : 0);
function audioSrc(n, kind = 'dia') {
  const path = kind === 'pratica' ? (CFG.VIVA_AUDIO_PATH || 'audios/viva/pratica-{nn}.mp3') : CFG.AUDIO_PATH;
  return path.replace('{nn}', String(n).padStart(2, '0')).replace('{n}', n);
}
const audioTitle = () => {
  const n = +player.dataset.day || 1;
  return player.dataset.kind === 'pratica' ? `Prática ${n} · ${C.viva.praticas[n - 1]}` : `Dia ${n} · ${C.dias[n - 1].titulo}`;
};
function loadAudio(n, kind = 'dia') {
  player.dataset.day = n;
  player.dataset.kind = kind;
  player.dataset.missing = '';
  player.src = audioSrc(n, kind);
  fetch(player.src, { method: 'HEAD' }).then((r) => {
    if (!r.ok && +player.dataset.day === n) { player.dataset.missing = '1'; updatePlayerUI(); }
  }).catch(() => {});
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: audioTitle(), artist: kind === 'pratica' ? 'Viva Sua Vida' : 'Mude Sua Vida', artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] });
  }
}
const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');
function updatePlayerUI() {
  const t = document.getElementById('pl-title'); if (!t) return;
  t.textContent = audioTitle();
  const missing = player.dataset.missing === '1';
  const note = document.getElementById('pl-note');
  const seek = document.getElementById('pl-seek');
  note.hidden = !missing; seek.hidden = missing;
  if (missing) note.textContent = 'Este áudio está sendo gravado e chega em breve.';
  document.getElementById('pl-btn').innerHTML = player.paused ? I.play : I.pause;
  document.getElementById('pl-btn').setAttribute('aria-label', player.paused ? 'Tocar' : 'Pausar');
  document.getElementById('pl-time').textContent = player.duration ? `${fmt(player.currentTime)} / ${fmt(player.duration)}` : fmt(player.currentTime);
  if (player.duration) seek.value = Math.round((player.currentTime / player.duration) * 1000);
}
['play', 'pause', 'timeupdate', 'loadedmetadata', 'error'].forEach((ev) => player.addEventListener(ev, () => {
  if (ev === 'error') player.dataset.missing = '1';
  if (ev === 'timeupdate' && player.duration && player.currentTime / player.duration > 0.9) markAudio();
  updatePlayerUI();
}));
player.addEventListener('ended', () => {
  if (player.dataset.kind === 'dia') { markAudio(); toast('Áudio ouvido. Hoje à noite, o caderno te espera.'); }
});
function markAudio() {
  const n = playingDay();
  if (!n || S.audio[n]) return;
  S.audio[n] = Date.now(); persist();
  if (route().name === 'audios') {
    const b = document.querySelector(`.item[data-day="${n}"] .dot`);
    if (b) { b.className = 'dot done'; b.innerHTML = I.check; }
  }
}

screens.caderno = (arg) => {
  if (locked()) return screens.desbloquear();
  const n = Math.min(9, Math.max(1, +arg || currentDay()));
  const d = C.dias[n - 1];
  const nt = note(n);
  const days = C.dias.map((x) => `<button class="day ${x.n === n ? 'sel' : dayDone(x.n) ? 'done' : ''}" data-go="${x.n}" aria-label="Dia ${x.n}${dayDone(x.n) ? ', feito' : ''}" ${x.n === n ? 'aria-current="true"' : ''}>${dayDone(x.n) && x.n !== n ? I.check : x.n}</button>`).join('');
  const fonts = [['hand', 'Manuscrita'], ['serif', 'Serifada'], ['sans', 'Sem serifa']]
    .map(([k, l]) => `<button class="chip" data-font="${k}" aria-pressed="${S.font === k}">${l}</button>`).join('');
  const qs = d.perguntas.map(([t, p, tip], i) => {
    let reread = '';
    if (d.releituras && i < 2) {
      const refs = d.releituras.filter((r) => (i === 0 ? r[0] === 2 : r[0] === 1));
      const txt = refs.map(([dn, qi]) => (S.notes[dn] && S.notes[dn].a[qi]) || '').filter(Boolean).join('\n\n');
      if (txt) reread = `<details class="reread"><summary>${i === 0 ? 'Reler a carta do Dia 2 (depois de escrever)' : 'Reler o que você escreveu no Dia 1'}</summary><blockquote>${esc(txt)}</blockquote></details>`;
    }
    return `<section class="q">
      <div class="num">${i + 1} · ${esc(t)}</div>
      <h3>${esc(p)}</h3>
      ${tip ? `<p class="tip">${esc(tip)}</p>` : ''}
      ${reread}
      <label class="sr" for="q${i}">Sua resposta</label>
      <textarea class="paper" id="q${i}" data-q="${i}" rows="5" placeholder="Escreva aqui…">${esc(nt.a[i] || '')}</textarea>
    </section>`;
  }).join('');
  const depois = n === 9 && nt.done ? `<section class="box" style="margin-top:20px">
      <div class="eyebrow">Depois do Dia 9</div>
      <p>${esc(C.depois.texto)}</p><p>${esc(C.depois.intro)}</p>
      ${C.depois.perguntas.map((p, i) => `<p>${i + 1}. ${esc(p)}</p>`).join('')}
    </section>${vivaCard()}` : '';
  return `${topBar()}
  <main class="screen">
    <div class="pad"><h2>Caderno da noite</h2></div>
    <div class="days" role="group" aria-label="Escolher o dia">${days}</div>
    <div class="fonts" role="group" aria-label="Letra"><span>Letra</span>${fonts}</div>
    <div class="pad" style="padding-top:18px">
      <div class="eyebrow">Dia ${n} · ${esc(d.titulo)}</div>
      <p style="margin:4px 0 0;font-family:var(--serif);font-style:italic;font-size:19px;line-height:1.3">${esc(d.sub)}</p>
    </div>
    ${qs}
    <label class="check"><input type="checkbox" id="acao" ${nt.acao ? 'checked' : ''}><span><b>Ação do dia</b>${esc(d.acao)}</span></label>
    <section class="phrases"><div class="eyebrow">As frases de hoje · leia antes de dormir</div>${d.frasesHoje.map((f) => `<p>${esc(f)}</p>`).join('')}</section>
    ${d.nota ? `<p class="lead pad" style="margin-top:12px">${esc(d.nota)}</p>` : ''}
    <div class="actions row">
      <button class="btn" id="guardar">${nt.done ? 'Guardado ✓ · guardar de novo' : 'Guardar'}</button>
      <a class="btn ghost" href="#/">Hoje não</a>
    </div>
    <div class="saved" id="saved" aria-live="polite"></div>
    ${depois}
  </main>`;
};
screens.caderno.bind = (arg) => {
  if (locked()) return screens.desbloquear.bind();
  const n = Math.min(9, Math.max(1, +arg || currentDay()));
  const nt = note(n);
  const saved = document.getElementById('saved');
  const grow = (t) => { t.style.height = 'auto'; t.style.height = Math.max(140, t.scrollHeight + 6) + 'px'; };
  document.querySelectorAll('textarea.paper').forEach((t) => {
    grow(t);
    t.addEventListener('input', () => {
      grow(t);
      nt.a[+t.dataset.q] = t.value;
      saved.textContent = 'Salvando…';
      persist().then(() => { saved.textContent = 'Salvo'; });
    });
  });
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { location.hash = `#/caderno/${b.dataset.go}`; }));
  document.querySelectorAll('.chip[data-font]').forEach((b) => b.addEventListener('click', () => {
    S.font = b.dataset.font; document.body.dataset.font = S.font; persist();
    document.querySelectorAll('.chip[data-font]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('textarea.paper').forEach(grow);
  }));
  document.getElementById('acao').addEventListener('change', (e) => { nt.acao = e.target.checked; persist(); });
  document.getElementById('guardar').addEventListener('click', async () => {
    const first = !nt.done;
    nt.done = true; nt.at = Date.now();
    await persist(true);
    if (n === 9) { render(); toast('Você fez os 9 dias.'); window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); return; }
    toast(first ? `Dia ${n} guardado. Bom descanso.` : 'Guardado de novo.');
    location.hash = '#/';
  });
};

// ---------------------------------------------------------------- Viva Sua Vida
// Cada prática guarda quantas vezes foi feita. A volta é o menor número de vezes + 1:
// quando as 21 foram feitas uma vez, começa a volta 2, e assim por diante.
// quem comprou os 9 dias ouve as primeiras práticas sem assinar (CFG.VIVA_GRATIS)
const gratis = () => (A.mude ? (CFG.VIVA_GRATIS ?? 3) : 0);
const gratisViva = () => CFG.VIVA_GRATIS ?? 3;
const canPractice = (n) => A.viva || n <= gratis();
function practiceList(v, open) {
  return C.viva.semanas.map(([t, sub], w) => {
    const items = C.viva.praticas.slice(w * 7, w * 7 + 7).map((title, j) => {
      const n = w * 7 + j + 1;
      const ok = open(n);
      const done = v && v.cnt(n) > v.volta - 1;
      const isNow = v && n === v.next;
      const dot = done ? `<span class="dot done">${I.check}</span>` : ok ? `<span class="dot play">${I.playSm}</span>` : '<span class="dot"></span>';
      const label = `Prática ${n}${done ? ' · feita' : isNow ? ' · hoje' : ok && !A.viva ? ' · aberta pra você' : ''}`;
      const inner = `${dot}<span class="txt"><small>${label}</small><b>${esc(title)}</b></span>`;
      return ok ? `<a class="item ${isNow ? 'now' : ''}" href="#/pratica/${n}">${inner}<span class="chev">${I.chev}</span></a>` : `<div class="item" style="opacity:.75">${inner}</div>`;
    }).join('');
    return `<div class="pad" style="padding-top:18px"><div class="eyebrow">${esc(t)}</div><p class="lead" style="margin:2px 0 0">${esc(sub)}</p></div><div class="list">${items}</div>`;
  }).join('');
}
function vivaNext() {
  const f = S.viva.feitas;
  const cnt = (n) => (f[n] && f[n].n) || 0;
  const min = Math.min(...C.viva.praticas.map((_, i) => cnt(i + 1)));
  const next = C.viva.praticas.findIndex((_, i) => cnt(i + 1) === min) + 1;
  const feitasVolta = C.viva.praticas.filter((_, i) => cnt(i + 1) > min).length;
  return { volta: min + 1, next, feitasVolta, cnt };
}

screens.viva = () => (A.viva ? screens.vivaArea() : screens.vivaInfo());
screens.vivaArea = () => {
  const v = vivaNext();
  return `${topBar({ back: '#/' })}
  <main class="screen">
    <div class="pad" style="padding-top:8px">
      <span class="eyebrow">Viva Sua Vida · volta ${v.volta}</span>
      <h2 style="margin-top:4px">Suas 21 práticas</h2>
      <p class="lead" style="font-size:14px;margin-top:6px">Escolha uma e dê play. ${v.feitasVolta} de 21 feitas nesta volta. Quando fizer as 21, começa a próxima volta: a prática é a mesma, mas você não é.</p>
    </div>
    ${practiceList(v, () => true)}
  </main>`;
};

screens.pratica = (arg) => {
  const n = Math.min(21, Math.max(1, +arg || vivaNext().next));
  if (!canPractice(n)) return screens.vivaInfo();
  const t = (C.viva.textos || [])[n - 1] || {};
  const v = vivaNext();
  const vezes = v.cnt(n);
  const nota = S.viva.notas[n] || '';
  return `${topBar({ back: '#/viva' })}
  <main class="screen">
    <div class="pad" style="padding-top:8px">
      <span class="eyebrow">Prática ${n} de 21${vezes ? ` · feita ${vezes === 1 ? '1 vez' : `${vezes} vezes`}` : ''}</span>
      <h2 style="margin-top:4px">${esc(C.viva.praticas[n - 1])}</h2>
      ${t.sub ? `<p class="lead" style="font-size:14px;margin-top:6px">${esc(t.sub)}</p>` : ''}
    </div>
    <div class="player" id="pl" style="position:static;margin:14px 20px 0">
      <button class="play" id="pl-btn" aria-label="Tocar">${player.paused ? I.play : I.pause}</button>
      <div class="meta">
        <b id="pl-title"></b>
        <input type="range" id="pl-seek" min="0" max="1000" value="0" aria-label="Posição do áudio">
        <span class="note" id="pl-note" hidden></span>
      </div>
      <span class="time" id="pl-time">0:00</span>
    </div>
    ${t.leve ? `<section class="box"><div class="eyebrow">Leve pro seu dia</div><p>${esc(t.leve)}</p></section>` : ''}
    ${vezes && t.volta ? `<section class="box"><div class="eyebrow">Pra quem já fez esta prática</div><p>${esc(t.volta)}</p></section>` : ''}
    <section class="q">
      <div class="num">Se quiser escrever</div>
      <h3>${esc(t.pergunta || 'O que essa prática mostrou pra você hoje?')}</h3>
      <label class="sr" for="vnota">Sua resposta</label>
      <textarea class="paper" id="vnota" rows="4" placeholder="Escreva aqui…">${esc(nota)}</textarea>
    </section>
    <div class="actions row">
      <button class="btn" id="fiz">Fiz a prática</button>
      <a class="btn ghost" href="#/viva">Ver todas</a>
    </div>
    ${!A.viva ? `<div class="pad" style="margin-top:14px"><p class="lead">As práticas 1 a ${gratis()} são um presente do Mude Sua Vida. As 21 ficam abertas pra quem assina o Viva Sua Vida.</p>` : '<div>'}
    </div>
    <div class="saved" id="saved" aria-live="polite"></div>
  </main>`;
};
screens.pratica.bind = (arg) => {
  const n = Math.min(21, Math.max(1, +arg || vivaNext().next));
  if (!canPractice(n)) return;
  if (player.dataset.kind !== 'pratica' || +player.dataset.day !== n) { player.pause(); loadAudio(n, 'pratica'); }
  updatePlayerUI();
  document.getElementById('pl-btn').addEventListener('click', () => { if (player.paused) player.play().catch(() => {}); else player.pause(); });
  const seek = document.getElementById('pl-seek');
  seek.addEventListener('input', () => { if (player.duration) player.currentTime = (seek.value / 1000) * player.duration; });
  const ta = document.getElementById('vnota'); const saved = document.getElementById('saved');
  const grow = () => { ta.style.height = 'auto'; ta.style.height = Math.max(120, ta.scrollHeight + 6) + 'px'; };
  grow();
  ta.addEventListener('input', () => { grow(); S.viva.notas[n] = ta.value; saved.textContent = 'Salvando…'; persist().then(() => { saved.textContent = 'Salvo'; }); });
  document.getElementById('fiz').addEventListener('click', async () => {
    const f = S.viva.feitas[n] || { n: 0 };
    S.viva.feitas[n] = { n: f.n + 1, at: Date.now() };
    await persist(true);
    const v = vivaNext();
    toast(v.feitasVolta === 0 ? `Volta completa. Começa a volta ${v.volta}.` : 'Feita. Leve com você hoje.');
    location.hash = '#/viva';
  });
};

screens.vivaInfo = () => `${topBar(!user ? { back: '#/entrar' } : { back: '#/' })}
  <main class="screen">
    <div class="pad" style="padding-top:8px">
      <span class="eyebrow">Viva Sua Vida</span>
      <h2 style="margin-top:4px">21 práticas pra viver a sua vida próspera</h2>
      <p class="lead" style="font-size:14px;margin-top:10px">Ninguém nasce sabendo. Todo mundo treina.</p>
    </div>
    <section class="box">
      <p>O Mude Sua Vida abriu um espaço na sua agenda. O Viva Sua Vida é pra esse espaço continuar seu. São 21 práticas. Você faz uma por dia, dá play e segue. Quando chega na 21, volta pra primeira. A prática é a mesma, mas você não é.</p>
      <p>A prosperidade não fica só no dinheiro. Ela vai pro jeito como você se trata, pras pessoas, pro tempo, pro corpo. Vira o jeito de viver.</p>
      <p><b style="color:var(--ink)">De manhã:</b> dê play. <b style="color:var(--ink)">Durante o dia:</b> leve a prática com você. <b style="color:var(--ink)">À noite, se quiser:</b> escreva.</p>
    </section>
    <div class="pad" style="padding-top:20px"><h3>As 21 práticas</h3>
    ${user && gratis() ? `<p class="lead" style="margin-top:4px">As práticas 1 a ${gratis()} já estão abertas pra você. Dê play e sinta como é.</p>` : ''}</div>
    ${practiceList(null, (n) => !!user && canPractice(n))}
    <div class="pad" style="padding-top:20px">
      ${CFG.VIVA_URL
        ? `<a class="btn full" href="${esc(CFG.VIVA_URL)}" target="_blank" rel="noopener">Assinar por R$9,90 por mês</a><p class="lead" style="text-align:center;margin-top:8px">Cancele quando quiser. Garantia de 7 dias.</p>`
        : '<button class="btn full" disabled>Em breve</button><p class="lead" style="text-align:center;margin-top:8px">Assim que abrir, você fica sabendo por aqui e por e-mail.</p>'}
    </div>
  </main>`;

screens.contato = () => {
  const w = CFG.WHATSAPP ? `<a href="https://wa.me/${esc(CFG.WHATSAPP)}?text=${encodeURIComponent('Oi! Tenho uma dúvida sobre o Mude Sua Vida.')}" target="_blank" rel="noopener">${I.wpp}WhatsApp</a>` : '';
  const m = CFG.EMAIL ? `<a href="mailto:${esc(CFG.EMAIL)}">${I.mail}${esc(CFG.EMAIL)}</a>` : '';
  return `${topBar({ back: '#/' })}
  <main class="screen">
    <div class="pad" style="padding-top:8px"><h2>Fale com a gente</h2>
    <p class="lead" style="font-size:14px">Dúvida ou problema com o acesso? A gente responde.</p></div>
    <div class="pad contact" style="margin-top:12px">${w}${m || (w ? '' : '<p class="lead">Os canais de contato aparecem aqui em breve.</p>')}</div>
    <p class="lead pad" style="margin-top:16px">Você entrou como ${esc(user && user.email)}.</p>
  </main>`;
};

screens.lembretes = () => `${topBar({ back: '#/' })}
  <main class="screen">
    <div class="pad" style="padding-top:8px"><h2>Lembretes</h2>
    <p class="lead" style="font-size:14px">Escolha a hora do áudio e a hora do caderno. A gente cria os 9 lembretes no calendário do seu celular, com aviso na hora certa.</p></div>
    <div class="pad" style="margin-top:12px">
      <label class="field"><span>${I.sun} Áudio da manhã</span><input type="time" id="t-manha" value="${esc(S.lembretes.manha)}"></label>
      <label class="field"><span>${I.moon} Caderno da noite</span><input type="time" id="t-noite" value="${esc(S.lembretes.noite)}"></label>
    </div>
    <div class="pad" style="margin-top:20px"><button class="btn full" id="ics">Adicionar ao meu calendário</button>
    <p class="lead" style="margin-top:10px">No iPhone, toque em “Adicionar todos”. No Android, abra o arquivo com o Google Agenda. Os avisos começam amanhã e vão até o fim dos 9 dias.</p></div>
  </main>`;
screens.lembretes.bind = () => {
  const m = document.getElementById('t-manha'); const n = document.getElementById('t-noite');
  const upd = () => { S.lembretes = { manha: m.value || '07:00', noite: n.value || '21:00' }; persist(); };
  m.addEventListener('change', upd); n.addEventListener('change', upd);
  document.getElementById('ics').addEventListener('click', () => { upd(); downloadICS(); });
};

function downloadICS() {
  const origin = location.origin + location.pathname;
  const pad = (x) => String(x).padStart(2, '0');
  const start = new Date(); start.setDate(start.getDate() + 1);
  const date = `${start.getFullYear()}${pad(start.getMonth() + 1)}${pad(start.getDate())}`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ev = (id, hm, title, desc, mins) => {
    const [h, mi] = hm.split(':');
    const end = new Date(2000, 0, 1, +h, +mi + mins);
    return ['BEGIN:VEVENT', `UID:msv-${id}-${date}@mudesuavida`, `DTSTAMP:${stamp}`,
      `DTSTART:${date}T${pad(h)}${pad(mi)}00`, `DTEND:${date}T${pad(end.getHours())}${pad(end.getMinutes())}00`,
      'RRULE:FREQ=DAILY;COUNT=9', `SUMMARY:${title}`, `DESCRIPTION:${desc}\\n${origin}`, `URL:${origin}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'].join('\r\n');
  };
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mude Sua Vida//PT-BR', 'CALSCALE:GREGORIAN',
    ev('manha', S.lembretes.manha, 'Mude Sua Vida · áudio da manhã', 'Dê play no áudio de hoje. 5 minutos.', 10),
    ev('noite', S.lembretes.noite, 'Mude Sua Vida · caderno da noite', 'Abra o caderno e escreva. 10 minutos.', 15),
    'END:VCALENDAR'].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'mude-sua-vida-lembretes.ics';
  document.body.appendChild(a); a.click(); a.remove();
  toast('Abra o arquivo pra colocar no seu calendário.');
}

// ---------------------------------------------------------------- menu
function openMenu() {
  const r = route().name;
  const link = (href, label, name) => `<a href="${href}" class="${r === name ? 'cur' : ''}">${label}${I.chev}</a>`;
  const el = document.createElement('div');
  el.className = 'menu'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Menu');
  el.innerHTML = `<header class="top"><span class="brand">${logo(26)}<span>Mude Sua Vida</span></span>
    <button class="icon-btn" id="close-menu" aria-label="Fechar menu">${I.close}</button></header>
    <nav aria-label="Menu">
      ${link('#/', 'Início', 'inicio')}
      ${link('#/audios', 'Áudios da manhã', 'audios')}
      ${locked() ? link('#/desbloquear', 'Desbloquear os 9 dias', 'desbloquear') : link(`#/caderno/${currentDay()}`, 'Caderno da noite', 'caderno')}
      ${link('#/viva', A.viva ? 'Viva Sua Vida · suas práticas' : 'Viva Sua Vida · 21 práticas', 'viva')}
      ${link('#/lembretes', 'Lembretes', 'lembretes')}
      ${link('#/contato', 'Fale com a gente', 'contato')}
    </nav>
    <div class="menu-foot"><span>Dúvida ou problema com o acesso? Fale com a gente pelo WhatsApp ou e-mail.</span><button id="sair">Sair</button></div>`;
  document.body.appendChild(el);
  const close = () => { el.remove(); document.removeEventListener('keydown', onKey); document.getElementById('open-menu')?.focus(); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  el.querySelector('#close-menu').addEventListener('click', close);
  el.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => { el.remove(); document.removeEventListener('keydown', onKey); }));
  el.querySelector('#sair').addEventListener('click', () => { close(); signOut(); });
  el.querySelector('#close-menu').focus();
}

let toastTimer;
function toast(t) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = t;
  document.body.appendChild(el); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.remove(), 3200);
}

// ---------------------------------------------------------------- roteador
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  if (h.includes('access_token') || h.includes('error_description')) return { name: 'inicio' };
  const [name, arg] = h.split('/');
  return { name: name || 'inicio', arg };
}
function render() {
  let { name, arg } = route();
  const publicScreens = ['entrar', 'nova-senha', 'primeiro-acesso', 'experimente', 'viva'];
  if (!user && !publicScreens.includes(name)) name = 'entrar';
  if (user && (name === 'entrar' || name === 'primeiro-acesso')) name = 'inicio';
  if (user && name === 'experimente') name = 'audios';
  if (!screens[name] || name === 'vivaArea' || name === 'vivaInfo') name = 'inicio';
  if (name === 'desbloquear' && !locked()) name = 'inicio';
  document.body.dataset.font = S.font;
  const y = render.last === name + arg ? window.scrollY : 0;
  $app.innerHTML = screens[name](arg);
  screens[name].bind?.(arg);
  document.getElementById('open-menu')?.addEventListener('click', openMenu);
  window.scrollTo(0, y);
  render.last = name + arg;
}
window.addEventListener('hashchange', render);

// voltou pro app (ex.: depois de pagar): confere de novo o que ela comprou
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState !== 'visible' || !user) return;
  const antes = JSON.stringify(A);
  await loadAccess();
  if (JSON.stringify(A) !== antes) { if (A.mude && route().name === 'desbloquear') location.hash = '#/'; else render(); }
});

// quando virar a hora (dia ↔ noite), a tela inicial se atualiza
let lastNight = isNight();
setInterval(() => { if (isNight() !== lastNight) { lastNight = isNight(); if (route().name === 'inicio') render(); } }, 60 * 1000);

initAuth().then(render).catch((e) => { console.error(e); render(); });

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
