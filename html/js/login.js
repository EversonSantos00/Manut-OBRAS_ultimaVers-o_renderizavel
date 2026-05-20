document.addEventListener('DOMContentLoaded', () => {

    /*
    ==================================================
    ELEMENTOS
    ==================================================
    */

    const elements = {

        form:
            document.getElementById('form-login'),

        emailInput:
            document.getElementById('email'),

        senhaInput:
            document.getElementById('senha'),

        btnLogin:
            document.getElementById('btn-login'),

        btnText:
            document.querySelector('.btn-text'),

        mensagemFeedback:
            document.getElementById('mensagem-feedback'),

        togglePassword:
            document.getElementById('toggle-password')
    };

    /*
    ==================================================
    CONFIGURAÇÕES
    ==================================================
    */

    const MIN_PASSWORD_LENGTH = 6;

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

        email(value) {

            const regex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            return regex.test(value.trim());
        },

        senha(value) {

            return (
                value.trim().length >=
                MIN_PASSWORD_LENGTH
            );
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

            this.limparEstadoInput(input);

            if (status) {

                input.classList.add(status);
            }

            if (status === 'error') {

                input.setAttribute(
                    'aria-invalid',
                    'true'
                );
            }
        },

        mostrarMensagem(feedback) {

            elements.mensagemFeedback.textContent =
                feedback.message;

            elements.mensagemFeedback.className =
                'mensagem-feedback';

            if (feedback.type) {

                elements.mensagemFeedback.classList.add(
                    feedback.type
                );
            }
        },

        limparMensagem() {

            elements.mensagemFeedback.textContent =
                '';

            elements.mensagemFeedback.className =
                'mensagem-feedback';
        },

        alterarEstadoBotao(loading) {

            state.loading = loading;

            elements.btnLogin.disabled =
                loading;

            elements.btnLogin.setAttribute(
                'aria-busy',
                String(loading)
            );

            elements.btnText.textContent =
                loading
                    ? 'Entrando...'
                    : 'Entrar';
        }
    };

    /*
    ==================================================
    OBSERVER
    ==================================================
    */

    function observarInput(
        input,
        strategy,
        minLength = null
    ) {

        input.addEventListener(
            'input',
            () => {

                UI.limparEstadoInput(input);

                const valor =
                    input.value.trim();

                const valido =
                    minLength
                        ? valor.length >=
                          minLength
                        : strategy(valor);

                if (valor && valido) {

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
    VALIDAÇÃO
    ==================================================
    */

    function validarFormulario() {

        let formularioValido = true;

        UI.limparMensagem();

        /*
        ==========================================
        EMAIL
        ==========================================
        */

        const email =
            elements.emailInput.value.trim();

        if (!email) {

            UI.aplicarEstadoInput(
                elements.emailInput,
                'error'
            );

            UI.mostrarMensagem(
                FeedbackFactory.create(
                    'error',
                    'Digite seu e-mail.'
                )
            );

            formularioValido = false;

        } else if (
            !validationStrategies.email(email)
        ) {

            UI.aplicarEstadoInput(
                elements.emailInput,
                'warning'
            );

            UI.mostrarMensagem(
                FeedbackFactory.create(
                    'warning',
                    'Digite um e-mail válido.'
                )
            );

            formularioValido = false;

        } else {

            UI.aplicarEstadoInput(
                elements.emailInput,
                'success'
            );
        }

        /*
        ==========================================
        SENHA
        ==========================================
        */

        const senha =
            elements.senhaInput.value.trim();

        if (!senha) {

            UI.aplicarEstadoInput(
                elements.senhaInput,
                'error'
            );

            UI.mostrarMensagem(
                FeedbackFactory.create(
                    'error',
                    'Digite sua senha.'
                )
            );

            formularioValido = false;

        } else if (
            !validationStrategies.senha(
                senha
            )
        ) {

            UI.aplicarEstadoInput(
                elements.senhaInput,
                'warning'
            );

            UI.mostrarMensagem(
                FeedbackFactory.create(
                    'warning',
                    'A senha deve ter no mínimo 6 caracteres.'
                )
            );

            formularioValido = false;

        } else {

            UI.aplicarEstadoInput(
                elements.senhaInput,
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
        elements.emailInput,
        validationStrategies.email
    );

    observarInput(
        elements.senhaInput,
        validationStrategies.senha,
        MIN_PASSWORD_LENGTH
    );

    /*
    ==================================================
    MOSTRAR / OCULTAR SENHA
    ==================================================
    */

    elements.togglePassword.addEventListener(
        'click',
        (event) => {

            event.preventDefault();

            const senhaEstaVisivel =
                elements.senhaInput.type ===
                'text';

            if (senhaEstaVisivel) {

                elements.senhaInput.type =
                    'password';

                elements.togglePassword.innerText =
                    'Mostrar';

                elements.togglePassword.setAttribute(
                    'aria-label',
                    'Mostrar senha'
                );

                elements.togglePassword.setAttribute(
                    'aria-pressed',
                    'false'
                );

            } else {

                elements.senhaInput.type =
                    'text';

                elements.togglePassword.innerText =
                    'Ocultar';

                elements.togglePassword.setAttribute(
                    'aria-label',
                    'Ocultar senha'
                );

                elements.togglePassword.setAttribute(
                    'aria-pressed',
                    'true'
                );
            }
        }
    );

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

            if (!formularioValido) {
                return;
            }

            UI.alterarEstadoBotao(true);

            /*
            ==========================================
            PAYLOAD
            ==========================================
            */

            const payload = {

                email:
                    elements.emailInput
                        .value
                        .trim(),

                senha:
                    elements.senhaInput
                        .value
                        .trim()
            };

            try {

                /*
                ======================================
                MOCK MVP
                ======================================
                */

                await simularLogin(payload);

                UI.mostrarMensagem(
                    FeedbackFactory.create(
                        'success',
                        'Login realizado com sucesso.'
                    )
                );

                /*
                ======================================
                REDIRECIONAMENTO FUTURO
                ======================================
                */

                setTimeout(() => {

                    window.location.href =
                        '/html/home.html';

                }, 1200);

            } catch (error) {

                UI.mostrarMensagem(
                    FeedbackFactory.create(
                        'error',
                        error.message ||
                        'Não foi possível realizar o login.'
                    )
                );

                UI.aplicarEstadoInput(
                    elements.emailInput,
                    'error'
                );

                UI.aplicarEstadoInput(
                    elements.senhaInput,
                    'error'
                );

            } finally {

                UI.alterarEstadoBotao(false);
            }
        }
    );

    /*
    ==================================================
    MOCK LOGIN MVP
    ==================================================
    */

    async function simularLogin(payload) {

        return new Promise(
            (resolve, reject) => {

                setTimeout(() => {

                    /*
                    ==================================
                    MOCK TEMPORÁRIO MVP
                    ==================================
                    */

                    const usuarioValido =

                        payload.email ===
                        'teste@manuteobras.com';

                    const senhaValida =

                        payload.senha ===
                        '123456';

                    if (
                        usuarioValido &&
                        senhaValida
                    ) {

                        resolve({

                            token:
                                'fake-jwt-token',

                            usuario: {
                                nome:
                                    'Usuário MVP'
                            }
                        });

                    } else {

                        reject(
                            new Error(
                                'E-mail ou senha inválidos.'
                            )
                        );
                    }

                }, 1200);
            }
        );
    }

});