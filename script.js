// Array que armazena os itens em memória
let itens = [
    { id: 1, nome: "Arroz Integral 5kg", valor: 26.90, necessidade: "Alta", checked: true },
    { id: 2, nome: "Filé de Frango 1kg", valor: 19.98, necessidade: "Média", checked: false },
    { id: 3, nome: "Chocolate Amargo", valor: 8.50, necessidade: "Baixa", checked: false }
];

// Mapeamento dos elementos HTML necessários
const listaCorpo = document.getElementById('lista-corpo');
const emptyMsg = document.getElementById('empty-msg');
const totalGeralEl = document.getElementById('total-geral');
const totalMarcadoEl = document.getElementById('total-marcado');
const itensConcluidosEl = document.getElementById('itens-concluidos');

const inputNome = document.getElementById('item-nome');
const inputValor = document.getElementById('item-valor');
const inputNecessidade = document.getElementById('item-necessidade');
const btnAdicionar = document.getElementById('btn-adicionar');

// Executa assim que a árvore do DOM estiver pronta
document.addEventListener('DOMContentLoaded', () => {
    render();
    
    // Escuta os cliques no botão "+"
    btnAdicionar.addEventListener('click', adicionarItem);
    
    // Atalhos do Teclado: salta para o valor com Enter, adiciona com Enter no valor
    inputNome.addEventListener('keypress', (e) => { if(e.key === 'Enter') inputValor.focus(); });
    inputValor.addEventListener('keypress', (e) => { if(e.key === 'Enter') adicionarItem(); });
});

// Função que reconstrói a tabela inteira e atualiza os totais
function render() {
    listaCorpo.innerHTML = '';
    
    // Exibe ou oculta a mensagem de lista vazia
    emptyMsg.style.display = itens.length === 0 ? 'block' : 'none';

    let totalMarcado = 0;
    let contagemMarcados = 0;

    itens.forEach(item => {
        // SÓ SOMA SE ESTIVER MARCADO: O valor só conta se o checkbox estiver ativo
        if (item.checked) {
            totalMarcado += item.valor;
            contagemMarcados++;
        }

        const tr = document.createElement('tr');
        tr.className = `item-row ${item.checked ? 'checked-row' : ''}`;
        
        tr.innerHTML = `
            <td>
                <label class="checkbox-wrapper">
                    <input type="checkbox" ${item.checked ? 'checked' : ''} onchange="toggleCheck(${item.id})">
                    <span class="checkbox-custom"></span>
                </label>
            </td>
            <td><span class="product-name" style="font-weight: 500;">${item.nome}</span></td>
            <td>R$ ${item.valor.toFixed(2).replace('.', ',')}</td>
            <td><span class="badge ${item.necessidade.toLowerCase()}">${item.necessidade}</span></td>
            <td>
                <button class="btn-delete" onclick="deletarItem(${item.id})" title="Remover item">
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin='round' stroke-width='2' d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
                    </svg>
                </button>
            </td>
        `;
        listaCorpo.appendChild(tr);
    });

    // Agora ambos os painéis de valor dependem exclusivamente do "OK"
    totalGeralEl.innerText = formatarMoeda(totalMarcado); 
    totalMarcadoEl.innerText = formatarMoeda(totalMarcado);
    itensConcluidosEl.innerText = `${contagemMarcados}/${itens.length}`;
}

// Função auxiliar de formatação monetária (Padrão R$)
function formatarMoeda(valor) {
    return `R$ ${valor.toFixed(2).replace('.', ',')}`;
}

// Adiciona um novo objeto à lista
function adicionarItem() {
    const nome = inputNome.value.trim();
    const valor = parseFloat(inputValor.value);
    const necessidade = inputNecessidade.value;

    if (!nome || isNaN(valor) || valor <= 0) return;

    itens.push({
        id: Date.now(),
        nome: nome,
        valor: valor,
        necessidade: necessidade,
        checked: false // Entra desmarcado, ou seja, vai somar R$ 0,00 até clicares no OK
    });
    
    render();

    // Limpa os campos
    inputNome.value = '';
    inputValor.value = '';
    inputNecessidade.value = 'Média';
    inputNome.focus();
}

// Inverte o estado de "checked" (OK)
function toggleCheck(id) {
    itens = itens.map(item => item.id === id ? { ...item, checked: !item.checked } : item);
    render();
}

// Remove o item
function deletarItem(id) {
    itens = itens.filter(item => item.id !== id);
    render();
}