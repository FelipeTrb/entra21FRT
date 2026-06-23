// === VARIÁVEIS E MANIPULAÇÃO DO DOM ===
const cepForm = document.getElementById('cepForm');
const cepInput = document.getElementById('cepInput');
const resultadoDiv = document.getElementById('resultado');
const enderecoTexto = document.getElementById('enderecoTexto');
const dataHoraTexto = document.getElementById('dataHoraTexto');
const jsonExibicao = document.getElementById('jsonExibicao');
const listaHistorico = document.getElementById('listaHistorico');

// === ARRAYS ===
let historicoBuscas = [];

// === FUNÇÕES ===

// Função assíncrona para buscar os dados da API
async function buscarCEP(cep) {
    const url = `https://viacep.com.br/ws/${cep}/json/`;
    
    console.log("1. Enviando requisição para a URL:", url);

    try {
        const resposta = await fetch(url);
        
        if (!resposta.ok) {
            throw new Error(`Erro de rede: Código ${resposta.status}`);
        }

        const dados = await resposta.json(); 
        
        // LOG DE DIAGNÓSTICO: Mostra no console exatamente o que a API respondeu
        console.log("2. Resposta bruta recebida da API ViaCEP:", dados);
        
        // === ESTRUTURAS CONDICIONAIS ===
        // Ajustado para capturar qualquer tipo de marcação de erro que a API envie
        if (dados.erro === true || dados.erro === "true" || !dados.localidade) {
            console.warn("3. A API retornou que o CEP é inválido ou não existe.");
            alert("CEP não encontrado no banco de dados nacional!");
            limparResultado();
            return;
        }

        console.log("3. CEP válido encontrado! Mandando para a tela...");
        renderizarResultado(dados);

    } catch (erro) {
        console.error("ERRO CRÍTICO NA REQUISIÇÃO:", erro);
        alert("Falha de conexão com a API. Abra o console (F12) para ver o erro técnico.");
    }
}

// Função para tratar e exibir os dados no DOM
function renderizarResultado(dadosAPI) {
    // === OBJETOS ===
    const infoEndereco = {
        logradouro: dadosAPI.logradouro || "Logradouro não informado",
        bairro: dadosAPI.bairro || "Centro / Geral",
        cidade: dadosAPI.localidade || "Não informada",
        estado: dadosAPI.uf || "",
        cepFormatado: dadosAPI.cep || ""
    };

    const agora = new Date();
    const dataHoraFormatada = agora.toLocaleString('pt-BR');

    // === MANIPULAÇÃO DO DOM ===
    enderecoTexto.textContent = `${infoEndereco.logradouro}, ${infoEndereco.bairro} - ${infoEndereco.cidade}/${infoEndereco.estado}`;
    dataHoraTexto.textContent = `Consulta realizada em: ${dataHoraFormatada}`;
    
    // === JSON ===
    jsonExibicao.textContent = JSON.stringify(dadosAPI, null, 2);

    resultadoDiv.classList.remove('hidden');
    atualizarHistorico(infoEndereco.cepFormatado);
}

// Função para atualizar o histórico de pesquisas
function atualizarHistorico(novoCep) {
    if (!historicoBuscas.includes(novoCep)) {
        historicoBuscas.unshift(novoCep);
    }

    listaHistorico.innerHTML = "";

    // === ESTRUTURAS DE REPETIÇÃO ===
    historicoBuscas.forEach(cep => {
        const li = document.createElement('li');
        li.textContent = `🇧🇷 CEP: ${cep}`;
        listaHistorico.appendChild(li);
    });
}

function limparResultado() {
    resultadoDiv.classList.add('hidden');
    enderecoTexto.textContent = "";
    jsonExibicao.textContent = "";
}

// === EVENTOS ===
cepForm.addEventListener('submit', function(evento) {
    evento.preventDefault(); 
    
    // Remove tudo o que não for número (hifens, espaços, etc)
    const valorCep = cepInput.value.replace(/\D/g, ''); 
    
    console.log("0. Botão apertado. CEP digitado e limpo:", valorCep);

    if (valorCep.length === 8) {
        buscarCEP(valorCep);
    } else {
        alert("O CEP deve conter exatamente 8 números.");
    }
});