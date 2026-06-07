/**
 * Página Histórico
 * Versão Local (sem API e sem Banco de Dados)
 *
 * Este arquivo apenas exibe informações fixas
 * para demonstração da interface.
 */

class HistoricoPage {

    constructor() {
        this.init();
    }

    /**
     * Inicialização da página
     */
    init() {

        const historicoExemplo = [

            {
                data: "15/06/2025",
                score: 92,
                resumo: "Excelente participação no formulário."
            },

            {
                data: "10/06/2025",
                score: 78,
                resumo: "Bom desempenho geral."
            },

            {
                data: "01/06/2025",
                score: 65,
                resumo: "Existem oportunidades de melhoria."
            }

        ];

        this.renderHistory(historicoExemplo);
        this.setupEventListeners();
    }

    /**
     * Renderiza os cards do histórico
     */
    renderHistory(history) {

        const historyContainer =
            document.getElementById("historyContainer") ||
            document.getElementById("historicoList") ||
            document.querySelector(".submissions-list");

        if (!historyContainer) {
            console.warn("Container de histórico não encontrado.");
            return;
        }

        historyContainer.innerHTML = "";

        history.forEach((item, index) => {

            const card = document.createElement("article");

            card.className = "panel submission-card";

            card.innerHTML = `

                <div class="submission-card__header">

                    <div>

                        <h3 class="submission-card__title">
                            Submissão #${history.length - index}
                        </h3>

                        <p class="submission-card__date">
                            📅 ${item.data}
                        </p>

                    </div>

                    <div class="submission-card__status">

                        <div class="score-badge">
                            ${item.score}
                        </div>

                    </div>

                </div>

                <div class="submission-card__content">

                    <p>
                        ${item.resumo}
                    </p>

                </div>

                <div class="submission-card__actions">

                    <button
                        class="btn btn-secondary btn--sm"
                        data-report-index="${index}">

                        Ver relatório

                    </button>

                </div>

            `;

            historyContainer.appendChild(card);
        });
    }

    /**
     * Eventos da página
     */
    setupEventListeners() {

        document.addEventListener("click", (e) => {

            const btn =
                e.target.closest("[data-report-index]");

            if (!btn) return;

            const index =
                btn.dataset.reportIndex;

            this.showReport(index);

        });
    }

    /**
     * Exibe relatório em modal simples
     */
    showReport(index) {

        const modal = document.createElement("div");

        modal.className = "modal";

        modal.innerHTML = `

            <div class="modal__content">

                <div class="modal__header">

                    <h2>Relatório Demonstrativo</h2>

                    <button
                        class="modal__close">
                        ×
                    </button>

                </div>

                <div class="modal__body">

                    <p>
                        Este relatório é apenas um exemplo visual.
                    </p>

                    <h3>Pontos Fortes</h3>

                    <ul>
                        <li>Boa comunicação</li>
                        <li>Participação ativa</li>
                        <li>Comprometimento</li>
                    </ul>

                    <h3>Pontos de Atenção</h3>

                    <ul>
                        <li>Organização de tarefas</li>
                    </ul>

                    <h3>Recomendações</h3>

                    <p>
                        Continue desenvolvendo suas competências
                        e acompanhando os treinamentos internos.
                    </p>

                </div>

            </div>

        `;

        document.body.appendChild(modal);

        modal
            .querySelector(".modal__close")
            .addEventListener("click", () => {
                modal.remove();
            });

        modal.addEventListener("click", (e) => {

            if (e.target === modal) {
                modal.remove();
            }

        });
    }
}

/**
 * Inicialização da página
 */
document.addEventListener("DOMContentLoaded", () => {

    new HistoricoPage();

});
