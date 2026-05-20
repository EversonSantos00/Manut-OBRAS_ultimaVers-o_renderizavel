document.addEventListener('DOMContentLoaded', () => {

    /*
    ==================================================
    ELEMENTOS
    ==================================================
    */

    const elements = {

        form:
            document.getElementById(
                'form-recuperacao'
            ),

        novaSenha:
            document.getElementById(
                'nova-senha'
            ),

        confirmarSenha:
            document.getElementById(
                'confirmar-senha'
            ),

        mensagem:
            document.getElementById(
                'mensagem-feedback'
            ),

        btnRecuperar:
            document.getElementById(
                'btn-recuperar'
            ),

        btnText:
            document.querySelector(
                '.btn-text'
            ),

        toggleButtons:
            document.querySelectorAll(
                '.toggle-password'
            )
    };

    /*
    ==================================================
    CONFIGURAÇÕES
    ==================================================
    */

    const MIN_PASSWORD_LENGTH = 6;

    /*
    ==================================================
    CONFIG API
    ==================================================
    */

    const API_BASE_URL =
        'http://localhost:3000';

    /*
    ==================================================
    ESTADO DA APLICAÇÃO
    ==================================================
    */

    const state = {
        loading: false
    };

    /*
    ==================================================
    FACTORY METHOD
    ==================================================
    */

    class FeedbackFactory {

        static create(type, message) {

            return {
                type,
                message
            };
        }
    }

    /*
    ==================================================
    STRATEGY
    ==================================================
    */

    const validationStrategies = {

        senha(value) {

            /*
            ==========================================
            REGRA:
            - mínimo 6 caracteres
            - letras
            - números
            ==========================================
            */

            const regex =
                /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

            return regex.test(
                value.trim()
            );
        },

        confirmarSenha(
            senha,
            confirmar
        ) {

            return senha === confirmar;
        }
    };

    /*
    ==================================================
    FACADE
    ==================================================
    */

    const UI = {

        limparEstadoInput(input) {

            input.classList.remove(
                'success',
                'warning',
                'error'
            );

            input.removeAttribute(
                'aria-invalid'
            );
        },

        aplicarEstadoInput(
            input,
            status
        ) {

            this.limparEstadoInput(
                input
            );

            if (status) {

                input.classList.add(
                    status
                );
            }

            if (status === 'error') {

                input.setAttribute(
                    'aria-invalid',
                    'true'
                );
            }
        },

        mostrarMensagem(
            feedback
        ) {

            elements.mensagem.textContent =
                feedback.message;

            elements.mensagem.className =
                'mensagem-feedback';

            if (feedback.type) {

                elements.mensagem.classList.add(
                    feedback.type
                );
            }
        },

        limparMensagem() {

            elements.mensagem.textContent =
                '';

            elements.mensagem.className =
                'mensagem-feedback';
        },

        alterarEstadoBotao(
            loading
        ) {

            state.loading = loading;

            elements.btnRecuperar.disabled =
                loading;

            elements.btnRecuperar.setAttribute(
                'aria-busy',
                String(loading)
            );

            elements.btnText.textContent =
                loading
                    ? 'Redefinindo...'
                    : 'Redefinir Senha';
        }
    };

    /*
    ==================================================
    OBSERVER
    ==================================================
    */

    function observarInput(
        input,
        strategy
    ) {

        input.addEventListener(
            'input',
            () => {

                UI.limparEstadoInput(
                    input
                );

                const valor =
                    input.value.trim();

                if (
                    valor &&
                    strategy(valor)
                ) {

                    UI.aplicarEstadoInput(
                        input,
                        'success'
                    );
                }
            }
        );
    }

    /*
    ==================================================
    TOKEN URL
    ==================================================
    */

    function obterTokenURL() {

        const parametros =
            new URLSearchParams(
                window.location.search
            );

        return parametros.get(
            'token'
        );
    }

    /*
    ==================================================
    VALIDAÇÃO
    ==================================================
    */

    function validarFormulario() {

        UI.limparMensagem();

        const senha =
            elements.novaSenha.value.trim();

        const confirmar =
            elements.confirmarSenha
                .value
                .trim();

        let formularioValido =
            true;

        /*
        ==========================================
        CAMPOS VAZIOS
        ==========================================
        */

        if (
            !senha ||
            !confirmar
        ) {

            UI.aplicarEstadoInput(
                elements.novaSenha,
                'error'
            );

            UI.aplicarEstadoInput(
                elements.confirmarSenha,
                'error'
            );

            UI.mostrarMensagem(
                FeedbackFactory.create(
                    'error',
                    'Preencha todos os campos.'
                )
            );

            return false;
        }

        /*
        ==========================================
        REGRA DA SENHA
        ==========================================
        */

        if (
            !validationStrategies.senha(
                senha
            )
        ) {

            UI.aplicarEstadoInput(
                elements.novaSenha,
                'error'
            );

            UI.mostrarMensagem(
                FeedbackFactory.create(
                    'error',
                    'A senha deve conter no mínimo 6 caracteres, letras e números.'
                )
            );

            formularioValido =
                false;

        } else {

            UI.aplicarEstadoInput(
                elements.novaSenha,
                'success'
            );
        }

        /*
        ==========================================
        CONFIRMAR SENHA
        ==========================================
        */

        if (
            !validationStrategies
                .confirmarSenha(
                    senha,
                    confirmar
                )
        ) {

            UI.aplicarEstadoInput(
                elements.confirmarSenha,
                'error'
            );

            UI.mostrarMensagem(
                FeedbackFactory.create(
                    'error',
                    'As senhas não coincidem.'
                )
            );

            formularioValido =
                false;

        } else {

            UI.aplicarEstadoInput(
                elements.confirmarSenha,
                'success'
            );
        }

        return formularioValido;
    }

    /*
    ==================================================
    OBSERVERS DOS INPUTS
    ==================================================
    */

    observarInput(
        elements.novaSenha,
        validationStrategies.senha
    );

    /*
    ==================================================
    MOSTRAR / OCULTAR SENHA
    ==================================================
    */

    elements.toggleButtons.forEach(
        (button) => {

            button.addEventListener(
                'click',
                (event) => {

                    event.preventDefault();

                    const targetId =
                        button.dataset.target;

                    const input =
                        document.getElementById(
                            targetId
                        );

                    const senhaVisivel =
                        input.type === 'text';

                    if (senhaVisivel) {

                        input.type =
                            'password';

                        button.innerText =
                            'Mostrar';

                        button.setAttribute(
                            'aria-label',
                            'Mostrar senha'
                        );

                        button.setAttribute(
                            'aria-pressed',
                            'false'
                        );

                    } else {

                        input.type =
                            'text';

                        button.innerText =
                            'Ocultar';

                        button.setAttribute(
                            'aria-label',
                            'Ocultar senha'
                        );

                        button.setAttribute(
                            'aria-pressed',
                            'true'
                        );
                    }
                }
            );
        }
    );

    /*
    ==================================================
    API
    ==================================================
    */

    async function redefinirSenha(
        dados
    ) {

        /*
        ==========================================
        PREPARADO PARA API/BACKEND
        ==========================================

        FUTURA IMPLEMENTAÇÃO REAL:

        const response = await fetch(
            `${API_BASE_URL}/api/auth/redefinir-senha`,
            {
                method: 'POST',

                headers: {
                    'Content-Type':
                        'application/json'
                },

                body:
                    JSON.stringify(dados)
            }
        );

        const resultado =
            await response.json();

        if (!response.ok) {

            throw new Error(
                resultado.message ||
                'Erro ao redefinir senha.'
            );
        }

        return resultado;

        ==========================================
        */

        return simularRecuperacao(
            dados
        );
    }

    /*
    ==================================================
    SUBMIT
    ==================================================
    */

    elements.form.addEventListener(
        'submit',
        async (event) => {

            event.preventDefault();

            if (state.loading) {
                return;
            }

            const formularioValido =
                validarFormulario();

            if (
                !formularioValido
            ) {
                return;
            }

            const token =
                obterTokenURL();

            if (!token) {

                UI.mostrarMensagem(
                    FeedbackFactory.create(
                        'error',
                        'Token de recuperação inválido.'
                    )
                );

                return;
            }

            UI.alterarEstadoBotao(
                true
            );

            /*
            ==========================================
            PAYLOAD
            ==========================================
            */

            const dados = {

                token,

                novaSenha:
                    elements.novaSenha
                        .value
                        .trim()
            };

            try {

                await redefinirSenha(
                    dados
                );

                UI.mostrarMensagem(
                    FeedbackFactory.create(
                        'success',
                        'Senha redefinida com sucesso.'
                    )
                );

                elements.form.reset();

                /*
                ======================================
                REDIRECIONAMENTO
                ======================================
                */

                setTimeout(() => {

                    window.location.href =
                        '/html/login.html';

                }, 1800);

            } catch (error) {

                UI.mostrarMensagem(
                    FeedbackFactory.create(
                        'error',
                        error.message ||
                        'Não foi possível redefinir a senha.'
                    )
                );

            } finally {

                UI.alterarEstadoBotao(
                    false
                );
            }
        }
    );

    /*
    ==================================================
    MOCK MVP
    ==================================================
    */

    async function simularRecuperacao(
        dados
    ) {

        return new Promise(
            (resolve, reject) => {

                setTimeout(() => {

                    /*
                    ==================================
                    MOCK TEMPORÁRIO MVP
                    ==================================
                    */

                    const senhaValida =
                        validationStrategies
                            .senha(
                                dados.novaSenha
                            );

                    if (
                        senhaValida
                    ) {

                        resolve({

                            success: true,

                            message:
                                'Senha redefinida com sucesso.'
                        });

                    } else {

                        reject(
                            new Error(
                                'Não foi possível redefinir a senha.'
                            )
                        );
                    }

                }, 1200);
            }
        );
    }

});