// Form validation and submission
document.getElementById('studentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const form = this;
    const formData = new FormData(form);

    // Reset previous validation states
    form.classList.remove('was-validated');
    hideAlerts();

    // Validate form
    if (!validateForm(form)) {
        form.classList.add('was-validated');
        return;
    }

    // Simulate form submission (replace with actual Django form submission)
    submitForm(formData);
});

function validateForm(form) {
    let isValid = true;

    // Name validation
    const name = form.querySelector('#name');
    if (!name.value.trim() || name.value.length > 100) {
        name.setCustomValidity('Name is required and must be less than 100 characters');
        isValid = false;
    } else {
        name.setCustomValidity('');
    }

    // Contact validation (numbers only)
    const contact = form.querySelector('#contact');
    const contactRegex = /^\d+$/;
    if (!contact.value.trim() || !contactRegex.test(contact.value)) {
        contact.setCustomValidity('Contact must contain numbers only');
        isValid = false;
    } else {
        contact.setCustomValidity('');
    }

    // Email validation
    const email = form.querySelector('#email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
        email.setCustomValidity('Please enter a valid email address');
        isValid = false;
    } else {
        email.setCustomValidity('');
    }

    // Password validation
    const password = form.querySelector('#password');
    if (!password.value.trim() || password.value.length > 30) {
        password.setCustomValidity('Password is required and must be less than 30 characters');
        isValid = false;
    } else {
        password.setCustomValidity('');
    }

    return isValid;
}

function submitForm(formData) {
    // Show loading state
    const submitBtn = document.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Registering...';
    submitBtn.disabled = true;

    // Simulate API call (replace with actual Django form submission)
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Simulate success (you can change this to handle actual response)
        showSuccessAlert();

        // Optionally reset form after success
        setTimeout(() => {
            resetForm();
        }, 2000);
    }, 1500);
}

function togglePassword() {
    const passwordField = document.getElementById('password');
    const toggleIcon = document.querySelector('.password-toggle');

    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordField.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

function resetForm() {
    const form = document.getElementById('studentForm');
    form.reset();
    form.classList.remove('was-validated');
    hideAlerts();

    // Reset password field type
    document.getElementById('password').type = 'password';
    document.querySelector('.password-toggle').classList.remove('fa-eye-slash');
    document.querySelector('.password-toggle').classList.add('fa-eye');
}

function showSuccessAlert() {
    const alert = document.getElementById('successAlert');
    alert.classList.remove('d-none');
    alert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showErrorAlert(message = 'Please check your input and try again.') {
    const alert = document.getElementById('errorAlert');
    const messageSpan = document.getElementById('errorMessage');
    messageSpan.textContent = message;
    alert.classList.remove('d-none');
    alert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideAlerts() {
    document.getElementById('successAlert').classList.add('d-none');
    document.getElementById('errorAlert').classList.add('d-none');
}

// Add input event listeners for real-time validation feedback
document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', function() {
        if (this.classList.contains('is-invalid')) {
            validateForm(document.getElementById('studentForm'));
        }
    });
});
