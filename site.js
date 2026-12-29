/* Airsoft Arena: site de pré-lançamento. Sem framework e sem etapa de build: é abrir o index.html. */

/**
 * Para onde vai a lista de espera. Enquanto estiver vazio, o formulário avisa que a lista abre em breve
 * e não guarda nada. Serve qualquer serviço que aceite POST com JSON (Formspree, Getform, um /api próprio...).
 */
const LISTA_URL = '';

// esteira das badges: as 77, embaralhadas, duas voltas seguidas para o laço não emendar
const BADGES = ['aga','ameba','arranca','assobio','austral','batedeira','betoneira','bisavo','bisonte','bolinha','cabide','caboderodo','cabrito','caixote','camelo','canivete','canodepia','capaalta','carrinhodefeira','cicatriz','cincoconto','cincogas','cincosete','cochicho','coice','corneta','costura','defesa','defesalonga','doiscanudos','dozemola','dragao','enceradeira','enxada','espia','estacato','exercito','falado','ferrao','ferrolhovo','flauta','formadepizza','gasosa','gaucha','gaviao','grilo','marmita','marreco','matraca','mestre','modular','moladura','netuno','nona','ozi','quermesse','ralaqueijo','relampago','rolomassa','ronin','saboneteira','setimo','sussurro','tampinha','tatica','tcheca','tijolao','tijolobaiano','toco','toctoc','torta','trezoitao','trovao','vapor','varapau','vibora','xerife'];
const trilho = document.getElementById('trilho');
if (trilho) {
  const l = [...BADGES].sort(() => Math.random() - 0.5);
  trilho.innerHTML = [...l, ...l].map((id) => `<img src="img/badges/${id}.webp" alt="" width="150" height="150" loading="lazy" />`).join('');
}

// patentes: cada uma um pouco maior que a anterior
document.querySelectorAll('.patentes li').forEach((li, i) => li.style.setProperty('--i', String(i)));

// topo fica escuro depois de rolar
const topo = document.querySelector('.topo');
const rolou = () => topo?.classList.toggle('rolou', scrollY > 40);
addEventListener('scroll', rolou, { passive: true });
rolou();

// aparecer ao rolar, e os números contam quando entram na tela
const conta = (el) => {
  const alvo = Number(el.dataset.conta);
  const t0 = performance.now();
  const passo = (t) => {
    const k = Math.min(1, (t - t0) / 1200);
    el.textContent = String(Math.round(alvo * (1 - (1 - k) ** 3)));
    if (k < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
};
const olho = new IntersectionObserver((l) => {
  for (const e of l) {
    if (!e.isIntersecting) continue;
    e.target.classList.add('visto');
    e.target.querySelectorAll('[data-conta]').forEach(conta);
    olho.unobserve(e.target);
  }
}, { threshold: 0.18 });
document.querySelectorAll('section:not(.heroi) .caixa, .numeros, .esteira').forEach((el) => {
  el.classList.add('revela');
  olho.observe(el);
});

// lista de espera
const form = document.getElementById('form-lista');
const resposta = document.getElementById('resposta');
const diz = (txt, ok) => {
  resposta.textContent = txt;
  resposta.className = 'resposta ' + (ok ? 'ok' : 'erro');
};
form?.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (!String(d.nome || '').trim()) return diz('Faltou o seu nome.');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(d.email || ''))) return diz('Esse e-mail parece errado.');
  if (!d.aceite) return diz('Marque que aceita receber o aviso.');
  if (!LISTA_URL) return diz('A lista abre em breve. Volte daqui a pouco!');
  const bt = form.querySelector('button');
  bt.disabled = true;
  try {
    const r = await fetch(LISTA_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ nome: d.nome, email: d.email, joga: d.joga, origem: location.href }) });
    if (!r.ok) throw new Error(String(r.status));
    form.reset();
    diz('Pronto! Você está na lista. Tomou, levanta a mão. 🤚', true);
  } catch {
    diz('Não deu para enviar agora. Tente de novo em instantes.');
  } finally {
    bt.disabled = false;
  }
});
