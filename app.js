// Código simples e comentado: usado para popular a área de projetos e tratar formulário.
// Bons pontos para aprendizado: DOM, eventos, validação simples.

document.addEventListener('DOMContentLoaded', () => {
  // atualiza ano do footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // dados simulados de projetos (no futuro viria de uma API)
  const projetos = [
    { id: 1, title: 'Alimentando Sorrisos', resumo: 'Distribuição de cestas básicas para famílias', foto: '' },
    { id: 2, title: 'Educar para Crescer', resumo: 'Aulas de reforço escolar para crianças', foto: '' },
    { id: 3, title: 'Verde na Cidade', resumo: 'Mutirões de plantio e educação ambiental', foto: '' },
  ];

  const projectsList = document.getElementById('projectsList');

  function criarCartaoProjeto(p) {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.resumo}</p>
      <button class="btn-primary" data-id="${p.id}">Ver detalhes</button>
    `;
    return card;
  }

  // popula os projetos
  projetos.forEach(p => projectsList.appendChild(criarCartaoProjeto(p)));

  // evento para botões de "Ver detalhes"
  projectsList.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const id = btn.dataset.id;
    const projeto = projetos.find(x => x.id == id);
    if (projeto) {
      alert(`Detalhes (simulado): ${projeto.title}\n${projeto.resumo}`);
      // aqui em projetos reais você abriria uma modal ou página com rota /projects/:id
    }
  });

  // manipula formulário de doação (simulado)
  const donationForm = document.getElementById('donationForm');
  donationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = donationForm.nome.value.trim();
    const email = donationForm.email.value.trim();
    const valor = parseFloat(donationForm.valor.value);

    // validação simples
    if (!nome || !email || isNaN(valor) || valor <= 0) {
      alert('Preencha corretamente os campos obrigatórios.');
      return;
    }

    // simula envio — em produção aqui seria uma chamada fetch() para sua API
    alert(`Obrigado, ${nome}! Doação simulada de R$ ${valor.toFixed(2)} recebida.`);
    donationForm.reset();
  });

  // exemplo de acessibilidade: foco visível para elementos interativos já é cuidado pelo CSS
});
