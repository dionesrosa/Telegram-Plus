// ==UserScript==
// @name         Telegram Plus
// @namespace    https://github.com/dionesrosa
// @version      1.3.4
// @description  Adiciona funcionalidades para Telegram Web: download de mídia, cores por duração, zoom e melhorias visuais.
// @author       Diones Souza
// @license      MIT
// @icon         data:image/png;base64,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
// @homepageURL  https://github.com/dionesrosa/Telegram-Plus
// @supportURL   https://github.com/dionesrosa/Telegram-Plus/issues
// @updateURL    https://raw.githubusercontent.com/dionesrosa/Telegram-Plus/main/dist/Telegram-plus.user.js
// @downloadURL  https://raw.githubusercontent.com/dionesrosa/Telegram-Plus/main/dist/Telegram-plus.user.js
// @match        *://web.telegram.org/*
// @grant        unsafeWindow
// @grant        GM_addStyle
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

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
})();