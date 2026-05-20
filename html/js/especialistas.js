'use strict';

/* =========================================================
   MOCK DATABASE
========================================================= */

const MOCK_ESPECIALISTAS = [
    {
        id: 1,
        nome: 'Paulo Mendonça',
        profissao: 'Eletricista Predial',
        cidade: 'Recife, PE',
        categoria: 'eletricista',
        avaliacao: 5,
        foto: '/html/Img/Paulo_profissional.png',
        perfil: '/html/Perfil_Profissional.html'
    },

    {
        id: 2,
        nome: 'Anderson Souza',
        profissao: 'Encanador',
        cidade: 'Recife, PE',
        categoria: 'encanador',
        avaliacao: 4,
        foto: '/html/Img/Anderson_Souza.png',
        perfil: '/html/Perfil_Profissional.html'
    },

    {
        id: 3,
        nome: 'Carlos Henrique',
        profissao: 'Pedreiro',
        cidade: 'Olinda, PE',
        categoria: 'pedreiro',
        avaliacao: 3,
        foto: '/html/Img/Paulo_profissional.png',
        perfil: '/html/Perfil_Profissional.html'
    }
];

/* =========================================================
   DOM
========================================================= */

const DOM = {

    body:
        document.body,

    menuContainer:
        document.querySelector('.menu-container'),

    menuToggle:
        document.querySelector('#menu-toggle'),

    menuDropdown:
        document.querySelector('#menu-dropdown'),

    filtersModal:
        document.querySelector('#filters-modal'),

    filtersForm:
        document.querySelector('#filters-form'),

    especialistasContainer:
        document.querySelector('#especialistas-container'),

    cardTemplate:
        document.querySelector('#especialista-template'),

    resultsCount:
        document.querySelector('#results-count'),

    searchForm:
        document.querySelector('#form-busca'),

    searchInput:
        document.querySelector('#buscaEspecialista'),

    loadingState:
        document.querySelector('#loading-state'),

    emptyState:
        document.querySelector('#empty-state'),

    errorState:
        document.querySelector('#error-state'),

    cidadeAtual:
        document.querySelector('#cidade-atual'),

    applyFiltersButton:
        document.querySelector(
            '[data-action="aplicar-filtros"]'
        ),

    clearFiltersButton:
        document.querySelector('.btn-secondary')
};

/* =========================================================
   UTILITIES
========================================================= */

const Utils = {

    debounce(callback, delay = 300) {

        let timeout;

        return (...args) => {

            clearTimeout(timeout);

            timeout = setTimeout(() => {

                callback(...args);

            }, delay);
        };
    },

    normalize(text) {

        return text
            .toLowerCase()
            .trim();
    },

    createStars(rating) {

        const max = 5;

        return '⭐'.repeat(rating) +
            '☆'.repeat(max - rating);
    }
};

/* =========================================================
   STATE
========================================================= */

const AppState = {

    especialistas: [],

    filtros: {

        busca: '',

        categorias: [],

        avaliacao: null
    }
};

/* =========================================================
   SERVICE
========================================================= */

class EspecialistasService {

    static async getEspecialistas() {

        return new Promise((resolve) => {

            setTimeout(() => {

                resolve(MOCK_ESPECIALISTAS);

            }, 600);
        });
    }
}

/* =========================================================
   FACTORY METHOD
========================================================= */

class EspecialistaFactory {

    static create(especialista) {

        const template =
            DOM.cardTemplate.content.cloneNode(true);

        const article =
            template.querySelector('.card');

        const link =
            template.querySelector('.card-link');

        const image =
            template.querySelector('.card-img img');

        const title =
            template.querySelector('.card-title');

        const profession =
            template.querySelector('.card-profession');

        const stars =
            template.querySelector('.stars');

        const location =
            template.querySelector('.card-location span');

        /* ATTRIBUTES */

        article.dataset.especialistaId =
            especialista.id;

        article.dataset.category =
            especialista.categoria;

        article.dataset.location =
            especialista.cidade;

        article.dataset.page = '1';

        /* CONTENT */

        link.href =
            especialista.perfil;

        link.setAttribute(
            'aria-label',
            `Ver perfil de ${especialista.nome}`
        );

        image.src =
            especialista.foto;

        image.alt =
            `Foto do especialista ${especialista.nome}`;

        title.textContent =
            especialista.nome;

        profession.textContent =
            especialista.profissao;

        stars.textContent =
            Utils.createStars(especialista.avaliacao);

        location.textContent =
            especialista.cidade;

        return template;
    }
}

/* =========================================================
   UI
========================================================= */

class UI {

    static showLoading() {

        DOM.loadingState.hidden = false;
    }

    static hideLoading() {

        DOM.loadingState.hidden = true;
    }

    static showError() {

        DOM.errorState.hidden = false;
    }

    static hideError() {

        DOM.errorState.hidden = true;
    }

    static showEmpty() {

        DOM.emptyState.hidden = false;
    }

    static hideEmpty() {

        DOM.emptyState.hidden = true;
    }

    static clearCards() {

        DOM.especialistasContainer.innerHTML = '';
    }

    static updateCounter(total) {

        DOM.resultsCount.textContent =
            `${total} especialista${total !== 1 ? 's' : ''} encontrado${total !== 1 ? 's' : ''}`;
    }

    static renderCards(especialistas) {

        UI.clearCards();

        const fragment =
            document.createDocumentFragment();

        especialistas.forEach((especialista) => {

            const card =
                EspecialistaFactory.create(especialista);

            fragment.appendChild(card);
        });

        DOM.especialistasContainer.appendChild(fragment);
    }

    static openFiltersModal() {

        DOM.filtersModal.hidden = false;

        DOM.filtersModal.setAttribute(
            'aria-hidden',
            'false'
        );

        DOM.body.style.overflow = 'hidden';
    }

    static closeFiltersModal() {

        DOM.filtersModal.hidden = true;

        DOM.filtersModal.setAttribute(
            'aria-hidden',
            'true'
        );

        DOM.body.style.overflow = '';
    }
}

/* =========================================================
   AUTH CONTROLLER
========================================================= */

class AuthController {

    static logout() {

        const confirmLogout =
            window.confirm(
                'Deseja realmente sair da sua conta?'
            );

        if (!confirmLogout) return;

        try {

            localStorage.removeItem('token');

            sessionStorage.clear();

            MenuController.close();

            alert(
                'Sessão encerrada com sucesso.'
            );

            window.location.href =
                '/html/Login.html';

        } catch (error) {

            console.error(error);

            alert(
                'Não foi possível sair da conta.'
            );
        }
    }
}

/* =========================================================
   MENU CONTROLLER
========================================================= */

class MenuController {

    static init() {

        DOM.menuToggle.addEventListener(
            'click',
            MenuController.toggle
        );

        document.addEventListener(
            'click',
            MenuController.handleOutsideClick
        );

        document.addEventListener(
            'keydown',
            MenuController.handleEscape
        );
    }

    static open() {

        DOM.menuDropdown.hidden = false;

        DOM.menuToggle.setAttribute(
            'aria-expanded',
            'true'
        );

        MenuController.focusFirstItem();
    }

    static close() {

        DOM.menuDropdown.hidden = true;

        DOM.menuToggle.setAttribute(
            'aria-expanded',
            'false'
        );
    }

    static toggle(event) {

        event.stopPropagation();

        const expanded =
            DOM.menuToggle.getAttribute(
                'aria-expanded'
            ) === 'true';

        expanded
            ? MenuController.close()
            : MenuController.open();
    }

    static handleOutsideClick(event) {

        const clickedInsideMenu =
            event.target.closest('.menu-container');

        if (!clickedInsideMenu) {

            MenuController.close();
        }
    }

    static handleEscape(event) {

        if (event.key === 'Escape') {

            MenuController.close();

            UI.closeFiltersModal();
        }
    }

    static focusFirstItem() {

        const firstItem =
            DOM.menuDropdown.querySelector(
                '[role="menuitem"]'
            );

        if (firstItem) {

            firstItem.focus();
        }
    }
}

/* =========================================================
   FILTER ENGINE
========================================================= */

class FilterEngine {

    static apply() {

        const busca =
            Utils.normalize(
                AppState.filtros.busca
            );

        const categorias =
            AppState.filtros.categorias;

        const avaliacao =
            AppState.filtros.avaliacao;

        const filtrados =
            AppState.especialistas.filter((especialista) => {

                const nome =
                    Utils.normalize(
                        especialista.nome
                    );

                const profissao =
                    Utils.normalize(
                        especialista.profissao
                    );

                const matchBusca =
                    !busca ||
                    nome.includes(busca) ||
                    profissao.includes(busca);

                const matchCategoria =
                    categorias.length === 0 ||
                    categorias.includes(
                        especialista.categoria
                    );

                const matchAvaliacao =
                    !avaliacao ||
                    especialista.avaliacao >=
                    Number(avaliacao);

                return (
                    matchBusca &&
                    matchCategoria &&
                    matchAvaliacao
                );
            });

        UI.renderCards(filtrados);

        UI.updateCounter(filtrados.length);

        filtrados.length === 0
            ? UI.showEmpty()
            : UI.hideEmpty();
    }
}

/* =========================================================
   SEARCH CONTROLLER
========================================================= */

class SearchController {

    static init() {

        const handleSearch =
            Utils.debounce((event) => {

                AppState.filtros.busca =
                    event.target.value;

                FilterEngine.apply();

            }, 250);

        DOM.searchInput.addEventListener(
            'input',
            handleSearch
        );

        DOM.searchForm.addEventListener(
            'submit',
            (event) => {

                event.preventDefault();
            }
        );
    }
}

/* =========================================================
   FILTERS CONTROLLER
========================================================= */

class FiltersController {

    static init() {

        FiltersController.bindActions();
    }

    static bindActions() {

        document.addEventListener(
            'click',
            FiltersController.handleActions
        );

        DOM.applyFiltersButton.addEventListener(
            'click',
            FiltersController.applyFilters
        );

        DOM.clearFiltersButton.addEventListener(
            'click',
            FiltersController.clearFilters
        );
    }

    static handleActions(event) {

        const button =
            event.target.closest('[data-action]');

        if (!button) return;

        const action =
            button.dataset.action;

        switch (action) {

            case 'abrir-filtros':

                UI.openFiltersModal();
                break;

            case 'fechar-filtros':

                UI.closeFiltersModal();
                break;

            case 'logout':

                AuthController.logout();
                break;

            default:
                break;
        }
    }

    static applyFilters(event) {

        event.preventDefault();

        const formData =
            new FormData(DOM.filtersForm);

        AppState.filtros.categorias =
            formData.getAll(
                'especialidade'
            );

        AppState.filtros.avaliacao =
            formData.get(
                'avaliacao'
            );

        FilterEngine.apply();

        UI.closeFiltersModal();
    }

    static clearFilters() {

        DOM.filtersForm.reset();

        AppState.filtros.categorias = [];

        AppState.filtros.avaliacao = null;

        FilterEngine.apply();
    }
}

/* =========================================================
   ACCESSIBILITY CONTROLLER
========================================================= */

class AccessibilityController {

    static init() {

        document.addEventListener(
            'keydown',
            AccessibilityController.trapFocus
        );
    }

    static trapFocus(event) {

        if (
            DOM.filtersModal.hidden ||
            event.key !== 'Tab'
        ) {
            return;
        }

        const focusable =
            DOM.filtersModal.querySelectorAll(
                'button, input'
            );

        const first =
            focusable[0];

        const last =
            focusable[
                focusable.length - 1
            ];

        if (
            event.shiftKey &&
            document.activeElement === first
        ) {

            event.preventDefault();

            last.focus();
        }

        if (
            !event.shiftKey &&
            document.activeElement === last
        ) {

            event.preventDefault();

            first.focus();
        }
    }
}

/* =========================================================
   FACADE
========================================================= */

class AppFacade {

    static async init() {

        try {

            UI.showLoading();

            UI.hideError();

            const especialistas =
                await EspecialistasService
                    .getEspecialistas();

            AppState.especialistas =
                especialistas;

            UI.renderCards(
                especialistas
            );

            UI.updateCounter(
                especialistas.length
            );

            SearchController.init();

            FiltersController.init();

            MenuController.init();

            AccessibilityController.init();

        } catch (error) {

            console.error(error);

            UI.showError();

        } finally {

            UI.hideLoading();
        }
    }
}

/* =========================================================
   INIT
========================================================= */

document.addEventListener(
    'DOMContentLoaded',
    () => {

        AppFacade.init();
    }
);