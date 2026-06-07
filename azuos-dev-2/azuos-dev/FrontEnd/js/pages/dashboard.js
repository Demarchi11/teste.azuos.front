/**
 * dashboard.js
 *
 * Dashboard totalmente independente de API.
 * Os dados são simulados localmente.
 *
 * Mantém:
 * - Saudação dinâmica
 * - Métricas
 * - Score circular
 * - Feedback visual
 * - Tags
 * - Compatibilidade com HTML e CSS atuais
 */

class DashboardPage {
  constructor() {
    this.init();
  }

  /**
   * Inicialização
   */
  init() {
    try {

      /*
       * Dados simulados.
       * Você pode alterar livremente.
       */
      const data = {
        user: {
          nome: "Visitante"
        },

        totalSubmissions: 12,
        pendingAnalysis: 3,
        completedAnalysis: 9,
        teamCount: 5,
        latestScore: 85
      };

      this.renderGreeting(data.user);
      this.renderMetrics(data);
      this.renderHeroSection(data);

    } catch (error) {
      console.error("Erro ao carregar dashboard:", error);
      this.showError("Erro ao carregar painel.");
    }
  }

  /**
   * Saudação dinâmica baseada no horário
   */
  renderGreeting(user) {

    const greetMsg =
      document.getElementById("greetMsg");

    if (!greetMsg) return;

    const hour = new Date().getHours();

    let greeting = "Olá";

    if (hour < 12) {
      greeting = "Bom dia";
    } else if (hour < 18) {
      greeting = "Boa tarde";
    } else {
      greeting = "Boa noite";
    }

    greetMsg.textContent =
      `${greeting}, ${user.nome}! Bem-vindo(a) ao painel operacional.`;
  }

  /**
   * Atualiza os cards de métricas
   */
  renderMetrics(data) {

    const metricSubmissions =
      document.getElementById("metricSubmissions");

    const metricSubmissionsMeta =
      document.getElementById("metricSubmissionsMeta");

    const metricPending =
      document.getElementById("metricPending");

    const metricPendingMeta =
      document.getElementById("metricPendingMeta");

    const metricCompleted =
      document.getElementById("metricCompleted");

    const metricCompletedMeta =
      document.getElementById("metricCompletedMeta");

    const metricTeam =
      document.getElementById("metricTeam");

    const metricTeamLabel =
      document.getElementById("metricTeamLabel");

    if (metricSubmissions) {
      metricSubmissions.textContent =
        data.totalSubmissions;
    }

    if (metricSubmissionsMeta) {
      metricSubmissionsMeta.textContent =
        `${data.totalSubmissions} formulários enviados`;
    }

    if (metricPending) {
      metricPending.textContent =
        data.pendingAnalysis;
    }

    if (metricPendingMeta) {
      metricPendingMeta.textContent =
        `${data.pendingAnalysis} aguardando análise`;
    }

    if (metricCompleted) {
      metricCompleted.textContent =
        data.completedAnalysis;
    }

    if (metricCompletedMeta) {
      metricCompletedMeta.textContent =
        `${data.completedAnalysis} concluídas`;
    }

    if (metricTeam) {
      metricTeam.textContent =
        data.teamCount;
    }

    if (metricTeamLabel) {
      metricTeamLabel.textContent =
        `${data.teamCount} membros`;
    }
  }

  /**
   * Atualiza área principal do dashboard
   */
  renderHeroSection(data) {

    const scoreNum =
      document.getElementById("scoreNum");

    const ringFill =
      document.getElementById("ringFill");

    const heroTitle =
      document.getElementById("dashboardHeroTitle");

    const heroDesc =
      document.getElementById("dashboardHeroDesc");

    const dashboardTags =
      document.getElementById("dashboardTags");

    if (data.latestScore === null) return;

    /*
     * Calcula preenchimento do círculo SVG
     */
    const circumference =
      2 * Math.PI * 55;

    const offset =
      circumference -
      (data.latestScore / 100) * circumference;

    if (scoreNum) {
      scoreNum.textContent =
        data.latestScore;
    }

    if (ringFill) {

      ringFill.style.strokeDashoffset =
        offset;

      /*
       * Classe visual baseada na pontuação
       */
      ringFill.classList.add(
        UIUtils.getScoreClass(data.latestScore)
      );
    }

    if (heroTitle) {
      heroTitle.textContent =
        this.getScoreFeedback(data.latestScore);
    }

    if (heroDesc) {
      heroDesc.textContent =
        "Última avaliação registrada no sistema.";
    }

    if (dashboardTags) {
      dashboardTags.innerHTML =
        this.getScoreTags(data.latestScore);
    }
  }

  /**
   * Texto de feedback
   */
  getScoreFeedback(score) {

    if (score >= 80) {
      return "Excelente desempenho!";
    }

    if (score >= 60) {
      return "Bom trabalho!";
    }

    if (score >= 40) {
      return "Continue evoluindo!";
    }

    return "Há oportunidades de melhoria.";
  }

  /**
   * Badges de feedback
   */
  getScoreTags(score) {

    let tags = "";

    if (score >= 80) {

      tags += `
        <span class="badge badge--success">
          Liderança ética
        </span>
      `;

      tags += `
        <span class="badge badge--success">
          Inclusivo
        </span>
      `;

    } else if (score >= 60) {

      tags += `
        <span class="badge badge--accent">
          Bom percurso
        </span>
      `;

      tags += `
        <span class="badge badge--accent">
          Crescimento contínuo
        </span>
      `;

    } else {

      tags += `
        <span class="badge badge--dark">
          Desenvolvimento recomendado
        </span>
      `;

      tags += `
        <span class="badge badge--dark">
          Capacitação sugerida
        </span>
      `;
    }

    return tags;
  }

  /**
   * Banner simples de erro
   */
  showError(message) {

    const alert =
      document.createElement("div");

    alert.className =
      "error-banner";

    alert.innerHTML = `
      <i class="fa-solid fa-circle-exclamation"></i>
      <span>${message}</span>
    `;

    document.body.prepend(alert);
  }
}

/**
 * Inicialização
 */
document.addEventListener(
  "DOMContentLoaded",
  () => {
    new DashboardPage();
  }
);