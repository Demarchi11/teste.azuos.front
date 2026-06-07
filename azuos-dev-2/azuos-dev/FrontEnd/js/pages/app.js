/**
 * app.js
 *
 * Responsável por:
 * - Carregar a sidebar
 * - Marcar página ativa
 * - Controlar abertura da sidebar no mobile
 * - Atualizar ano do rodapé
 */

class AppPage {
  constructor() {
    this.initCommon();
  }

  /**
   * Inicialização geral
   */
  initCommon() {
    try {
      this.loadSidebar();
      this.setupHeader();
      this.setupEventListeners();
    } catch (error) {
      console.error("Erro ao inicializar página:", error);
    }
  }

  /**
   * Cria sidebar estática
   */
  loadSidebar() {
    const sidebar = document.getElementById("sidebar");

    if (!sidebar) return;

    /*
     * Usuário fictício apenas para exibição visual.
     * Pode alterar depois quando quiser.
     */
    const user = {
      nome: "Visitante",
      lider: true
    };

    let html = `
      <div class="sidebar__brand">
        <a class="brand brand--compact" href="dashboard.html">
          <img src="../assets/icons/icon.png" alt="Azuos">
          <span class="brand__text">Azuos</span>
        </a>
      </div>

      <nav class="sidebar__nav" aria-label="Principal">

        <a href="dashboard.html" class="nav-item" data-page="dashboard">
          <i class="fa-solid fa-chart-line"></i>
          <span>Dashboard</span>
        </a>

        <a href="formulario.html" class="nav-item" data-page="formulario">
          <i class="fa-solid fa-clipboard-list"></i>
          <span>Formulário</span>
        </a>

        <a href="historico.html" class="nav-item" data-page="historico">
          <i class="fa-solid fa-history"></i>
          <span>Histórico</span>
        </a>

        <a href="ranking.html" class="nav-item" data-page="ranking">
          <i class="fa-solid fa-trophy"></i>
          <span>Ranking</span>
        </a>

        <a href="relatorios.html" class="nav-item" data-page="relatorios">
          <i class="fa-solid fa-file-lines"></i>
          <span>Relatórios</span>
        </a>
    `;

    /*
     * Exibe opções de liderança.
     * Basta trocar lider para false se desejar ocultar.
     */
    if (user.lider) {
      html += `
        <hr class="sidebar__divider">

        <p class="sidebar__label">
          Liderança
        </p>

        <a href="equipe.html" class="nav-item" data-page="equipe">
          <i class="fa-solid fa-users"></i>
          <span>Equipe</span>
        </a>

        <a href="trilhas.html" class="nav-item" data-page="trilhas">
          <i class="fa-solid fa-graduation-cap"></i>
          <span>Trilhas</span>
        </a>
      `;
    }

    html += `
        <hr class="sidebar__divider">

        <a href="configuracoes.html" class="nav-item" data-page="configuracoes">
          <i class="fa-solid fa-gear"></i>
          <span>Configurações</span>
        </a>

        <a href="notificacoes.html" class="nav-item" data-page="notificacoes">
          <i class="fa-solid fa-bell"></i>
          <span>Notificações</span>
        </a>

      </nav>

      <div class="sidebar__footer">

        <div class="user-card">

          <div class="user-card__avatar">
            ${user.nome.charAt(0).toUpperCase()}
          </div>

          <div class="user-card__info">
            <p class="user-card__name">${user.nome}</p>
            <p class="user-card__role">
              ${user.lider ? "Líder" : "Membro"}
            </p>
          </div>

          <button
            class="user-card__logout"
            type="button"
            data-logout
            aria-label="Sair"
          >
            <i class="fa-solid fa-right-from-bracket"></i>
          </button>

        </div>

      </div>
    `;

    sidebar.innerHTML = html;

    this.markActivePage();
  }

  /**
   * Descobre página atual
   */
  getCurrentPage() {
    const pageFile = document.body.dataset.pageFile || "";

    return pageFile.replace(".html", "");
  }

  /**
   * Marca item ativo da sidebar
   */
  markActivePage() {
    const sidebar = document.getElementById("sidebar");

    if (!sidebar) return;

    const currentPage = this.getCurrentPage();

    const activeLink =
      sidebar.querySelector(`[data-page="${currentPage}"]`);

    if (activeLink) {
      activeLink.classList.add("is-active");
    }
  }

  /**
   * Atualiza ano automaticamente
   */
  setupHeader() {
    const year = document.querySelector("[data-year]");

    if (year) {
      year.textContent = new Date().getFullYear();
    }
  }

  /**
   * Eventos da interface
   */
  setupEventListeners() {

    /*
     * Botão mobile
     */
    const mobileToggle =
      document.querySelector("[data-sidebar-toggle]");

    if (mobileToggle) {
      mobileToggle.addEventListener("click", () => {

        const sidebar =
          document.getElementById("sidebar");

        if (sidebar) {
          sidebar.classList.toggle("sidebar--open");
        }
      });
    }

    /*
     * Clique fora da sidebar
     */
    const overlay =
      document.getElementById("overlay");

    if (overlay) {
      overlay.addEventListener("click", () => {

        const sidebar =
          document.getElementById("sidebar");

        if (sidebar) {
          sidebar.classList.remove("sidebar--open");
        }
      });
    }

    /*
     * Logout visual
     * Apenas redireciona.
     */
    document.addEventListener("click", (event) => {

      const logoutButton =
        event.target.closest("[data-logout]");

      if (!logoutButton) return;

      const confirmLogout =
        confirm("Deseja sair da aplicação?");

      if (!confirmLogout) return;

      window.location.href = "login.html";
    });
  }
}

/*
 * Inicialização
 */
document.addEventListener("DOMContentLoaded", () => {
  new AppPage();
});

