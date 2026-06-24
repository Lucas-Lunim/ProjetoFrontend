// Menu hamburguer
const botaoMenu = document.getElementById('botaoMenu');
const menuLista = document.querySelector('nav ul');

if (botaoMenu && menuLista) {
    botaoMenu.addEventListener('click', () => {
        menuLista.classList.toggle('menu-aberto');
    });
}

// Botão voltar ao topo
const botaoTopo = document.getElementById('botaoTopo');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        botaoTopo.classList.add('visivel');
    } else {
        botaoTopo.classList.remove('visivel');
    }
});

botaoTopo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Ano atual no rodapé
const spanAno = document.querySelector('.ano-atual');
if (spanAno) {
    spanAno.textContent = new Date().getFullYear();
}
