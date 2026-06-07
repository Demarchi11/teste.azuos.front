/**
 * ==================================================
 * PÁGINA EQUIPE
 * ==================================================
 * Versão sem API e sem banco de dados.
 *
 * Esta versão trabalha apenas com HTML,
 * CSS e JavaScript.
 *
 * Os membros são armazenados temporariamente
 * em memória enquanto a página estiver aberta.
 * ==================================================
 */

class EquipePage {

    constructor() {

        /*
         * Lista local de membros.
         *
         * Você pode deixar vazia ou adicionar
         * membros fixos para teste.
         */
        this.members = [
            {
                id: 1,
                nome: "João Silva",
                email: "joao@email.com",
                cargo: "Analista"
            },
            {
                id: 2,
                nome: "Maria Souza",
                email: "maria@email.com",
                cargo: "Desenvolvedora"
            }
        ];

        this.init();
    }

    /**
     * Inicialização da página
     */
    init() {

        this.renderTeamMembers();
        this.setupEventListeners();

    }

    /**
     * Renderiza todos os membros
     */
    renderTeamMembers() {

        const membersList =
            document.getElementById("membersList") ||
            document.querySelector(".members-list");

        if (!membersList) return;

        /*
         * Caso não existam membros
         */
        if (this.members.length === 0) {

            membersList.innerHTML = `
                <div class="empty-state">
                    <h3>Nenhum membro cadastrado</h3>
                    <p>Adicione um membro usando o formulário.</p>
                </div>
            `;

            return;
        }

        membersList.innerHTML = "";

        this.members.forEach(member => {

            const card = document.createElement("article");

            card.className = "panel member-card";

            card.innerHTML = `
            
                <div class="member-card__header">

                    <div class="member-avatar">
                        ${member.nome.charAt(0).toUpperCase()}
                    </div>

                    <div class="member-info">
                        <h3>${member.nome}</h3>
                        <p>${member.email}</p>
                        <p>Cargo: ${member.cargo}</p>
                    </div>

                </div>

                <div class="member-card__actions">

                    <button
                        class="btn btn-secondary"
                        data-view-member="${member.id}">
                        Ver detalhes
                    </button>

                    <button
                        class="btn btn-danger"
                        data-delete-member="${member.id}">
                        Remover
                    </button>

                </div>
            `;

            membersList.appendChild(card);

        });

    }

    /**
     * Configura eventos da página
     */
    setupEventListeners() {

        /*
         * Formulário de cadastro
         */
        const form = document.getElementById("addMemberForm");

        if (form) {

            form.addEventListener("submit", (event) => {
                this.handleAddMember(event);
            });

        }

        /*
         * Botões da lista
         */
        document.addEventListener("click", (event) => {

            const viewBtn =
                event.target.closest("[data-view-member]");

            const deleteBtn =
                event.target.closest("[data-delete-member]");

            if (viewBtn) {

                const id = Number(
                    viewBtn.dataset.viewMember
                );

                this.viewMemberDetails(id);

            }

            if (deleteBtn) {

                const id = Number(
                    deleteBtn.dataset.deleteMember
                );

                this.deleteMember(id);

            }

        });

    }

    /**
     * Adiciona novo membro
     */
    handleAddMember(event) {

        event.preventDefault();

        const nome =
            document.getElementById("memberName")?.value || "";

        const email =
            document.getElementById("memberEmail")?.value || "";

        const cargo =
            document.getElementById("memberRole")?.value || "";

        if (!nome || !email) {

            alert("Preencha nome e e-mail.");

            return;
        }

        const novoMembro = {

            id: Date.now(),

            nome,

            email,

            cargo

        };

        this.members.push(novoMembro);

        this.renderTeamMembers();

        event.target.reset();

        alert("Membro adicionado com sucesso!");

    }

    /**
     * Exibe detalhes do membro
     */
    viewMemberDetails(memberId) {

        const member = this.members.find(
            m => m.id === memberId
        );

        if (!member) return;

        const modal = document.createElement("div");

        modal.className = "modal";

        modal.innerHTML = `
        
            <div class="modal__content">

                <div class="modal__header">

                    <h2>Detalhes do Membro</h2>

                    <button class="modal__close">
                        ×
                    </button>

                </div>

                <div class="modal__body">

                    <p>
                        <strong>Nome:</strong>
                        ${member.nome}
                    </p>

                    <p>
                        <strong>Email:</strong>
                        ${member.email}
                    </p>

                    <p>
                        <strong>Cargo:</strong>
                        ${member.cargo}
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

    }

    /**
     * Remove membro
     */
    deleteMember(memberId) {

        const confirmar = confirm(
            "Deseja remover este membro?"
        );

        if (!confirmar) return;

        this.members = this.members.filter(
            member => member.id !== memberId
        );

        this.renderTeamMembers();

    }

}

/**
 * Inicialização da página
 */
document.addEventListener("DOMContentLoaded", () => {

    new EquipePage();

});
