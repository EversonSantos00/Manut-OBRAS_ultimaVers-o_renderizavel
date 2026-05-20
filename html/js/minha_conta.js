// ======================================================
// MANUT&OBRAS
// MINHA CONTA - MVP PROFISSIONAL
// PREPARADO PARA:
// - BACK-END/API
// - JWT
// - FETCH API
// - BANCO DE DADOS
// - ACESSIBILIDADE
// - UI/UX
// ======================================================

// ======================================================
// CONFIG
// ======================================================

const CONFIG = {

    API_BASE_URL:
        'http://localhost:3000/api',

    STORAGE_TOKEN_KEY:
        'token',

    TEMPO_MENSAGEM:
        4000
};

// ======================================================
// FACTORY METHOD
// ======================================================

class UsuarioFactory {

    static criar(dados = {}) {

        return {

            id:
                dados.id || null,

            tipoUsuario:
                dados.tipoUsuario || 'cliente',

            nome:
                dados.nome || '',

            nomeFormatado:
                dados.nome?.trim() || '',

            documento:
                dados.documento || '',

            tipoDocumento:
                dados.tipoDocumento || 'cpf',

            dataNascimento:
                dados.dataNascimento || '',

            qualificacao:
                dados.qualificacao || '',

            email:
                dados.email || '',

            telefone:
                dados.telefone || '',

            cep:
                dados.cep || '',

            endereco:
                dados.endereco || '',

            numero:
                dados.numero || '',

            complemento:
                dados.complemento || '',

            foto:
                dados.foto ||
                '/html/Img/default-user.png'
        };

    }

}

// ======================================================
// SERVICE LAYER
// PREPARADO PARA API
// ======================================================

class UsuarioService {

    static async buscarUsuario() {

        /*
        ==============================================
        FUTURA API
        ==============================================

        const response = await fetch(
            `${CONFIG.API_BASE_URL}/usuario`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

        return await response.json();
        */

        // ==========================================
        // MOCK MVP
        // ==========================================

        return UsuarioFactory.criar({

            id: 1,

            tipoUsuario: 'profissional',

            nome: 'Paulo Ricardo',

            documento: '12345678901',

            tipoDocumento: 'cpf',

            dataNascimento: '1995-08-20',

            qualificacao: 'eletricista',

            email: 'paulo@email.com',

            telefone: '81999999999',

            cep: '50000000',

            endereco: 'Rua das Flores',

            numero: '120',

            complemento: 'Apartamento 101',

            foto:
                '/html/Img/Paulo_profissional.png'
        });

    }

    static async atualizarUsuario(dados) {

        /*
        ==============================================
        FUTURA API
        ==============================================

        const response = await fetch(
            `${CONFIG.API_BASE_URL}/usuario`,
            {
                method: 'PUT',

                headers: {
                    Authorization:
                        `Bearer ${token}`
                },

                body: dados
            }
        );

        return await response.json();
        */

        console.log(
            'Dados enviados:',
            Object.fromEntries(dados)
        );

        return {
            sucesso: true
        };
    }

}

// ======================================================
// FACADE
// ======================================================

class MinhaContaFacade {

    constructor() {

        // ==========================================
        // HEADER
        // ==========================================

        this.menuToggle =
            document.getElementById(
                'menu-toggle'
            );

        this.menuDropdown =
            document.getElementById(
                'menu-dropdown'
            );

        this.btnLogout =
            document.getElementById(
                'btn-logout'
            );

        // ==========================================
        // PERFIL
        // ==========================================

        this.nomeUsuario =
            document.getElementById(
                'nome-usuario'
            );

        this.tipoUsuarioTexto =
            document.getElementById(
                'tipo-usuario'
            );

        this.fotoPerfil =
            document.getElementById(
                'fotoPerfil'
            );

        this.fotoUsuario =
            document.getElementById(
                'fotoUsuario'
            );

        this.avatarHeader =
            document.getElementById(
                'avatar'
            );

        this.tituloPagina =
            document.getElementById(
                'titulo-pagina'
            );

        // ==========================================
        // FORMULÁRIOS
        // ==========================================

        this.formCliente =
            document.getElementById(
                'formCliente'
            );

        this.formProfissional =
            document.getElementById(
                'formProfissional'
            );

        this.btnEditar =
            document.getElementById(
                'btn-editar'
            );

        // ==========================================
        // ESTADO
        // ==========================================

        this.usuario = null;

        this.editando = false;
    }

    // ==================================================
    // INIT
    // ==================================================

    async iniciar() {

        await this.carregarUsuario();

        this.adicionarEventos();
    }

    // ==================================================
    // EVENTOS
    // ==================================================

    adicionarEventos() {

        // ==========================================
        // MENU DROPDOWN
        // ==========================================

        if (
            this.menuToggle &&
            this.menuDropdown
        ) {

            this.menuToggle.addEventListener(
                'click',
                () => this.alternarDropdown()
            );

            document.addEventListener(
                'click',
                (event) =>
                    this.fecharDropdownFora(
                        event
                    )
            );

            document.addEventListener(
                'keydown',
                (event) =>
                    this.fecharDropdownESC(
                        event
                    )
            );
        }

        // ==========================================
        // EDITAR
        // ==========================================

        if (this.btnEditar) {

            this.btnEditar.addEventListener(
                'click',
                () => this.alternarEdicao()
            );
        }

        // ==========================================
        // FOTO
        // ==========================================

        if (this.fotoUsuario) {

            this.fotoUsuario.addEventListener(
                'change',
                (event) =>
                    this.alterarFoto(event)
            );
        }

        // ==========================================
        // FORM CLIENTE
        // ==========================================

        if (this.formCliente) {

            this.formCliente.addEventListener(
                'submit',
                (event) =>
                    this.salvarCliente(event)
            );
        }

        // ==========================================
        // FORM PROFISSIONAL
        // ==========================================

        if (this.formProfissional) {

            this.formProfissional.addEventListener(
                'submit',
                (event) =>
                    this.salvarProfissional(event)
            );
        }

        // ==========================================
        // LOGOUT
        // ==========================================

        if (this.btnLogout) {

            this.btnLogout.addEventListener(
                'click',
                () => this.logout()
            );
        }

    }

    // ==================================================
    // DROPDOWN
    // ==================================================

    alternarDropdown() {

        const aberto =
            this.menuToggle.getAttribute(
                'aria-expanded'
            ) === 'true';

        this.menuToggle.setAttribute(
            'aria-expanded',
            String(!aberto)
        );

        this.menuDropdown.hidden =
            aberto;

        // ==========================================
        // ACESSIBILIDADE
        // ==========================================

        if (!aberto) {

            const primeiroLink =
                this.menuDropdown.querySelector(
                    'a, button'
                );

            primeiroLink?.focus();
        }
    }

    fecharDropdownFora(event) {

        const clicouDentro =
            event.target.closest(
                '.menu-container'
            );

        if (!clicouDentro) {

            this.fecharDropdown();
        }
    }

    fecharDropdownESC(event) {

        if (event.key === 'Escape') {

            this.fecharDropdown();

            this.menuToggle?.focus();
        }
    }

    fecharDropdown() {

        if (
            !this.menuDropdown ||
            !this.menuToggle
        ) return;

        this.menuDropdown.hidden = true;

        this.menuToggle.setAttribute(
            'aria-expanded',
            'false'
        );
    }

    // ==================================================
    // CARREGAR USUÁRIO
    // ==================================================

    async carregarUsuario() {

        try {

            this.usuario =
                await UsuarioService.buscarUsuario();

            this.renderizarUsuario();

        } catch (error) {

            console.error(error);

            this.mostrarMensagemGlobal(
                'Erro ao carregar usuário.'
            );
        }

    }

    // ==================================================
    // RENDER
    // ==================================================

    renderizarUsuario() {

        if (!this.usuario) return;

        const ehCliente =
            this.usuario.tipoUsuario ===
            'cliente';

        // ==========================================
        // TÍTULO
        // ==========================================

        if (this.tituloPagina) {

            this.tituloPagina.textContent =
                ehCliente
                    ? 'Minha Conta Cliente'
                    : 'Minha Conta Profissional';
        }

        // ==========================================
        // PERFIL
        // ==========================================

        if (this.nomeUsuario) {

            this.nomeUsuario.textContent =
                this.usuario.nomeFormatado;
        }

        if (this.tipoUsuarioTexto) {

            this.tipoUsuarioTexto.textContent =
                ehCliente
                    ? 'Perfil de Cliente'
                    : 'Perfil Profissional';
        }

        if (this.fotoPerfil) {

            this.fotoPerfil.src =
                this.usuario.foto;
        }

        if (this.avatarHeader) {

            this.avatarHeader.src =
                this.usuario.foto;
        }

        // ==========================================
        // FORMULÁRIOS
        // ==========================================

        ehCliente
            ? this.renderizarCliente()
            : this.renderizarProfissional();
    }

    // ==================================================
    // CLIENTE
    // ==================================================

    renderizarCliente() {

        if (this.formCliente) {

            this.formCliente.hidden = false;
        }

        if (this.formProfissional) {

            this.formProfissional.hidden = true;
        }

        document.getElementById(
            'nomeCliente'
        ).value = this.usuario.nome;

        document.getElementById(
            'documentoCliente'
        ).value =
            this.aplicarMascaraDocumento(
                this.usuario.documento,
                this.usuario.tipoDocumento
            );

        document.getElementById(
            'dataCliente'
        ).value =
            this.usuario.dataNascimento;

        document.getElementById(
            'emailCliente'
        ).value =
            this.usuario.email;

        document.getElementById(
            'telefoneCliente'
        ).value =
            this.aplicarMascaraTelefone(
                this.usuario.telefone
            );

        document.getElementById(
            'cepCliente'
        ).value =
            this.aplicarMascaraCEP(
                this.usuario.cep
            );

        document.getElementById(
            'enderecoCliente'
        ).value =
            this.usuario.endereco;

        document.getElementById(
            'numeroCliente'
        ).value =
            this.usuario.numero;

        document.getElementById(
            'complementoCliente'
        ).value =
            this.usuario.complemento;

        // ==========================================
        // RADIO CPF/CNPJ
        // ==========================================

        const radioCliente =
            document.getElementById(

                this.usuario.tipoDocumento ===
                'cpf'

                    ? 'radioCpfCliente'

                    : 'radioCnpjCliente'
            );

        if (radioCliente) {

            radioCliente.checked = true;
        }
    }

    // ==================================================
    // PROFISSIONAL
    // ==================================================

    renderizarProfissional() {

        if (this.formProfissional) {

            this.formProfissional.hidden =
                false;
        }

        if (this.formCliente) {

            this.formCliente.hidden = true;
        }

        document.getElementById(
            'razaoSocial'
        ).value =
            this.usuario.nome;

        document.getElementById(
            'documentoProfissional'
        ).value =
            this.aplicarMascaraDocumento(
                this.usuario.documento,
                this.usuario.tipoDocumento
            );

        document.getElementById(
            'dataProfissional'
        ).value =
            this.usuario.dataNascimento;

        document.getElementById(
            'qualificacaoProfissional'
        ).value =
            this.usuario.qualificacao;

        document.getElementById(
            'emailProfissional'
        ).value =
            this.usuario.email;

        document.getElementById(
            'telefoneProfissional'
        ).value =
            this.aplicarMascaraTelefone(
                this.usuario.telefone
            );

        document.getElementById(
            'cepProfissional'
        ).value =
            this.aplicarMascaraCEP(
                this.usuario.cep
            );

        document.getElementById(
            'enderecoProfissional'
        ).value =
            this.usuario.endereco;

        document.getElementById(
            'numeroProfissional'
        ).value =
            this.usuario.numero;

        document.getElementById(
            'complementoProfissional'
        ).value =
            this.usuario.complemento;

        // ==========================================
        // RADIO CPF/CNPJ
        // ==========================================

        const radioProfissional =
            document.getElementById(

                this.usuario.tipoDocumento ===
                'cpf'

                    ? 'radioCpfProfissional'

                    : 'radioCnpjProfissional'
            );

        if (radioProfissional) {

            radioProfissional.checked =
                true;
        }
    }

    // ==================================================
    // EDIÇÃO
    // ==================================================

    alternarEdicao() {

        this.editando =
            !this.editando;

        const formularioAtivo =
            this.usuario.tipoUsuario ===
            'cliente'
                ? this.formCliente
                : this.formProfissional;

        const campos =
            formularioAtivo.querySelectorAll(
                'input, select'
            );

        campos.forEach((campo) => {

            if (
                campo.type !== 'hidden' &&
                campo.type !== 'radio'
            ) {

                campo.disabled =
                    !this.editando;
            }

        });

        this.btnEditar.textContent =
            this.editando
                ? 'Cancelar edição'
                : 'Alterar dados';

        // ==========================================
        // UX
        // ==========================================

        if (this.editando) {

            const primeiroCampo =
                formularioAtivo.querySelector(
                    'input:not([disabled]), select:not([disabled])'
                );

            primeiroCampo?.focus();
        }

    }

    // ==================================================
    // FOTO
    // ==================================================

    alterarFoto(event) {

        const arquivo =
            event.target.files?.[0];

        if (!arquivo) return;

        // ==========================================
        // VALIDAÇÃO
        // ==========================================

        if (
            !arquivo.type.startsWith(
                'image/'
            )
        ) {

            this.mostrarMensagemGlobal(
                'Selecione uma imagem válida.'
            );

            return;
        }

        // ==========================================
        // PREVIEW
        // ==========================================

        const reader =
            new FileReader();

        reader.onload = (e) => {

            if (this.fotoPerfil) {

                this.fotoPerfil.src =
                    e.target.result;
            }

            if (this.avatarHeader) {

                this.avatarHeader.src =
                    e.target.result;
            }

        };

        reader.readAsDataURL(arquivo);
    }

    // ==================================================
    // SALVAR CLIENTE
    // ==================================================

    async salvarCliente(event) {

        event.preventDefault();

        try {

            const dados =
                new FormData(
                    this.formCliente
                );

            await UsuarioService.atualizarUsuario(
                dados
            );

            this.finalizarEdicao(
                this.formCliente,
                'mensagemCliente'
            );

        } catch (error) {

            console.error(error);

            this.mostrarMensagem(
                'mensagemCliente',
                'Erro ao atualizar.'
            );
        }

    }

    // ==================================================
    // SALVAR PROFISSIONAL
    // ==================================================

    async salvarProfissional(event) {

        event.preventDefault();

        try {

            const dados =
                new FormData(
                    this.formProfissional
                );

            await UsuarioService.atualizarUsuario(
                dados
            );

            this.finalizarEdicao(
                this.formProfissional,
                'mensagemProfissional'
            );

        } catch (error) {

            console.error(error);

            this.mostrarMensagem(
                'mensagemProfissional',
                'Erro ao atualizar.'
            );
        }

    }

    // ==================================================
    // FINALIZAR EDIÇÃO
    // ==================================================

    finalizarEdicao(
        formulario,
        mensagemId
    ) {

        const campos =
            formulario.querySelectorAll(
                'input, select'
            );

        campos.forEach((campo) => {

            if (
                campo.type !== 'hidden' &&
                campo.type !== 'radio'
            ) {

                campo.disabled = true;
            }

        });

        this.editando = false;

        this.btnEditar.textContent =
            'Alterar dados';

        this.mostrarMensagem(
            mensagemId,
            'Dados atualizados com sucesso!'
        );
    }

    // ==================================================
    // MENSAGEM
    // ==================================================

    mostrarMensagem(id, texto) {

        const elemento =
            document.getElementById(id);

        if (!elemento) return;

        elemento.textContent = texto;

        setTimeout(() => {

            elemento.textContent = '';

        }, CONFIG.TEMPO_MENSAGEM);
    }

    mostrarMensagemGlobal(texto) {

        console.log(texto);
    }

    // ==================================================
    // LOGOUT
    // ==================================================

    logout() {

        localStorage.removeItem(
            CONFIG.STORAGE_TOKEN_KEY
        );

        sessionStorage.removeItem(
            CONFIG.STORAGE_TOKEN_KEY
        );

        window.location.href =
            '/html/login.html';
    }

    // ==================================================
    // MÁSCARAS
    // ==================================================

    aplicarMascaraDocumento(
        valor,
        tipo
    ) {

        const numeros =
            valor.replace(/\D/g, '');

        if (tipo === 'cpf') {

            return numeros.replace(
                /(\d{3})(\d{3})(\d{3})(\d{2})/,
                '$1.$2.$3-$4'
            );
        }

        return numeros.replace(
            /(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/,
            '$1.$2.$3/$4-$5'
        );
    }

    aplicarMascaraTelefone(
        telefone
    ) {

        const numeros =
            telefone.replace(/\D/g, '');

        if (numeros.length < 11) {

            return telefone;
        }

        return numeros.replace(
            /(\d{2})(\d{5})(\d{4})/,
            '($1) $2-$3'
        );
    }

    aplicarMascaraCEP(cep) {

        const numeros =
            cep.replace(/\D/g, '');

        if (numeros.length < 8) {

            return cep;
        }

        return numeros.replace(
            /(\d{5})(\d{3})/,
            '$1-$2'
        );
    }

}

// ======================================================
// INIT
// ======================================================

window.addEventListener(
    'DOMContentLoaded',
    async () => {

        const app =
            new MinhaContaFacade();

        await app.iniciar();
    }
);