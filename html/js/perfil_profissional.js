/* =========================================================
   MANUT&OBRAS
   PERFIL PROFISSIONAL - MVP PROFISSIONAL

   ARQUITETURA:
   - Factory Method
   - Facade
   - Service Layer
   - Helpers
   - Renderização dinâmica
   - UI/UX acessível
   - Preparado para API/backend
========================================================= */

'use strict';

/* =========================================================
   MOCK DATABASE
========================================================= */

const MockDatabase = {

    currentUser: {
        id: 1,
        role: 'profissional',
        authenticated: true
    },

    posts: [
        {
            id: 1,
            ownerId: 1,
            ownerName: 'Paulo Silva',
            ownerAvatar: '/html/Img/Paulo_profissional.png',
            createdAt: 'Hoje',
            content: 'Instalação elétrica finalizada com segurança e qualidade ⚡',
            media: '/html/Img/Estagiario_quadro.png',
            mediaType: 'image'
        }
    ],

    reviews: [
        {
            id: 1,
            clientName: 'Anna Paula',
            clientAvatar: '/html/Img/Cliente_feminino.png',
            rating: 5,
            content: 'Excelente atendimento e muita pontualidade.',

            response: {
                id: 1,
                ownerName: 'Paulo Silva',
                ownerAvatar: '/html/Img/Paulo_profissional.png',
                content: 'Muito obrigado pela confiança no serviço.'
            }
        },

        {
            id: 2,
            clientName: 'Edson Prado',
            clientAvatar: '/html/Img/Edson_Prado.png',
            rating: 4,
            content: 'Serviço muito bem executado e com ótimo acabamento.',
            response: null
        }
    ]
};

/* =========================================================
   HELPERS
========================================================= */

const Helpers = {

    generateId() {

        return Date.now();
    },

    sanitize(text) {

        const div = document.createElement('div');

        div.textContent = text;

        return div.innerHTML;
    },

    createElement(tag, className = '') {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        return element;
    },

    createStars(rating) {

        const total = 5;

        let stars = '';

        for (let i = 1; i <= total; i++) {

            stars += i <= rating
                ? '⭐'
                : '☆';
        }

        return stars;
    }
};

/* =========================================================
   UI / ACESSIBILIDADE
========================================================= */

class AccessibilityUI {

    static announce(message) {

        const region =
            document.getElementById('live-region');

        if (!region) {
            return;
        }

        region.textContent = '';

        setTimeout(() => {

            region.textContent = message;

        }, 100);
    }

    static toast(message, type = 'success') {

        const container =
            document.getElementById('toast-container');

        if (!container) {
            return;
        }

        const toast =
            document.createElement('div');

        toast.className = `toast toast-${type}`;

        toast.setAttribute(
            'role',
            'alert'
        );

        toast.textContent = message;

        container.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        setTimeout(() => {

            toast.classList.remove('show');

            setTimeout(() => {

                toast.remove();

            }, 300);

        }, 3000);
    }
}

/* =========================================================
   API SERVICE
========================================================= */

class ApiService {

    static async createPost(payload) {

        return new Promise((resolve) => {

            setTimeout(() => {

                MockDatabase.posts.unshift(payload);

                resolve(payload);

            }, 300);
        });
    }

    static async deletePost(postId) {

        return new Promise((resolve) => {

            setTimeout(() => {

                MockDatabase.posts =
                    MockDatabase.posts.filter(
                        post => post.id !== postId
                    );

                resolve(true);

            }, 300);
        });
    }

    static async createReviewResponse(
        reviewId,
        payload
    ) {

        return new Promise((resolve) => {

            setTimeout(() => {

                const review =
                    MockDatabase.reviews.find(
                        item => item.id === reviewId
                    );

                if (review) {
                    review.response = payload;
                }

                resolve(review);

            }, 300);
        });
    }

    static async deleteReviewResponse(
        reviewId
    ) {

        return new Promise((resolve) => {

            setTimeout(() => {

                const review =
                    MockDatabase.reviews.find(
                        item => item.id === reviewId
                    );

                if (review) {
                    review.response = null;
                }

                resolve(true);

            }, 300);
        });
    }

    static async deleteReview(reviewId) {

        return new Promise((resolve) => {

            setTimeout(() => {

                MockDatabase.reviews =
                    MockDatabase.reviews.filter(
                        review => review.id !== reviewId
                    );

                resolve(true);

            }, 300);
        });
    }
}

/* =========================================================
   FACTORY METHOD
========================================================= */

class ComponentFactory {

    static createPost(postData) {

        const article =
            Helpers.createElement(
                'article',
                'post fade-in'
            );

        article.dataset.postId = postData.id;

        article.setAttribute(
            'tabindex',
            '0'
        );

        article.innerHTML = `
            <header class="header-post">

                <div class="usuario-post">

                    <img
                        src="${postData.ownerAvatar}"
                        alt="Foto do profissional ${Helpers.sanitize(postData.ownerName)}"
                        width="46"
                        height="46">

                    <div>

                        <h3 class="nome-post">
                            ${Helpers.sanitize(postData.ownerName)}
                        </h3>

                        <p class="tempo-postagem">
                            ${Helpers.sanitize(postData.createdAt)}
                        </p>

                    </div>

                </div>

                <button
                    type="button"
                    class="btn-excluir-post"
                    data-action="excluir-post"
                    aria-label="Excluir publicação">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true">

                        <path d="M3 6h18"></path>
                        <path d="M8 6V4h8v2"></path>
                        <path d="M19 6l-1 14H6L5 6"></path>
                        <path d="M10 11v6"></path>
                        <path d="M14 11v6"></path>

                    </svg>

                </button>

            </header>

            <p class="conteudo-post">
                ${Helpers.sanitize(postData.content)}
            </p>
        `;

        if (
            postData.media &&
            postData.mediaType === 'image'
        ) {

            const figure =
                document.createElement('figure');

            figure.innerHTML = `
                <img
                    src="${postData.media}"
                    alt="Imagem da publicação">
            `;

            article.appendChild(figure);
        }

        return article;
    }

    static createReview(reviewData) {

        const article =
            Helpers.createElement(
                'article',
                'avaliacao-post fade-in'
            );

        article.dataset.reviewId = reviewData.id;

        article.setAttribute(
            'tabindex',
            '0'
        );

        article.innerHTML = `
            <img
                src="${reviewData.clientAvatar}"
                alt="Foto do cliente ${Helpers.sanitize(reviewData.clientName)}"
                width="60"
                height="60">

            <div class="coment-post">

                <div class="cabecalho-avaliacao">

                    <h3 class="usuario-cliente">
                        ${Helpers.sanitize(reviewData.clientName)}
                    </h3>

                    <div class="acoes-avaliacao">

                        <p
                            class="nota-avaliacao"
                            aria-label="Avaliação ${reviewData.rating} estrelas">

                            ${Helpers.createStars(reviewData.rating)}

                        </p>

                        <button
                            type="button"
                            class="btn-toggle-resposta"
                            data-action="toggle-resposta"
                            aria-expanded="false"
                            aria-controls="resposta-box-${reviewData.id}"
                            aria-label="Responder avaliação">

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true">

                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>

                            </svg>

                        </button>

                    </div>

                </div>

                <p class="cliente">
                    Cliente
                </p>

                <p>
                    ${Helpers.sanitize(reviewData.content)}
                </p>

                <button
                    type="button"
                    class="btn-excluir-avaliacao"
                    data-action="excluir-avaliacao"
                    aria-label="Excluir avaliação">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true">

                        <path d="M3 6h18"></path>
                        <path d="M8 6V4h8v2"></path>
                        <path d="M19 6l-1 14H6L5 6"></path>
                        <path d="M10 11v6"></path>
                        <path d="M14 11v6"></path>

                    </svg>

                </button>

                <div
                    id="resposta-box-${reviewData.id}"
                    class="box-interacao-resposta"
                    hidden>

                    <form
                        class="form-resposta-avaliacao">

                        <textarea
                            class="textarea-resposta"
                            rows="4"
                            maxlength="300"
                            placeholder="Escreva uma resposta profissional..."></textarea>

                        <div class="acoes-resposta">

                            <button
                                type="submit"
                                class="btn-enviar-resposta">

                                Enviar resposta

                            </button>

                        </div>

                    </form>

                </div>

            </div>
        `;

        if (reviewData.response) {

            const responseElement =
                ComponentFactory.createResponse(
                    reviewData.response,
                    reviewData.id
                );

            article
                .querySelector('.coment-post')
                .appendChild(responseElement);
        }

        return article;
    }

    static createResponse(responseData) {

        const response =
            Helpers.createElement(
                'div',
                'resposta-profissional fade-in'
            );

        response.innerHTML = `
            <img
                class="resposta-imagem-profissional"
                src="${responseData.ownerAvatar}"
                alt="Foto do profissional ${Helpers.sanitize(responseData.ownerName)}"
                width="60"
                height="60">

            <div class="conteudo-resposta">

                <div class="topo-resposta">

                    <strong>
                        Resposta do profissional:
                    </strong>

                    <button
                        type="button"
                        class="btn-excluir-resposta"
                        data-action="excluir-resposta"
                        aria-label="Excluir resposta">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true">

                            <path d="M3 6h18"></path>
                            <path d="M8 6V4h8v2"></path>
                            <path d="M19 6l-1 14H6L5 6"></path>
                            <path d="M10 11v6"></path>
                            <path d="M14 11v6"></path>

                        </svg>

                    </button>

                </div>

                <p>
                    ${Helpers.sanitize(responseData.content)}
                </p>

            </div>
        `;

        return response;
    }
}

/* =========================================================
   FACADE
========================================================= */

class ProfileFacade {

    constructor() {

        this.feedContainer =
            document.getElementById('feed-posts');

        this.reviewContainer =
            document.getElementById('lista-avaliacoes');

        this.postForm =
            document.getElementById('form-publicacao');

        this.fileInput =
            document.getElementById('midia');

        this.previewContainer =
            document.getElementById('preview-midia');
    }

    init() {

        this.renderInitialData();

        this.bindEvents();

        this.bindPreviewMedia();
    }

    renderInitialData() {

        this.renderPosts();

        this.renderReviews();
    }

    handleEditSummary() {

        const paragraph =
            document.getElementById(
                'descricao-profissional'
            );

        if (!paragraph) {
            return;
        }

        const currentText =
            paragraph.textContent.trim();

        const newText =
            prompt(
                'Edite o resumo profissional:',
                currentText
            );

        if (!newText?.trim()) {
            return;
        }

        paragraph.textContent =
            newText.trim();

        AccessibilityUI.toast(
            'Resumo atualizado.'
        );
    }

    handleEditStatus() {

        const badge =
            document.querySelector(
                '.badge-status'
            );

        if (!badge) {
            return;
        }

        const current =
            badge.dataset.status;

        const nextStatus =
            current === 'ativo'
                ? 'ocupado'
                : 'ativo';

        badge.dataset.status =
            nextStatus;

        badge.textContent =
            nextStatus === 'ativo'
                ? 'Ativo'
                : 'Ocupado';

        AccessibilityUI.toast(
            'Status atualizado.'
        );
    }

    handleCreateReview() {

        const reviewText =
            prompt(
                'Digite sua avaliação:'
            );

        if (!reviewText?.trim()) {
            return;
        }

        const payload = {

            id: Helpers.generateId(),

            clientName: 'Novo Cliente',

            clientAvatar:
                '/html/Img/Cliente_masculino.png',

            rating: 5,

            content: reviewText.trim(),

            response: null
        };

        MockDatabase.reviews.unshift(
            payload
        );

        this.renderReviews();

        AccessibilityUI.toast(
            'Avaliação enviada.'
        );
    }

    renderPosts() {

        this.feedContainer.innerHTML = '';

        MockDatabase.posts.forEach(post => {

            const postElement =
                ComponentFactory.createPost(post);

            this.feedContainer.appendChild(
                postElement
            );
        });
    }

    renderReviews() {

        this.reviewContainer.innerHTML = '';

        MockDatabase.reviews.forEach(review => {

            const reviewElement =
                ComponentFactory.createReview(review);

            this.reviewContainer.appendChild(
                reviewElement
            );
        });
    }

    bindEvents() {

        this.postForm?.addEventListener(
            'submit',
            this.handleCreatePost.bind(this)
        );

        document.addEventListener(
            'click',
            this.handleGlobalClick.bind(this)
        );

        document.addEventListener(
            'submit',
            this.handleGlobalSubmit.bind(this)
        );
    }

    bindPreviewMedia() {

        if (!this.fileInput) {
            return;
        }

        this.fileInput.addEventListener(
            'change',
            (event) => {

                const file =
                    event.target.files[0];

                if (!file) {

                    this.previewContainer.hidden = true;

                    return;
                }

                const fileURL =
                    URL.createObjectURL(file);

                this.previewContainer.hidden = false;

                this.previewContainer.innerHTML = `
                    <img
                        src="${fileURL}"
                        alt="Preview da imagem">
                `;
            }
        );
    }

    async handleCreatePost(event) {

        event.preventDefault();

        const textarea =
            document.getElementById('post');

        const content =
            textarea.value.trim();

        if (!content) {

            AccessibilityUI.toast(
                'Digite algo antes de publicar.',
                'error'
            );

            return;
        }

        const file =
            this.fileInput?.files[0] || null;

        let media = null;

        let mediaType = null;

        if (file) {

            media = URL.createObjectURL(file);

            mediaType =
                file.type.startsWith('video/')
                    ? 'video'
                    : 'image';
        }

        const payload = {

            id: Helpers.generateId(),

            ownerId: 1,

            ownerName: 'Paulo Silva',

            ownerAvatar:
                '/html/Img/Paulo_profissional.png',

            createdAt: 'Agora',

            content,

            media,

            mediaType
        };

        await ApiService.createPost(
            payload
        );

        this.renderPosts();

        textarea.value = '';

        this.fileInput.value = '';

        this.previewContainer.hidden = true;

        AccessibilityUI.toast(
            'Publicação criada.'
        );
    }

    async handleGlobalClick(event) {

        const actionElement =
            event.target.closest('[data-action]');

        if (!actionElement) {
            return;
        }

        const action =
            actionElement.dataset.action;

        switch (action) {

            case 'toggle-menu':

                this.toggleMenu(actionElement);

                break;

            case 'toggle-resposta':

                this.toggleResponse(
                    actionElement
                );

                break;

            case 'excluir-post':

                await this.deletePost(
                    actionElement
                );

                break;

            case 'excluir-resposta':

                await this.deleteResponse(
                    actionElement
                );

                break;

            case 'excluir-avaliacao':

                await this.deleteReview(
                    actionElement
                );

                break;

            case 'editar-status':

                this.handleEditStatus();

                break;

            case 'editar-resumo':

                this.handleEditSummary();

                break;

            case 'abrir-modal-avaliacao':

                this.handleCreateReview();

                break;
        }
    }

    async handleGlobalSubmit(event) {

        const form =
            event.target.closest(
                '.form-resposta-avaliacao'
            );

        if (!form) {
            return;
        }

        event.preventDefault();

        const reviewElement =
            form.closest('.avaliacao-post');

        const reviewId =
            Number(
                reviewElement.dataset.reviewId
            );

        const textarea =
            form.querySelector(
                '.textarea-resposta'
            );

        const content =
            textarea.value.trim();

        if (!content) {

            AccessibilityUI.toast(
                'Digite uma resposta.',
                'error'
            );

            return;
        }

        const payload = {

            id: Helpers.generateId(),

            ownerName: 'Paulo Silva',

            ownerAvatar:
                '/html/Img/Paulo_profissional.png',

            content
        };

        await ApiService.createReviewResponse(
            reviewId,
            payload
        );

        this.renderReviews();

        AccessibilityUI.toast(
            'Resposta enviada.'
        );
    }

    toggleMenu(button) {

        const menu =
            document.getElementById(
                'menu-dropdown'
            );

        const expanded =
            button.getAttribute(
                'aria-expanded'
            ) === 'true';

        button.setAttribute(
            'aria-expanded',
            String(!expanded)
        );

        menu.hidden = expanded;
    }

    toggleResponse(button) {

        const reviewElement =
            button.closest(
                '.avaliacao-post'
            );

        const interactionBox =
            reviewElement.querySelector(
                '.box-interacao-resposta'
            );

        const expanded =
            button.getAttribute(
                'aria-expanded'
            ) === 'true';

        interactionBox.hidden = expanded;

        button.setAttribute(
            'aria-expanded',
            String(!expanded)
        );
    }

    async deletePost(button) {

        const postElement =
            button.closest('[data-post-id]')

        const postId =
            Number(
                postElement.dataset.postId
            );

        await ApiService.deletePost(
            postId
        );

        this.renderPosts();

        AccessibilityUI.toast(
            'Publicação removida.'
        );
    }

    async deleteResponse(button) {

        const reviewElement =
            button.closest(
                '.avaliacao-post'
            );

        const reviewId =
            Number(
                reviewElement.dataset.reviewId
            );

        await ApiService.deleteReviewResponse(
            reviewId
        );

        this.renderReviews();

        AccessibilityUI.toast(
            'Resposta removida.'
        );
    }

    async deleteReview(button) {

        const reviewElement =
            button.closest(
                '.avaliacao-post'
            );

        const reviewId =
            Number(
                reviewElement.dataset.reviewId
            );

        await ApiService.deleteReview(
            reviewId
        );

        this.renderReviews();

        AccessibilityUI.toast(
            'Avaliação removida.'
        );
    }
}

/* =========================================================
   APP INIT
========================================================= */

document.addEventListener(
    'DOMContentLoaded',
    () => {

        const app =
            new ProfileFacade();

        app.init();
    }
);