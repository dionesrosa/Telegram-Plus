// --- FUNÇÕES DE UTILIDADE (HELPERS) ---
const consultaSegura = (seletor, raiz = document) => { try { return raiz.querySelector(seletor); } catch (e) { return null; } };
const consultaTodosSegura = (seletor, raiz = document) => { try { return Array.from(raiz.querySelectorAll(seletor)); } catch (e) { return []; } };

function logAviso(...args) { console.warn('[TG-Extras]', ...args); }

// --- FUNÇÕES DE ESTILO E VISUAL ---

/**
 * Converte uma string de tempo (ex: "01:30") em segundos.
 * @param {string} tempo - A string de tempo.
 * @returns {number} O tempo total em segundos.
 */
function parseTempoEmSegundos(tempo) {
    if (!tempo || typeof tempo !== 'string') return 0;
    const partes = tempo.split(':').map(p => parseInt(p, 10));
    if (partes.some(isNaN)) {
        const clean = tempo.replace(/[^\d:]/g, '');
        const p2 = clean.split(':').map(x => parseInt(x, 10));
        if (p2.some(isNaN)) return 0;
        return p2.length === 1 ? p2[0] : (p2.length === 2 ? p2[0]*60 + p2[1] : p2[0]*3600 + p2[1]*60 + p2[2]);
    }
    if (partes.length === 1) return partes[0];
    if (partes.length === 2) return partes[0]*60 + partes[1];
    return partes[0]*3600 + partes[1]*60 + (partes[2] || 0);
}

/**
 * Retorna uma cor com base na duração do vídeo/áudio.
 * @param {string} tempo - A string de tempo.
 * @returns {string} O código hexadecimal da cor.
 */
function getCorPorDuracao(tempo) {
    const segundos = parseTempoEmSegundos(tempo);
    if (segundos <= 30) return '#4CAF50'; // Verde
    if (segundos <= 300) return '#2196F3'; // Azul
    if (segundos <= 900) return '#FF9800'; // Laranja
    if (segundos <= 1800) return '#9C27B0'; // Roxo
    return '#F44336'; // Vermelho
}

/**
 * Aplica modificações de CSS e comportamento visual.
 */
function modificarCSS() {
    try {
        // Aplica cor de fundo no tempo do vídeo/áudio com base na duração
        consultaTodosSegura('.video-time').forEach(e => {
            const tempo = (e.textContent || '').trim();
            const cor = getCorPorDuracao(tempo);
            e.style.setProperty('background-color', cor, 'important');
            e.style.setProperty('color', 'white', 'important');
            e.style.setProperty('font-weight', 'bold', 'important');
            e.style.setProperty('padding', '2px 6px', 'important');
            e.style.setProperty('border-radius', '4px', 'important');
        });

        // Adiciona funcionalidade de zoom no visualizador de mídia (clique duplo)
        /*consultaTodosSegura('.media-viewer-whole').forEach(wrapper => {
            consultaTodosSegura('.media-viewer-movers', wrapper).forEach(el => {
                el.style.setProperty('z-index', '99999', 'important');
                el.addEventListener('dblclick', () => {
                    const atual = el.style.transform || '';
                    if (atual.includes('scale(1.5)')) {
                        el.style.setProperty('transform', 'translate3d(0px, 0px, 0px) scale(1)', 'important');
                    } else {
                        el.style.setProperty('transform', 'translate3d(-341.5px, -175.5px, 0px) scale(1.5)', 'important');
                    }
                }, { passive: true });
            });
        });*/
    } catch (erro) {
        console.error('Erro em modificarCSS', erro);
    }
}

// --- OBSERVER E LISTENERS ---

// Elemento raiz para observação (geralmente a coluna central)
const colunaCentral = consultaSegura('#column-center');

/**
 * Observador de Mutações para detectar a adição de elementos (menu de contexto, barra de seleção).
 */
const observador = new MutationObserver((mutacoes) => {
    for (const mutacao of mutacoes) {
        for (const noAdicionado of mutacao.addedNodes) {
            if (noAdicionado.nodeType !== 1) continue;
            const elemento = noAdicionado;

            // Remove mensagens patrocinadas
            try {
                if (elemento.classList?.contains('is-sponsored')) elemento.remove();
                consultaTodosSegura('.is-sponsored', elemento).forEach(s => s.remove());
            } catch (e) {}

            // Aplica estilos CSS
            modificarCSS();
        }
    }
});

// Inicia a observação no corpo do documento ou na coluna central
if (colunaCentral) {
    observador.observe(colunaCentral, { childList: true, subtree: true });
} else {
    observador.observe(document.body, { childList: true, subtree: true });
}

// Aplica CSS inicial
window.addEventListener('load', modificarCSS);
document.addEventListener('readystatechange', () => { if (document.readyState === 'complete') modificarCSS(); });

// --- Habilitar cópia (Ctrl/Cmd+C) de forma segura ---
function habilitarCopiaFallback() {
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') {
            const selecao = window.getSelection?.().toString() || '';
            if (!selecao) return;
            // Tenta Clipboard API, fallback para textarea+execCommand
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(selecao).catch(() => {
                    const ta = document.createElement('textarea'); ta.value = selecao; document.body.appendChild(ta);
                    ta.select(); document.execCommand('copy'); ta.remove();
                });
            } else {
                const ta = document.createElement('textarea'); ta.value = selecao; document.body.appendChild(ta);
                ta.select(); document.execCommand('copy'); ta.remove();
            }
        }
    }, { passive: true });
}
habilitarCopiaFallback();

// --- Forçar seleção de texto via CSS ---
const css = `
    .no-forwards .bubbles, .bubble, .bubble-content {
        -webkit-user-select: text !important;
        -moz-user-select: text !important;
        user-select: text !important;
    }
    /* Correção para a barra de seleção (rodapé) */
    .selection-container-left {
        display: flex !important; /* Garante que os itens fiquem lado a lado */
        align-items: center !important;
        flex-wrap: nowrap !important; /* Impede quebra de linha */
        width: auto !important; /* Permite que a largura se ajuste ao conteúdo */
    }
    #btn-lote {
        white-space: nowrap !important; /* Impede quebra de linha no botão */
        margin-left: 10px !important; /* Adiciona um pequeno espaço à esquerda */
    }
`;
try {
    if (typeof GM_addStyle === 'function') GM_addStyle(css);
    else {
        const estilo = document.createElement('style');
        estilo.textContent = css;
        document.head.appendChild(estilo);
    }
} catch (erro) {
    console.warn('Não foi possível aplicar GM_addStyle, usando fallback.', erro);
    const estilo = document.createElement('style');
    estilo.textContent = css;
    document.head.appendChild(estilo);
}

// --- Redirecionamento WebA -> WebK ---
try {
    if (window.location.pathname.startsWith('/a/')) {
        window.location.replace(window.location.href.replace('.org/a/', '.org/k/'));
    }
} catch (erro) { /* ignorar */ }