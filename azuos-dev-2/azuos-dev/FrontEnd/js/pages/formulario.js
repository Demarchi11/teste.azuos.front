/**
 * Página Formulário
 * Versão Local (sem API e sem Banco de Dados)
 *
 * Salva respostas apenas no navegador utilizando localStorage.
 */

class FormularioPage {

    constructor() {

        // Índice da pergunta atual
        this.currentQuestion = 0;

        // Perguntas locais
        this.questions = [

            {
                id: 1,
                pergunta: "Como você avalia o ambiente de trabalho da empresa?"
            },

            {
                id: 2,
                pergunta: "Você se sente respeitado pela equipe?"
            },

            {
                id: 3,
                pergunta: "A comunicação interna é eficiente?"
            },

            {
                id: 4,
                pergunta: "Você recomendaria esta empresa para outras pessoas?"
            }

        ];

        // Respostas
        this.answers = {};

        this.init();
    }

    /**
     * Inicialização
     */
    init() {

        this.loadDraft();

        this.renderQuestion();

        this.updateProgress();

        this.setupEvents();
    }

    /**
     * Renderiza pergunta atual
     */
    renderQuestion() {

        const questionTitle =
            document.getElementById("questionTitle");

        const answersList =
            document.getElementById("answersList");

        if (!questionTitle || !answersList) return;

        const question =
            this.questions[this.currentQuestion];

        questionTitle.textContent =
            question.pergunta;

        answersList.innerHTML = "";

        const textarea =
            document.createElement("textarea");

        textarea.className = "question-textarea";

        textarea.placeholder =
            "Digite sua resposta aqui...";

        textarea.value =
            this.answers[question.id] || "";

        textarea.addEventListener("input", (e) => {

            this.answers[question.id] =
                e.target.value;

            this.saveDraft();

            this.updateProgress();
        });

        answersList.appendChild(textarea);

        // Atualiza contador

        const current =
            document.getElementById("currentQuestion");

        const total =
            document.getElementById("currentTotal");

        if (current)
            current.textContent =
                this.currentQuestion + 1;

        if (total)
            total.textContent =
                this.questions.length;

        // Botões

        const prev =
            document.getElementById("previousQuestion");

        const next =
            document.getElementById("nextQuestion");

        if (prev)
            prev.disabled =
                this.currentQuestion === 0;

        if (next)
            next.disabled =
                this.currentQuestion ===
                this.questions.length - 1;
    }

    /**
     * Próxima pergunta
     */
    nextQuestion() {

        if (
            this.currentQuestion <
            this.questions.length - 1
        ) {

            this.currentQuestion++;

            this.renderQuestion();
        }
    }

    /**
     * Pergunta anterior
     */
    previousQuestion() {

        if (this.currentQuestion > 0) {

            this.currentQuestion--;

            this.renderQuestion();
        }
    }

    /**
     * Atualiza barra de progresso
     */
    updateProgress() {

        const answered =
            Object.values(this.answers)
                .filter(
                    answer =>
                        answer &&
                        answer.trim() !== ""
                ).length;

        const percentage =
            Math.round(
                (answered /
                    this.questions.length) *
                100
            );

        const progressLabel =
            document.getElementById(
                "progressLabel"
            );

        const progressBar =
            document.getElementById(
                "progressBar"
            );

        if (progressLabel)
            progressLabel.textContent =
                percentage + "%";

        if (progressBar)
            progressBar.style.width =
                percentage + "%";

        const totalQuestions =
            document.getElementById(
                "totalQuestions"
            );

        const answeredQuestions =
            document.getElementById(
                "answeredQuestions"
            );

        const pendingQuestions =
            document.getElementById(
                "pendingQuestions"
            );

        if (totalQuestions)
            totalQuestions.textContent =
                this.questions.length;

        if (answeredQuestions)
            answeredQuestions.textContent =
                answered;

        if (pendingQuestions)
            pendingQuestions.textContent =
                this.questions.length -
                answered;
    }

    /**
     * Salva rascunho local
     */
    saveDraft() {

        localStorage.setItem(
            "formulario_respostas",
            JSON.stringify(this.answers)
        );
    }

    /**
     * Carrega rascunho local
     */
    loadDraft() {

        const draft =
            localStorage.getItem(
                "formulario_respostas"
            );

        if (draft) {

            this.answers =
                JSON.parse(draft);
        }
    }

    /**
     * Limpar resposta atual
     */
    clearCurrentAnswer() {

        const question =
            this.questions[this.currentQuestion];

        this.answers[question.id] = "";

        this.saveDraft();

        this.renderQuestion();

        this.updateProgress();
    }

    /**
     * Finalizar formulário
     */
    submitForm() {

        localStorage.setItem(
            "formulario_finalizado",
            JSON.stringify(this.answers)
        );

        alert(
            "Formulário enviado com sucesso!"
        );

        console.log(
            "Respostas:",
            this.answers
        );
    }

    /**
     * Eventos
     */
    setupEvents() {

        const next =
            document.getElementById(
                "nextQuestion"
            );

        const previous =
            document.getElementById(
                "previousQuestion"
            );

        const clear =
            document.getElementById(
                "clearCurrent"
            );

        const submit =
            document.getElementById(
                "submitButton"
            );

        if (next) {

            next.addEventListener(
                "click",
                () =>
                    this.nextQuestion()
            );
        }

        if (previous) {

            previous.addEventListener(
                "click",
                () =>
                    this.previousQuestion()
            );
        }

        if (clear) {

            clear.addEventListener(
                "click",
                () =>
                    this.clearCurrentAnswer()
            );
        }

        if (submit) {

            submit.addEventListener(
                "click",
                () =>
                    this.submitForm()
            );
        }
    }
}

/**
 * Inicialização
 */
document.addEventListener(
    "DOMContentLoaded",
    () => {

        new FormularioPage();
    }
);