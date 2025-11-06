document.addEventListener('DOMContentLoaded', () => {

    // Elementos do HTML
    const form = document.getElementById('subscribe-form');
    const emailInput = document.getElementById('email-input');
    const messageFeedback = document.getElementById('message-feedback');

    const BACKEND_URL = 'http://localhost:3000/subscribe';

    // Submissão do Formulário
    form.addEventListener('submit', async (event) => {
        event.preventDefault(); // Previne o reload da página

        const email = emailInput.value; // pega o valor do input de email

        try {
            const response = await fetch(BACKEND_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: email }),
                cache: 'no-cache', // evite cache para garantir que a solicitação seja sempre enviada ao servidor
            });

           // console.log('Resposta recebida. Status:', response.status); Log do status da resposta

            const data = await response.json();
            // console.log('Dados da resposta:', data); JSON retornado

            if (response.ok) {
                window.location.href = 'page_success.html';
                return;
            } else {
                messageFeedback.textContent = data.error;
                messageFeedback.className = 'error';
                emailInput.value = '';
            }

        } catch (error) {
            console.error('Erro de conexão:', error); // registra o erro no console do navegador
            messageFeedback.textContent = 'Não foi possível conectar ao servidor. Tente novamente mais tarde.'; // mensagem de erro genérica para o usuário
            messageFeedback.className = 'error'; // define a classe de erro para estilização no CSS
        }
    });
});
