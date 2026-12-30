/* Airsoft Arena: site de apresentação. Sem framework. As badges, as patentes e a letra vêm do jogo: scripts/site.ts junta tudo em dist-site. */

// esteira das badges: todas, embaralhadas, duas voltas seguidas para o laço não emendar
// scripts/site.ts põe aqui a lista das que existem
const BADGES = 'aga,ameba,arranca,assobio,austral,batedeira,betoneira,bisavo,bisonte,bolinha,cabide,caboderodo,cabrito,caixote,camelo,canivete,canodepia,capaalta,carrinhodefeira,cicatriz,cincoconto,cincogas,cincosete,cochicho,coice,colibri,corneta,costura,defesa,defesalonga,doiscanudos,dozemola,dragao,enceradeira,enxada,espia,estacato,estilingue,exercito,falado,ferrao,ferrolhovo,flauta,formadepizza,gasosa,gaucha,gaviao,grilo,marmita,marreco,matraca,mestre,modular,moladura,netuno,nona,ozi,picole,quermesse,ralaqueijo,relampago,rolomassa,ronin,sabonete,saboneteira,setimo,sussurro,tampinha,tatica,tcheca,tesourinha,tijolao,tijolobaiano,toco,toctoc,torta,trezoitao,trovao,vapor,vaptvupt,varapau,vibora,xerife'.split(',');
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
