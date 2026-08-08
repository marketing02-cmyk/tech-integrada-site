// Tech Integrada — configuração e comportamento
const CONFIG = {
  whatsapp: '5511999999999',            // número com DDI+DDD, só dígitos
  mensagem: 'Olá! Quero saber como a Tech Integrada pode lotar a agenda da minha clínica.',
  acento: '#FFD000',                    // cor de destaque
  mostrarFaixa: true                    // faixa animada abaixo do hero
};

document.documentElement.style.setProperty('--ac', CONFIG.acento);

const waLink = 'https://wa.me/' + CONFIG.whatsapp.replace(/\D/g, '') +
  '?text=' + encodeURIComponent(CONFIG.mensagem);
document.querySelectorAll('a[data-wa]').forEach(a => {
  a.href = waLink;
  a.target = '_blank';
  a.rel = 'noopener';
});

if (!CONFIG.mostrarFaixa) {
  const faixa = document.getElementById('faixa');
  if (faixa) faixa.remove();
}
