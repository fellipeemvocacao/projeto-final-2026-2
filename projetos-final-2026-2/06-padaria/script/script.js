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

  // Envio do formulário de Encomendas
  const formEncomenda = document.getElementById('formEncomenda');
  if (formEncomenda) {
    formEncomenda.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nomeCliente').value;
      const feedback = document.getElementById('feedbackEncomenda');
      feedback.textContent = `Obrigado, ${nome}! Recebemos sua solicitação de encomenda e entraremos em contato em breve.`;
      formEncomenda.reset();
    });
  }

  // Envio do formulário de Contato
  const formContato = document.getElementById('formContato');
  if (formContato) {
    formContato.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nomeContato').value;
      const feedback = document.getElementById('feedbackContato');
      feedback.textContent = `Mensagem enviada com sucesso, ${nome}! Responderemos o mais breve possível.`;
      formContato.reset();
    });
  }
});