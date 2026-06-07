/**
 * app.js
 * Controle visual da aplicação
 * Sem API
 * Sem Banco de Dados
 */

class AppPage {

  constructor() {
    this.init();
  }

  init() {

    this.loadSidebar();

    this.setupHeader();

    this.setupEventListeners();
  }

  loadSidebar() {

    const sidebar = document.getElementById("sidebar");

    if (!sidebar) return;

    sidebar.innerHTML = `
      <nav class="sidebar__nav">

        <a href="dashboard.html" class="nav-item">
          Dashboard
        </a>

        <a href="formulario.html" class="nav-item">
          Formulário
        </a>

        <a href="historico.html" class="nav-item">
          Histórico
        </a>

        <a href="equipe.html" class="nav-item">
          Equipe
        </a>

      </nav>
    `;
  }

  setupHeader() {

    const year = document.querySelector("[data-year]");

    if (year) {
      year.textContent = new Date().getFullYear();
    }
  }

  setupEventListeners() {

    const mobileToggle =
      document.querySelector("[data-sidebar-toggle]");

    if (!mobileToggle) return;

    mobileToggle.addEventListener("click", () => {

      const sidebar =
        document.getElementById("sidebar");

      if (sidebar) {
        sidebar.classList.toggle("sidebar--open");
      }

    });

  }

}

document.addEventListener("DOMContentLoaded", () => {
  new AppPage();
});