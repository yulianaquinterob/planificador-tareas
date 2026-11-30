document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('auth-form');
    const nameField = document.getElementById('name-field');
    const nameInput = document.getElementById('name');
    const passwordInput = document.getElementById('password');
    const emailInput = document.getElementById('email');
    const passwordToggle = document.getElementById('password-toggle');
    const status = document.getElementById('form-status');
    const fields = {
        name: nameInput,
        email: emailInput,
        password: passwordInput
    };
    const errorMessages = {
        name: document.getElementById('name-error'),
        email: document.getElementById('email-error'),
        password: document.getElementById('password-error')
    };
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const title = document.getElementById('form-title');
    const description = document.getElementById('form-description');
    const submitButton = document.getElementById('submit-button');
    let mode = 'login';

    const clearError = (fieldName) => {
        fields[fieldName].removeAttribute('aria-invalid');
        errorMessages[fieldName].textContent = '';
    };

    const validateField = (fieldName) => {
        const input = fields[fieldName];
        let message = '';

        if (input.disabled) {
            clearError(fieldName);
            return true;
        }

        if (fieldName === 'name' && !input.value.trim()) {
            message = input.value ? 'Ingresa un nombre válido.' : 'Ingresa tu nombre.';
        } else if (input.validity.valueMissing) {
            const messages = {
                name: 'Ingresa tu nombre.',
                email: 'Ingresa tu correo electrónico.',
                password: 'Ingresa tu contraseña.'
            };
            message = messages[fieldName];
        } else if (
            fieldName === 'email'
            && (input.validity.typeMismatch || input.validity.patternMismatch)
        ) {
            message = 'Ingresa un correo electrónico válido.';
        } else if (fieldName === 'password') {
            if (input.validity.tooShort) {
                message = 'La contraseña debe tener al menos 8 caracteres.';
            } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(input.value)) {
                message = 'Debe incluir al menos una mayúscula, una minúscula y un número.';
            }
        }

        errorMessages[fieldName].textContent = message;
        if (message) {
            input.setAttribute('aria-invalid', 'true');
            return false;
        }

        input.removeAttribute('aria-invalid');
        return true;
    };

    const setMode = (nextMode) => {
        mode = nextMode;
        const isRegister = mode === 'register';

        nameField.hidden = !isRegister;
        nameInput.required = isRegister;
        nameInput.disabled = !isRegister;
        Object.keys(fields).forEach(clearError);
        passwordInput.autocomplete = isRegister ? 'new-password' : 'current-password';
        title.textContent = isRegister ? 'Crea tu cuenta' : 'Inicia sesión';
        description.textContent = isRegister
            ? 'Crea tu cuenta y dale movimiento a tus proyectos.'
            : 'Accede a tu planner personal y continúa donde lo dejaste.';
        submitButton.textContent = isRegister ? 'Crear mi cuenta' : 'Entrar a mi planner';
        loginTab.classList.toggle('is-active', !isRegister);
        registerTab.classList.toggle('is-active', isRegister);
        loginTab.setAttribute('aria-pressed', String(!isRegister));
        registerTab.setAttribute('aria-pressed', String(isRegister));
        status.textContent = '';
    };

    setMode('login');

    loginTab.addEventListener('click', () => setMode('login'));
    registerTab.addEventListener('click', () => setMode('register'));

    Object.keys(fields).forEach((fieldName) => {
        fields[fieldName].addEventListener('input', () => {
            validateField(fieldName);
            status.textContent = '';
        });
        fields[fieldName].addEventListener('change', () => validateField(fieldName));
    });

    passwordToggle.addEventListener('click', () => {
        const isVisible = passwordInput.type === 'text';
        passwordInput.type = isVisible ? 'password' : 'text';
        passwordToggle.setAttribute('aria-pressed', String(!isVisible));
        passwordToggle.setAttribute('aria-label', isVisible ? 'Mostrar contraseña' : 'Ocultar contraseña');
        passwordToggle.querySelector('i').className = isVisible ? 'bi bi-eye' : 'bi bi-eye-slash';
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        status.textContent = '';
        const invalidFields = Object.keys(fields).filter(
            (fieldName) => !validateField(fieldName)
        );
        if (invalidFields.length) {
            fields[invalidFields[0]].focus();
            return;
        }

        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const payload = mode === 'register'
            ? { name: nameInput.value.trim(), email, password }
            : { email, password };

        const endpoint = mode === 'register' ? '/auth/register' : '/auth/login';

        try {
            submitButton.disabled = true;
            const response = await apiFetch(endpoint, {
                method: 'POST',
                body: JSON.stringify(payload)
            });

            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify({
                name: response.name,
                email: response.email
            }));

            window.location.href = './planner.html';
        } catch (error) {
            console.error('Error de autenticación:', error);
            status.textContent = error.message || 'No se pudo completar la operación. Verifica tus datos.';
        } finally {
            submitButton.disabled = false;
        }
    });
});