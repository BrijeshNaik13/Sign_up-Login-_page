/**
 * Login Page JavaScript
 * Handles form validation and authentication
 */

const loginForm = document.getElementById('loginForm');
const submitBtn = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');

// Client-side validation functions
const validators = {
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
loginForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Clear previous messages
    formMessage.className = 'form-message';
    formMessage.textContent = '';

    // Validate all fields
    const fields = ['email', 'password'];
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
        email: document.getElementById('email').value.trim().toLowerCase(),
        password: document.getElementById('password').value
    };

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (data.success) {
            formMessage.className = 'form-message success';
            formMessage.textContent = `Welcome back, ${data.user.name}!`;

            // Store user info in localStorage (optional)
            localStorage.setItem('user', JSON.stringify(data.user));

            // Show success and redirect after delay
            setTimeout(() => {
                alert(`Login successful! Welcome ${data.user.name}!\n\nEmail: ${data.user.email}`);
                // You can redirect to a dashboard or home page here
                // window.location.href = '/dashboard';
            }, 500);
        } else {
            formMessage.className = 'form-message error';
            formMessage.textContent = data.message;
        }
    } catch (error) {
        console.error('Login error:', error);
        formMessage.className = 'form-message error';
        formMessage.textContent = 'Network error. Please try again.';
    } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
});

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
        console.log('User already logged in:', JSON.parse(storedUser));
        // Optionally redirect to dashboard
        // window.location.href = '/dashboard';
    }
});
