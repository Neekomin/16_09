document.addEventListener('DOMContentLoaded', () => {
    // Seleciona o formulário e a div de mensagem
    const checkinForm = document.getElementById('checkinForm');
    const mensagemDiv = document.getElementById('mensagem');
    const detalhesReservaUl = document.getElementById('detalhesReserva');

    // Adiciona um "ouvinte" para o evento de envio do formulário
    checkinForm.addEventListener('submit', (e) => {
        // Previne o comportamento padrão de recarregar a página
        e.preventDefault();

        // Pega os valores dos campos do formulário
        const nome = document.getElementById('nome').value;
        const quarto = document.getElementById('quarto').value;
        const entrada = document.getElementById('entrada').value;
        const saida = document.getElementById('saida').value;

        // Simula o envio de dados para o servidor ou banco de dados
        console.log('Dados do check-in:');
        console.log('Nome:', nome);
        console.log('Quarto:', quarto);
        console.log('Entrada:', entrada);
        console.log('Saída:', saida);

        // Limpa a lista de detalhes antes de adicionar novos
        detalhesReservaUl.innerHTML = '';

        // Cria e adiciona os itens da lista com os detalhes da reserva
        const itens = [
            `<li><strong>Nome do Hóspede:</strong> ${nome}</li>`,
            `<li><strong>Número do Quarto:</strong> ${quarto}</li>`,
            `<li><strong>Data de Entrada:</strong> ${entrada}</li>`,
            `<li><strong>Data de Saída:</strong> ${saida}</li>`
        ];

        detalhesReservaUl.innerHTML = itens.join('');

        // Esconde o formulário e mostra a mensagem de sucesso
        checkinForm.classList.add('hidden');
        mensagemDiv.classList.remove('hidden');
    });
});