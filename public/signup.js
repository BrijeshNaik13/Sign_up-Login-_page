/**
 * Signup Page JavaScript
 * Handles form validation and submission
 */

const signupForm = document.getElementById('signupForm');
const submitBtn = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');

// Client-side validation functions
const validators = {
    name: (value) => {
        if (!value.trim()) {
            return 'Name is required';
        }
        if (value.trim().length < 2) {
            return 'Name must be at least 2 characters';
        }
        return null;
    },

    email: (value) => {
        if (!value.trim()) {
            return 'Email is required';
        }
        const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(value)) {
            return 'Please enter a valid email address';
        }
        return null;
    },

    password: (value) => {
        if (!value) {
            return 'Password is required';
        }
        if (value.length < 6) {
            return 'Password must be at least 6 characters';
        }
        return null;
    },

    confirmPassword: (value) => {
        const password = document.getElementById('password').value;
        if (!value) {
            return 'Please confirm your password';
        }
        if (value !== password) {
            return 'Passwords do not match';
        }
        return null;
    }
};

// Real-time validation
document.querySelectorAll('.auth-form input').forEach(input => {
    input.addEventListener('blur', function () {
        validateField(this);
    });

    input.addEventListener('input', function () {
        // Clear error when user starts typing
        if (this.classList.contains('error')) {
            this.classList.remove('error');
            const errorSpan = document.getElementById(`${this.id}Error`);
            if (errorSpan) errorSpan.textContent = '';
        }
    });
});

function validateField(input) {
    const validator = validators[input.id];
    if (!validator) return true;

    const error = validator(input.value);
    const errorSpan = document.getElementById(`${input.id}Error`);

    if (error) {
        input.classList.add('error');
        input.classList.remove('success');
        if (errorSpan) errorSpan.textContent = error;
        return false;
    } else {
        input.classList.remove('error');
        input.classList.add('success');
        if (errorSpan) errorSpan.textContent = '';
        return true;
    }
}

// Form submission
signupForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Clear previous messages
    formMessage.className = 'form-message';
    formMessage.textContent = '';

    // Validate all fields
    const fields = ['name', 'email', 'password', 'confirmPassword'];
    let isValid = true;

    fields.forEach(fieldId => {
        const input = document.getElementById(fieldId);
        if (!validateField(input)) {
            isValid = false;
        }
    });

    if (!isValid) {
        return;
    }

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Collect form data
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim().toLowerCase(),
        password: document.getElementById('password').value
    };

    try {
        const response = await fetch('/api/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (data.success) {
            formMessage.className = 'form-message success';
            formMessage.textContent = data.message;

            // Redirect to login after successful signup
            setTimeout(() => {
                window.location.href = '/login';
            }, 1500);
        } else {
            formMessage.className = 'form-message error';
            formMessage.textContent = data.message;
        }
    } catch (error) {
        console.error('Signup error:', error);
        formMessage.className = 'form-message error';
        formMessage.textContent = 'Network error. Please try again.';
    } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
});
