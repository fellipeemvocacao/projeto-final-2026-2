document.addEventListener('DOMContentLoaded', () => {
  // Atualiza o ano no rodapé
  const spanAno = document.getElementById('ano');
  if (spanAno) {
    spanAno.textContent = new Date().getFullYear();
  }

  // Menu Hambúrguer Mobile
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // Envio do formulário de Agendamento
  const formAgendamento = document.getElementById('formAgendamento');
  if (formAgendamento) {
    formAgendamento.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nomeCliente').value;
      const servico = document.getElementById('servicoEscolhido').value;
      const feedback = document.getElementById('feedbackAgendamento');
      feedback.textContent = `Obrigada, ${nome}! Sua solicitação para "${servico}" foi recebida. Confirmaremos seu horário pelo WhatsApp em instantes.`;
      formAgendamento.reset();
    });
  }
});