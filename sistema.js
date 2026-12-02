const formCadastro = document.getElementById('form-cadastro');
if (formCadastro) {
    formCadastro.addEventListener('submit', async function (event) {
        event.preventDefault();

        const emailDigitado = document.getElementById('email').value.trim().toLowerCase();
        const listaUsuarios = JSON.parse(localStorage.getItem('usuariosBairroResolve')) || [];
        const caixaErro = document.getElementById('mensagem-cadastro-erro');

        if (listaUsuarios.some(u => u.email === emailDigitado)) {
            if (caixaErro) {
                caixaErro.innerText = 'Este e-mail já está cadastrado. Tente entrar na sua conta.';
                caixaErro.style.display = 'block';
            }
            return;
        }

        const novoUsuario = {
            nome: document.getElementById('nome').value.trim(),
            email: emailDigitado,
            telefone: document.getElementById('telefone').value.trim(),
            bairro: document.getElementById('bairro').value.trim(),
            senha: document.getElementById('senha').value,
            tipo: document.getElementById('tipo').value
        };

        listaUsuarios.push(novoUsuario);
        localStorage.setItem('usuariosBairroResolve', JSON.stringify(listaUsuarios));

        const dadosFormulario = new FormData(formCadastro);
        try {
            await fetch('https://staticforms.dev', {
                method: 'POST',
                body: dadosFormulario
            });
        } catch (erro) {
            console.warn('Falha ao enviar para Static Forms, cadastro salvo localmente.');
        }

        localStorage.setItem('usuarioLogado', JSON.stringify(novoUsuario));
        const destinoCadastro = localStorage.getItem('redirecionarAposLogin');
        localStorage.removeItem('redirecionarAposLogin');
        window.location.href = destinoCadastro || 'index.html';
    });
}

const formLogin = document.getElementById('form-login');
if (formLogin) {
    formLogin.addEventListener('submit', function (event) {
        event.preventDefault();

        const emailDigitado = document.getElementById('email').value.trim().toLowerCase();
        const senhaDigitada = document.getElementById('senha').value;

        const listaUsuarios = JSON.parse(localStorage.getItem('usuariosBairroResolve')) || [];
        const contaDemo = {
            nome: 'Visitante Bairro Resolve',
            email: 'teste@bairroresolve.com',
            senha: '1234',
            tipo: 'Cliente',
            bairro: 'Centro'
        };
        const contaAdmin = {
            nome: 'Administrador',
            email: 'admin@bairroresolve.com',
            senha: 'admin',
            tipo: 'ADM',
            bairro: 'Centro'
        };
        const todasContas = [...listaUsuarios, contaDemo, contaAdmin];

        const usuarioEncontrado = todasContas.find(
            u => u.email === emailDigitado && u.senha === senhaDigitada
        );

        if (usuarioEncontrado) {
            localStorage.setItem('usuarioLogado', JSON.stringify(usuarioEncontrado));
            const destino = localStorage.getItem('redirecionarAposLogin');
            localStorage.removeItem('redirecionarAposLogin');
            if (destino) {
                window.location.href = destino;
            } else if (usuarioEncontrado.tipo === 'ADM') {
                window.location.href = 'painel-adm.html';
            } else {
                window.location.href = 'index.html';
            }
        } else {
            const msgErro = document.getElementById('mensagem-erro');
            if (msgErro) msgErro.style.display = 'block';
        }
    });
}

const areaUsuario = document.getElementById('area-usuario');
if (areaUsuario) {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

    if (usuarioLogado) {
        const primeiroNome = usuarioLogado.nome.split(' ')[0];
        const ehAdm = usuarioLogado.tipo === 'ADM';
        const saudacao = ehAdm
            ? `Olá, ${primeiroNome}`
            : `Olá, ${primeiroNome} (${usuarioLogado.tipo})`;
        const linkAdm = ehAdm
            ? '<a href="painel-adm.html" class="botao botao-principal">Painel ADM</a>'
            : '';
        areaUsuario.innerHTML = `
            <span class="saudacao-usuario">${saudacao}</span>
            ${linkAdm}
            <button type="button" onclick="sairDaConta()" class="botao botao-contorno">Sair</button>
        `;
    }
}

function sairDaConta() {
    localStorage.removeItem('usuarioLogado');
    window.location.reload();
}

function filtrarCategoria(categoria) {
    window.location.href = `profissionais.html?servico=${encodeURIComponent(categoria)}`;
}

const categoriasDados = [
    {
        id: 'Eletricista',
        titulo: 'Eletricista',
        descricao: 'Instalação de chuveiros, troca de disjuntores, tomadas, fiação e reparos elétricos.',
        icone: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
        trabalhadores: [
            {
                nome: 'Carlos Silva',
                cargo: 'Eletricista Residencial',
                foto: 'imagens/icons/carlos.png',
                nota: '★ 4,9 (42 avaliações)',
                bairros: 'Centro e Passo do Sabão',
                experiencia: '8 anos de experiência',
                tags: ['Troca de chuveiro', 'Quadro de disjuntores', 'Tomadas'],
                depoimento: '"Chegou no horário combinado, trocou o quadro de disjuntores sem bagunça." — Fernanda Rocha',
                precoLabel: 'Visita técnica a partir de',
                precoValor: 'R$ 80,00'
            },
            {
                nome: 'Rafael Mendes',
                cargo: 'Eletricista Predial e Residencial',
                foto: 'imagens/icons/rafael.png',
                nota: '★ 4,8 (29 avaliações)',
                bairros: 'Santa Isabel, Centro e Tarumã',
                experiencia: '6 anos de experiência',
                tags: ['Iluminação LED', 'Instalação de ventilador', 'Curto-circuito'],
                depoimento: '"Resolveu uma queda de energia urgente no mesmo dia, super atencioso." — Lucas Martins',
                precoLabel: 'Visita técnica a partir de',
                precoValor: 'R$ 75,00'
            },
            {
                nome: 'Eduardo Nunes',
                cargo: 'Técnico em Elétrica e Automação',
                foto: 'imagens/icons/eduardo.png',
                nota: '★ 5,0 (19 avaliações)',
                bairros: 'Passo do Sabão e Viamão',
                experiencia: '11 anos de experiência',
                tags: ['Padrão CEEE', 'Interfones', 'Revisão elétrica'],
                depoimento: '"Serviço impecável e muito seguro, recomendo de olhos fechados." — Andréia Souza',
                precoLabel: 'Visita técnica a partir de',
                precoValor: 'R$ 90,00'
            }
        ]
    },
    {
        id: 'Encanador',
        titulo: 'Encanador',
        descricao: 'Caça vazamentos, desentupimentos, troca de torneiras, registros e caixa d\'água.',
        icone: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
        trabalhadores: [
            {
                nome: 'Mariana Souza',
                cargo: 'Encanadora Hidráulica',
                foto: 'imagens/icons/mariana.png',
                nota: '★ 5,0 (31 avaliações)',
                bairros: 'Centro, Viamão e região',
                experiencia: '6 anos de experiência',
                tags: ['Caça vazamentos', 'Torneiras e registros', 'Caixa d\'água'],
                depoimento: '"Resolveu um vazamento escondido na parede no mesmo dia e deixou tudo limpo." — Roberto Alves',
                precoLabel: 'Visita técnica a partir de',
                precoValor: 'R$ 90,00'
            },
            {
                nome: 'Jorge Pereira',
                cargo: 'Encanador e Desentupidor',
                foto: 'imagens/icons/jorge.png',
                nota: '★ 4,7 (36 avaliações)',
                bairros: 'Passo do Sabão e Santa Isabel',
                experiencia: '12 anos de experiência',
                tags: ['Desentupimento', 'Tubulação PVC', 'Vaso sanitário'],
                depoimento: '"Preço justo e resolveu o entupimento da pia em menos de 40 minutos." — Cláudia Dias',
                precoLabel: 'Visita técnica a partir de',
                precoValor: 'R$ 85,00'
            },
            {
                nome: 'Tiago Farias',
                cargo: 'Especialista Hidráulico',
                foto: 'imagens/icons/tiago.png',
                nota: '★ 4,9 (22 avaliações)',
                bairros: 'Centro e Tarumã',
                experiencia: '7 anos de experiência',
                tags: ['Aquecedor a gás', 'Troca de sifão', 'Reparos urgentes'],
                depoimento: '"Pontual e explicou exatamente qual peça precisava trocar." — Marcelo Gomes',
                precoLabel: 'Visita técnica a partir de',
                precoValor: 'R$ 80,00'
            }
        ]
    },
    {
        id: 'Pintor',
        titulo: 'Pintor',
        descricao: 'Pintura interna e externa, aplicação de massa corrida, texturas e acabamento.',
        icone: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="6" x="2" y="2" rx="2"/><path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect width="4" height="6" x="8" y="16" rx="1"/></svg>`,
        trabalhadores: [
            {
                nome: 'Marcos Oliveira',
                cargo: 'Pintor Residencial',
                foto: 'imagens/icons/marcos.png',
                nota: '★ 4,8 (27 avaliações)',
                bairros: 'Passo do Sabão e Santa Isabel',
                experiencia: '10 anos de experiência',
                tags: ['Pintura interna', 'Massa corrida', 'Textura e grafiato'],
                depoimento: '"Pintou todo o apartamento em 3 dias, protegeu os móveis com lona e não sujou nada." — Camila Mendes',
                precoLabel: 'Orçamento gratuito',
                precoValor: 'Sob consulta'
            },
            {
                nome: 'Leandro Castro',
                cargo: 'Pintor e Restaurador',
                foto: 'imagens/icons/leandro.png',
                nota: '★ 4,9 (34 avaliações)',
                bairros: 'Centro e Viamão',
                experiencia: '9 anos de experiência',
                tags: ['Fachadas', 'Portões e grades', 'Tratamento de umidade'],
                depoimento: '"Acabamento perfeito nas paredes da sala, ficou parecendo casa nova." — Renata Silva',
                precoLabel: 'Orçamento gratuito',
                precoValor: 'Sob consulta'
            },
            {
                nome: 'Sérgio Ramos',
                cargo: 'Pintor Profissional',
                foto: 'imagens/icons/sergio.png',
                nota: '★ 4,7 (18 avaliações)',
                bairros: 'Passo do Sabão e Tarumã',
                experiencia: '14 anos de experiência',
                tags: ['Pintura rápida', 'Verniz em madeira', 'Gesso'],
                depoimento: '"Cumpriu o prazo certinho e cobrou um valor muito justo." — Paulo Henrique',
                precoLabel: 'Orçamento gratuito',
                precoValor: 'Sob consulta'
            }
        ]
    },
    {
        id: 'Diarista',
        titulo: 'Diarista',
        descricao: 'Limpeza residencial completa, limpeza pós-obra e organização de ambientes.',
        icone: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
        trabalhadores: [
            {
                nome: 'Juliana Costa',
                cargo: 'Diarista e Organização',
                foto: 'imagens/icons/juliana.png',
                nota: '★ 4,9 (54 avaliações)',
                bairros: 'Centro, Passo do Sabão e Tarumã',
                experiencia: '5 anos de experiência',
                tags: ['Limpeza pesada', 'Pós-obra', 'Organização de armários'],
                depoimento: '"Super caprichosa, pontual e de total confiança. Já agendo quinzenalmente com ela." — Patrícia Lima',
                precoLabel: 'Diária completa a partir de',
                precoValor: 'R$ 160,00'
            },
            {
                nome: 'Aline Ferreira',
                cargo: 'Diarista Residencial',
                foto: 'imagens/icons/aline.png',
                nota: '★ 5,0 (41 avaliações)',
                bairros: 'Santa Isabel e Passo do Sabão',
                experiencia: '7 anos de experiência',
                tags: ['Limpeza padrão', 'Passadoria', 'Apartamentos e casas'],
                depoimento: '"Deixa tudo cheiroso e brilhando, muito cuidadosa com os objetos." — Beatriz Rocha',
                precoLabel: 'Diária completa a partir de',
                precoValor: 'R$ 150,00'
            },
            {
                nome: 'Camila Barbosa',
                cargo: 'Especialista em Limpeza',
                foto: 'imagens/icons/camila.png',
                nota: '★ 4,8 (25 avaliações)',
                bairros: 'Centro e Viamão',
                experiencia: '4 anos de experiência',
                tags: ['Limpeza de vidros', 'Faxina completa', 'Cozinha e banheiros'],
                depoimento: '"Muito ágil e educada, recomendo muito o trabalho dela." — Gustavo Almeida',
                precoLabel: 'Diária completa a partir de',
                precoValor: 'R$ 155,00'
            }
        ]
    }
];

function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .trim();
}

function renderizarListaCategorias(filtroBairro = '') {
    const container = document.getElementById('container-acordeao');
    if (!container) return;

    const abertasAtualmente = new Set(
        Array.from(container.querySelectorAll('.item-categoria-lista.aberto')).map(el => el.id)
    );

    const termo = normalizarTexto(filtroBairro);

    container.innerHTML = categoriasDados.map(cat => {
        const trabalhadoresFiltrados = cat.trabalhadores.filter(t =>
            normalizarTexto(t.bairros).includes(termo)
        );

        const deveAbrir = termo !== ''
            ? trabalhadoresFiltrados.length > 0
            : abertasAtualmente.has(`cat-${cat.id}`);
        const classeAberto = deveAbrir ? 'aberto' : '';

        const htmlTrabalhadores = trabalhadoresFiltrados.length > 0
            ? trabalhadoresFiltrados.map(prof => `
                <div class="cartao-profissional">
                    <img src="${prof.foto}" alt="${prof.nome}" class="foto-profissional">
                    <div class="info-profissional">
                        <div class="cabecalho-profissional">
                            <h3>${prof.nome} • ${prof.cargo}</h3>
                            <span class="selo-verificado">✔ Verificado</span>
                            <span class="nota-estrelas">${prof.nota}</span>
                        </div>
                        <p class="texto-suave">Atende em: <strong>${prof.bairros}</strong> • ${prof.experiencia}</p>
                        <div class="tags-especialidades">
                            ${prof.tags.map(tag => `<span class="tag-servico">${tag}</span>`).join('')}
                        </div>
                        <p class="comentario-cliente">${prof.depoimento}</p>
                    </div>
                    <div class="coluna-acao-profissional">
                        <div class="preco-estimado">
                            ${prof.precoLabel}
                            <strong>${prof.precoValor}</strong>
                        </div>
                        <button type="button" class="botao botao-principal largura-total" onclick="abrirSolicitacao('${prof.nome} (${cat.titulo})')">
                            Solicitar Serviço
                        </button>
                    </div>
                </div>
            `).join('')
            : `<p class="aviso-sem-trabalhadores">Nenhum profissional desta categoria atende no bairro "${filtroBairro}".</p>`;

        return `
            <div class="item-categoria-lista ${classeAberto}" id="cat-${cat.id}">
                <div class="cabecalho-categoria-lista" onclick="alternarCategoria('${cat.id}')">
                    <div class="info-esquerda-categoria">
                        <div class="circulo-icone circulo-icone-lista">
                            ${cat.icone}
                        </div>
                        <div>
                            <h2 class="titulo-categoria-lista">${cat.titulo}</h2>
                            <p class="texto-suave descricao-categoria-lista">${cat.descricao}</p>
                        </div>
                    </div>
                    <div class="info-direita-categoria">
                        <span class="badge-quantidade">${trabalhadoresFiltrados.length} profissionais</span>
                        <span class="seta-expansao">▼</span>
                    </div>
                </div>
                <div class="conteudo-trabalhadores-lista">
                    <div class="grade-interna-trabalhadores">
                        ${htmlTrabalhadores}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function alternarCategoria(id) {
    const item = document.getElementById(`cat-${id}`);
    if (item) {
        item.classList.toggle('aberto');
    }
}

function filtrarPorBairroNaLista() {
    const campo = document.getElementById('filtro-bairro-lista');
    if (campo) {
        renderizarListaCategorias(campo.value);
    }
}

function limparFiltroBairro() {
    const campo = document.getElementById('filtro-bairro-lista');
    if (campo) {
        campo.value = '';
        renderizarListaCategorias('');
    }
}

function abrirSolicitacao(profissional) {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (!usuarioLogado) {
        localStorage.setItem('redirecionarAposLogin', window.location.pathname + window.location.search);
        localStorage.setItem('profissionalPendente', profissional);
        window.location.href = 'login.html';
        return;
    }

    const modal = document.getElementById('modal-solicitacao');
    if (!modal) return;

    document.getElementById('nome-profissional-modal').innerText = profissional;
    document.getElementById('confirmacao-pedido').style.display = 'none';
    const form = document.getElementById('form-solicitacao');
    form.style.display = 'block';
    form.reset();

    document.getElementById('solicitante-nome').value = usuarioLogado.nome || '';
    if (usuarioLogado.bairro) {
        document.getElementById('solicitante-bairro').value = usuarioLogado.bairro;
    }

    modal.style.display = 'flex';
}

function fecharSolicitacao() {
    const modal = document.getElementById('modal-solicitacao');
    if (modal) {
        modal.style.display = 'none';
    }
}

function fecharModalSeClicarFora(event) {
    if (event.target.id === 'modal-solicitacao') {
        fecharSolicitacao();
    }
}

function enviarSolicitacao(event) {
    event.preventDefault();

    const pedido = {
        profissional: document.getElementById('nome-profissional-modal').innerText,
        solicitante: document.getElementById('solicitante-nome').value.trim(),
        bairro: document.getElementById('solicitante-bairro').value.trim(),
        data: document.getElementById('solicitante-data').value,
        descricao: document.getElementById('solicitante-descricao').value.trim(),
        criadoEm: new Date().toISOString()
    };

    const pedidos = JSON.parse(localStorage.getItem('solicitacoesBairroResolve')) || [];
    pedidos.push(pedido);
    localStorage.setItem('solicitacoesBairroResolve', JSON.stringify(pedidos));

    document.getElementById('form-solicitacao').style.display = 'none';
    document.getElementById('confirmacao-pedido').style.display = 'block';
}

const containerAcordeao = document.getElementById('container-acordeao');
if (containerAcordeao) {
    const paramsUrl = new URLSearchParams(window.location.search);
    const servicoInicial = paramsUrl.get('servico');
    const bairroInicial = paramsUrl.get('bairro') || '';

    const campoBairro = document.getElementById('filtro-bairro-lista');
    if (campoBairro && bairroInicial) {
        campoBairro.value = bairroInicial;
    }

    renderizarListaCategorias(bairroInicial);

    if (servicoInicial) {
        const itemAlvo = document.getElementById(`cat-${servicoInicial}`);
        if (itemAlvo) {
            itemAlvo.classList.add('aberto');
            itemAlvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    const profissionalPendente = localStorage.getItem('profissionalPendente');
    const usuarioAtual = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (profissionalPendente && usuarioAtual) {
        localStorage.removeItem('profissionalPendente');
        abrirSolicitacao(profissionalPendente);
    }
}

(function iniciarAcessibilidade() {
    const widget = document.createElement('div');
    widget.className = 'widget-acessibilidade';
    widget.id = 'widget-acessibilidade';
    widget.setAttribute('aria-label', 'Menu de acessibilidade');

    widget.innerHTML = `
        <button type="button" class="btn-toggle-acessibilidade" onclick="alternarMenuAcessibilidade()" title="Opções de Acessibilidade" aria-label="Abrir opções de acessibilidade">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="5" r="1.5"/>
                <path d="m5 8 7 1 7-1"/>
                <path d="M12 9v5"/>
                <path d="m9 21 3-7 3 7"/>
            </svg>
        </button>
        <div class="menu-opcoes-acessibilidade">
            <button type="button" class="btn-acessibilidade" onclick="alterarFonte(1)" title="Aumentar texto">A+</button>
            <button type="button" class="btn-acessibilidade" onclick="alterarFonte(-1)" title="Diminuir texto">A-</button>
            <button type="button" class="btn-acessibilidade" onclick="alternarContraste()" title="Alto contraste">◐ Contraste</button>
            <button type="button" class="btn-acessibilidade" id="btn-voz" onclick="alternarLeituraVoz()" title="Ouvir página">🔊 Ouvir</button>
        </div>
    `;
    document.body.appendChild(widget);

    const contrasteSalvo = localStorage.getItem('altoContraste');
    if (contrasteSalvo === 'true') {
        document.body.classList.add('alto-contraste');
    }

    const tamanhoSalvo = localStorage.getItem('tamanhoFonte');
    if (tamanhoSalvo) {
        document.documentElement.style.fontSize = tamanhoSalvo + 'px';
    }
})();

function alternarMenuAcessibilidade() {
    const widget = document.getElementById('widget-acessibilidade');
    if (widget) {
        widget.classList.toggle('aberto');
    }
}

function alterarFonte(direcao) {
    const html = document.documentElement;
    const estiloAtual = window.getComputedStyle(html).fontSize;
    let tamanhoAtual = parseFloat(estiloAtual);

    tamanhoAtual += direcao * 2;
    if (tamanhoAtual < 14) tamanhoAtual = 14;
    if (tamanhoAtual > 22) tamanhoAtual = 22;

    html.style.fontSize = tamanhoAtual + 'px';
    localStorage.setItem('tamanhoFonte', tamanhoAtual);
}

function alternarContraste() {
    document.body.classList.toggle('alto-contraste');
    const ativo = document.body.classList.contains('alto-contraste');
    localStorage.setItem('altoContraste', ativo);
}

function alternarLeituraVoz() {
    const btnVoz = document.getElementById('btn-voz');
    if (!('speechSynthesis' in window)) return;

    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        btnVoz.innerText = '🔊 Ouvir';
        return;
    }

    const conteudoPrincipal = document.querySelector('main');
    const textoParaLer = conteudoPrincipal ? conteudoPrincipal.innerText : document.body.innerText;

    const fala = new SpeechSynthesisUtterance(textoParaLer);
    fala.lang = 'pt-BR';
    fala.rate = 1.00;
    fala.pitch = 1.00;

    const vozes = window.speechSynthesis.getVoices();
    const vozEscolhida = vozes.find(v =>
        v.lang.includes('pt-BR') &&
        (v.name.includes('Francisca') || v.name.includes('Maria') || v.name.includes('Luciana') || v.name.includes('Google'))
    ) || vozes.find(v => v.lang.includes('pt-BR'));

    if (vozEscolhida) {
        fala.voice = vozEscolhida;
    }

    fala.onend = function () {
        btnVoz.innerText = '🔊 Ouvir';
    };

    btnVoz.innerText = '⏹ Parar';
    window.speechSynthesis.speak(fala);
}

if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = function () {
        window.speechSynthesis.getVoices();
    };
}


function irParaOferecerServico() {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (!usuarioLogado) {
        localStorage.setItem('redirecionarAposLogin', 'oferecer-servico.html');
        window.location.href = 'login.html';
        return;
    }
    window.location.href = 'oferecer-servico.html';
}

function renderizarPropostasEnviadas() {
    const container = document.getElementById('lista-minhas-propostas');
    if (!container) return;

    const propostas = JSON.parse(localStorage.getItem('propostasServicosBairroResolve')) || [];
    if (propostas.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = `
        <h2 class="titulo-propostas-enviadas">Seus serviços enviados para avaliação</h2>
        ${propostas.map(p => `
            <div class="cartao-proposta">
                <div>
                    <strong>${p.categoria}</strong> — ${p.especialidades}
                    <span class="status-avaliacao">Em avaliação</span>
                </div>
                <p class="texto-suave">Bairros: ${p.bairros} • Contato: ${p.telefone}</p>
            </div>
        `).join('')}
    `;
}

const formOferecerServico = document.getElementById('form-oferecer-servico');
if (formOferecerServico) {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (!usuarioLogado) {
        localStorage.setItem('redirecionarAposLogin', 'oferecer-servico.html');
        window.location.href = 'login.html';
    } else {
        if (usuarioLogado.nome) document.getElementById('prof-nome').value = usuarioLogado.nome;
        if (usuarioLogado.telefone) document.getElementById('prof-telefone').value = usuarioLogado.telefone;
        if (usuarioLogado.email) document.getElementById('prof-email').value = usuarioLogado.email;
        if (usuarioLogado.bairro) document.getElementById('prof-bairros').value = usuarioLogado.bairro;
        renderizarPropostasEnviadas();
    }

    formOferecerServico.addEventListener('submit', async function (event) {
        event.preventDefault();

        const proposta = {
            nome: document.getElementById('prof-nome').value.trim(),
            telefone: document.getElementById('prof-telefone').value.trim(),
            email: document.getElementById('prof-email').value.trim(),
            categoria: document.getElementById('prof-categoria').value,
            especialidades: document.getElementById('prof-especialidades').value.trim(),
            bairros: document.getElementById('prof-bairros').value.trim(),
            experiencia: document.getElementById('prof-experiencia').value.trim(),
            enviadoEm: new Date().toISOString()
        };

        const propostas = JSON.parse(localStorage.getItem('propostasServicosBairroResolve')) || [];
        propostas.push(proposta);
        localStorage.setItem('propostasServicosBairroResolve', JSON.stringify(propostas));

        const dadosFormulario = new FormData(formOferecerServico);
        try {
            await fetch('https://staticforms.dev', {
                method: 'POST',
                body: dadosFormulario
            });
        } catch (erro) {
            console.warn('Falha ao enviar para Static Forms, proposta salva localmente.');
        }

        document.getElementById('confirmacao-proposta').style.display = 'block';
        renderizarPropostasEnviadas();
    });
}


function obterStatusBadge(status) {
    if (status === 'Aprovado') {
        return '<span class="badge-aprovado">Aprovado</span>';
    }
    if (status === 'Recusado') {
        return '<span class="badge-recusado">Recusado</span>';
    }
    return '<span class="status-avaliacao">Em avaliação</span>';
}

function atualizarStatusProposta(indice, novoStatus) {
    const propostas = JSON.parse(localStorage.getItem('propostasServicosBairroResolve')) || [];
    if (!propostas[indice]) return;
    propostas[indice].status = novoStatus;
    localStorage.setItem('propostasServicosBairroResolve', JSON.stringify(propostas));
    renderizarPainelAdm();
}

function removerPropostaAdm(indice) {
    const propostas = JSON.parse(localStorage.getItem('propostasServicosBairroResolve')) || [];
    propostas.splice(indice, 1);
    localStorage.setItem('propostasServicosBairroResolve', JSON.stringify(propostas));
    renderizarPainelAdm();
}

function removerSolicitacaoAdm(indice) {
    const pedidos = JSON.parse(localStorage.getItem('solicitacoesBairroResolve')) || [];
    pedidos.splice(indice, 1);
    localStorage.setItem('solicitacoesBairroResolve', JSON.stringify(pedidos));
    renderizarPainelAdm();
}

function renderizarPainelAdm() {
    const container = document.getElementById('conteudo-painel-adm');
    if (!container) return;

    const usuario = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (!usuario || usuario.tipo !== 'ADM') {
        container.innerHTML = `
            <div class="secao-adm acesso-negado-adm">
                <h1 class="titulo-secao titulo-formulario">Acesso restrito ao Administrador</h1>
                <p class="subtitulo-secao subtitulo-formulario">
                    Faça login com uma conta de ADM para avaliar serviços enviados e acompanhar solicitações.
                </p>
                <a href="login.html" class="botao botao-principal">Fazer login de ADM</a>
            </div>
        `;
        return;
    }

    const propostas = JSON.parse(localStorage.getItem('propostasServicosBairroResolve')) || [];
    const pedidos = JSON.parse(localStorage.getItem('solicitacoesBairroResolve')) || [];
    const pendentes = propostas.filter(p => !p.status || p.status === 'Em avaliação').length;

    container.innerHTML = `
        <div class="cabecalho-adm">
            <div>
                <h1 class="titulo-secao titulo-pagina">Painel Administrativo</h1>
                <p class="subtitulo-secao subtitulo-pagina">Avalie profissionais que ofereceram serviços e veja o número de contato para retorno.</p>
            </div>
        </div>

        <div class="grade-resumo-adm">
            <div class="cartao-resumo-adm">
                <span>Serviços enviados</span>
                <strong>${propostas.length}</strong>
            </div>
            <div class="cartao-resumo-adm">
                <span>Aguardando avaliação</span>
                <strong>${pendentes}</strong>
            </div>
            <div class="cartao-resumo-adm">
                <span>Solicitações de clientes</span>
                <strong>${pedidos.length}</strong>
            </div>
        </div>

        <section class="secao-adm">
            <h2>Serviços enviados para avaliação</h2>
            ${propostas.length === 0
                ? '<p class="texto-suave">Nenhum serviço foi enviado até o momento.</p>'
                : propostas.map((p, idx) => `
                    <div class="item-adm">
                        <div class="topo-item-adm">
                            <div>
                                <strong>${p.nome}</strong> — ${p.categoria} (${p.especialidades})
                                ${obterStatusBadge(p.status)}
                            </div>
                            <strong>Contato: ${p.telefone}</strong>
                        </div>
                        <p class="texto-suave">Bairros: ${p.bairros} ${p.email ? `• E-mail: ${p.email}` : ''}</p>
                        <p class="texto-suave">${p.experiencia}</p>
                        <div class="acoes-item-adm">
                            <button type="button" class="botao botao-secundario botao-pequeno" onclick="atualizarStatusProposta(${idx}, 'Aprovado')">Aprovar</button>
                            <button type="button" class="botao botao-contorno botao-pequeno" onclick="atualizarStatusProposta(${idx}, 'Recusado')">Recusar</button>
                            <button type="button" class="botao botao-perigo botao-pequeno" onclick="removerPropostaAdm(${idx})">Excluir</button>
                        </div>
                    </div>
                `).join('')
            }
        </section>

        <section class="secao-adm">
            <h2>Solicitações de clientes</h2>
            ${pedidos.length === 0
                ? '<p class="texto-suave">Nenhuma solicitação de serviço registrada até o momento.</p>'
                : pedidos.map((ped, idx) => `
                    <div class="item-adm">
                        <div class="topo-item-adm">
                            <div>
                                <strong>${ped.solicitante}</strong> solicitou <strong>${ped.profissional}</strong>
                            </div>
                            <span class="badge-quantidade">${ped.data || 'Data a combinar'}</span>
                        </div>
                        <p class="texto-suave">Bairro: ${ped.bairro}</p>
                        <p class="texto-suave">Descrição: ${ped.descricao}</p>
                        <div class="acoes-item-adm">
                            <button type="button" class="botao botao-perigo botao-pequeno" onclick="removerSolicitacaoAdm(${idx})">Excluir</button>
                        </div>
                    </div>
                `).join('')
            }
        </section>
    `;
}

renderizarPainelAdm();
