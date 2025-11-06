document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('unsubscribe-form');
    const emailInput = document.getElementById('email-input-unsubscribe');
    const messageFeedback = document.getElementById('message-feedback');

    const BACKEND_URL = 'http://localhost:3000/unsubscribe';

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const email = emailInput.value;
        try {
            const response = await fetch(BACKEND_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: email }),
                cache: 'no-cache', // evite cache para garantir que a solicitação seja sempre enviada ao servidor
            });
            const data = await response.json();
            if (response.ok) {
                window.location.href = 'page_success_unsubscribe.html';
                return;
            } else {
                messageFeedback.textContent = data.error;
                messageFeedback.className = 'error';
            }
        } catch (error) {
            console.error('Erro de conexão:', error);
            messageFeedback.textContent = 'Não foi possível se conectar ao servidor. Tente novamente mais tarde.';
            messageFeedback.className = 'error';
        }
    });
});