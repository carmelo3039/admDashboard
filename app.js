// Toggle Sidebar Desktop
const hamburger = document.querySelector('.toggle-btn');
const toggler = document.querySelector('#icon');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    document.querySelector('#sidebar').classList.toggle('expand');
    toggler.classList.toggle('bi-chevron-right');
    toggler.classList.toggle('bi-chevron-left');
  });
}

// Menu Mobile
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');

function toggleMobileMenu() {
  sidebar.classList.toggle('mobile-show');
  sidebarOverlay.classList.toggle('show');
  document.body.style.overflow = sidebar.classList.contains('mobile-show')
    ? 'hidden'
    : '';
}

mobileMenuBtn.addEventListener('click', toggleMobileMenu);
sidebarOverlay.addEventListener('click', toggleMobileMenu);

// Fechar menu ao clicar em um link (mobile)
document.querySelectorAll('.sidebar-link').forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 992) {
      toggleMobileMenu();
    }
  });
});

// Ajustar comportamento no resize
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (window.innerWidth > 992) {
      sidebar.classList.remove('mobile-show');
      sidebarOverlay.classList.remove('show');
      document.body.style.overflow = '';
    }
  }, 250);
});

// Navegação do Sidebar
function navigateTo(page, event) {
  event.preventDefault();

  // Remove active de todos os links
  document.querySelectorAll('.sidebar-link').forEach((link) => {
    link.classList.remove('active');
  });

  // Adiciona active ao link clicado
  event.currentTarget.classList.add('active');

  // Simula navegação
  const messages = {
    dashboard: 'Você está no Dashboard',
    users: 'Carregando página de Usuários...',
    products: 'Carregando página de Produtos...',
    sales: 'Carregando página de Vendas...',
    reports: 'Carregando página de Relatórios...',
    settings: 'Carregando Configurações...',
  };

  // Toast notification
  showToast(messages[page]);
}

// Função para mostrar detalhes dos cards
function showDetails(title, value) {
  const modalBody = document.getElementById('modalBody');
  modalBody.innerHTML = `
    <div class="text-center py-4">
      <h4>${title}</h4>
      <p class="fs-2 fw-bold text-primary">${value}</p>
      <p class="text-muted">Informações detalhadas sobre ${title.toLowerCase()}</p>
    </div>
    <hr>
    <div class="row">
      <div class="col-md-6">
        <p><strong>Mês Atual:</strong></p>
        <p class="text-success">+15% vs mês anterior</p>
      </div>
      <div class="col-md-6">
        <p><strong>Ano Atual:</strong></p>
        <p class="text-success">+28% vs ano anterior</p>
      </div>
    </div>
  `;

  const modal = new bootstrap.Modal(document.getElementById('detailsModal'));
  modal.show();
}

// Função para mostrar perfil
function showProfile() {
  const modal = new bootstrap.Modal(document.getElementById('profileModal'));
  modal.show();
}

// Função de logout
function logout() {
  if (confirm('Tem certeza que deseja sair?')) {
    showToast('Saindo do sistema...', 'warning');
    setTimeout(() => {
      alert('Logout realizado com sucesso!');
    }, 1000);
  }
}

// Toast notification
function showToast(message, type = 'success') {
  // Cria o toast dinamicamente
  const toastContainer = document.createElement('div');
  toastContainer.style.position = 'fixed';
  toastContainer.style.top = '20px';
  toastContainer.style.right = '20px';
  toastContainer.style.zIndex = '9999';

  const bgColor =
    type === 'success' ? '#1cc88a' : type === 'warning' ? '#f6c23e' : '#4e73df';

  toastContainer.innerHTML = `
    <div class="alert alert-dismissible fade show" style="background: ${bgColor}; color: white; border: none; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
      <i class="bi bi-check-circle-fill me-2"></i>
      ${message}
      <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert"></button>
    </div>
  `;

  document.body.appendChild(toastContainer);

  // Remove após 3 segundos
  setTimeout(() => {
    toastContainer.remove();
  }, 3000);
}

// Pesquisa funcional
document
  .querySelector('.search-bar input')
  .addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      const searchTerm = this.value;
      if (searchTerm.trim()) {
        showToast(`Pesquisando por: ${searchTerm}`, 'info');
        this.value = '';
      }
    }
  });

// Clique nas atividades recentes
document.querySelectorAll('.activity-item').forEach((item) => {
  item.style.cursor = 'pointer';
  item.addEventListener('click', function () {
    const title = this.querySelector(
      'div[style*="font-weight: 600"]',
    ).textContent;
    showToast(`Abrindo: ${title}`, 'info');
  });
});

// Sales Chart
const salesCtx = document.getElementById('salesChart').getContext('2d');
window.salesChart = new Chart(salesCtx, {
  type: 'line',
  data: {
    labels: ['Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov'],
    datasets: [
      {
        label: 'Vendas',
        data: [12000, 19000, 15000, 25000, 22000, 30000],
        borderColor: '#4e73df',
        backgroundColor: 'rgba(78, 115, 223, 0.1)',
        tension: 0.4,
        fill: true,
        borderWidth: 2,
        pointRadius: window.innerWidth <= 576 ? 2 : 3,
        pointHoverRadius: window.innerWidth <= 576 ? 4 : 5,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        padding: 12,
        titleFont: { size: window.innerWidth <= 576 ? 12 : 14 },
        bodyFont: { size: window.innerWidth <= 576 ? 11 : 13 },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => 'R$ ' + value / 1000 + 'k',
          font: { size: window.innerWidth <= 576 ? 10 : 12 },
        },
        grid: {
          display: true,
          drawBorder: false,
        },
      },
      x: {
        ticks: {
          font: { size: window.innerWidth <= 576 ? 10 : 12 },
        },
        grid: {
          display: false,
        },
      },
    },
  },
});

// Category Chart
const categoryCtx = document.getElementById('categoryChart').getContext('2d');
window.categoryChart = new Chart(categoryCtx, {
  type: 'doughnut',
  data: {
    labels: ['Eletrônicos', 'Roupas', 'Alimentos', 'Livros'],
    datasets: [
      {
        data: [35, 25, 20, 20],
        backgroundColor: ['#4e73df', '#1cc88a', '#f6c23e', '#e74a3b'],
        borderWidth: 0,
        hoverOffset: 10,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    cutout: window.innerWidth <= 576 ? '60%' : '65%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          boxWidth: window.innerWidth <= 576 ? 12 : 15,
          padding: window.innerWidth <= 576 ? 10 : 15,
          font: {
            size: window.innerWidth <= 576 ? 10 : 12,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        padding: 12,
        titleFont: { size: window.innerWidth <= 576 ? 12 : 14 },
        bodyFont: { size: window.innerWidth <= 576 ? 11 : 13 },
        callbacks: {
          label: function (context) {
            return context.label + ': ' + context.parsed + '%';
          },
        },
      },
    },
  },
});

// Atualizar gráficos ao redimensionar
let resizeChartTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeChartTimer);
  resizeChartTimer = setTimeout(() => {
    // Atualizar configurações responsivas
    const isMobile = window.innerWidth <= 576;

    // Sales Chart
    window.salesChart.options.plugins.tooltip.titleFont.size = isMobile
      ? 12
      : 14;
    window.salesChart.options.plugins.tooltip.bodyFont.size = isMobile
      ? 11
      : 13;
    window.salesChart.options.scales.x.ticks.font.size = isMobile ? 10 : 12;
    window.salesChart.options.scales.y.ticks.font.size = isMobile ? 10 : 12;
    window.salesChart.data.datasets[0].pointRadius = isMobile ? 2 : 3;
    window.salesChart.data.datasets[0].pointHoverRadius = isMobile ? 4 : 5;
    window.salesChart.update();

    // Category Chart
    window.categoryChart.options.cutout = isMobile ? '60%' : '65%';
    window.categoryChart.options.plugins.legend.labels.boxWidth = isMobile
      ? 12
      : 15;
    window.categoryChart.options.plugins.legend.labels.padding = isMobile
      ? 10
      : 15;
    window.categoryChart.options.plugins.legend.labels.font.size = isMobile
      ? 10
      : 12;
    window.categoryChart.options.plugins.tooltip.titleFont.size = isMobile
      ? 12
      : 14;
    window.categoryChart.options.plugins.tooltip.bodyFont.size = isMobile
      ? 11
      : 13;
    window.categoryChart.update();
  }, 250);
});
