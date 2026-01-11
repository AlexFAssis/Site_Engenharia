const linkDicas = document.getElementById('link-dicas');
const areaPrincipal = document.getElementById('area-principal');
const conteudoHome = document.getElementById('conteudo-home');
const filtros = document.querySelectorAll('.filter-btn');
const itensProjetos = document.querySelectorAll('.projeto-item');

// Função genérica para carregar as páginas
function carregarPagina(arquivo) {
    fetch(arquivo)
        .then(response => response.text())
        .then(data => {
            // 1. Esconde a Home
            conteudoHome.style.display = 'none'; 
            
            // 2. Injeta o conteúdo
            areaPrincipal.innerHTML = data;      
            areaPrincipal.style.display = 'block';                      

            // 3. ADICIONA A ANIMAÇÃO (A dica que você perguntou)
            areaPrincipal.classList.remove('animate-in'); // Remove se já existir
            void areaPrincipal.offsetWidth;               // Truque para "resetar" a animação no navegador
            areaPrincipal.classList.add('animate-in');    // Adiciona a animação novamente

            window.scrollTo(0, 0);// Volta ao topo
        })
        .catch(error => console.error('Erro ao carregar:', error));
}

//Filtro de Tipo de Projeto
filtros.forEach(botao => {
    botao.addEventListener('click', () => {
        // Remove 'active' de todos e adiciona no clicado
        filtros.forEach(btn => btn.classList.remove('active', 'btn-dark'));
        filtros.forEach(btn => btn.classList.add('btn-outline-dark'));
        
        botao.classList.add('active', 'btn-dark');
        botao.classList.remove('btn-outline-dark');

        const categoriaFiltro = botao.getAttribute('data-filter');

        itensProjetos.forEach(item => {
            const categoriaItem = item.getAttribute('data-category');
            
            if (categoriaFiltro === 'all' || categoriaFiltro === categoriaItem) {
                item.style.display = 'block';
                item.classList.add('animate-in'); // Reutiliza sua animação!
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Botão Central do Site
document.getElementById('btn-hero-contato').addEventListener('click', function() {
    carregarPagina('contato.html');
});

// Evento para Dicas
document.getElementById('link-dicas').addEventListener('click', () => carregarPagina('dicas.html'));

// Evento para Contato
document.getElementById('link-contato').addEventListener('click', () => carregarPagina('contato.html'));

// Evento para Contato
document.getElementById('link-sobre').addEventListener('click', () => carregarPagina('sobre.html'));

// Evento para voltar para a Home (clicando no Logo)
document.querySelector('.navbar-brand').addEventListener('click', (e) => {
    e.preventDefault();
    areaPrincipal.style.display = 'none';
    conteudoHome.style.display = 'block';
});

// Evento para o link "Projetos" (também volta para a Home)
document.querySelector('a[href="#portfolio"]').addEventListener('click', (e) => {
    areaPrincipal.style.display = 'none';
    conteudoHome.style.display = 'block';
});


