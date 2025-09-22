// Form validation and submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const form = this;
    const formData = new FormData(form);

    // Reset previous validation states
    form.classList.remove('was-validated');
    hideAlerts();

    // Validate form
    if (!validateLoginForm(form)) {
        form.classList.add('was-validated');
        return;
    }

    // Simulate login (replace with actual Django authentication)
    authenticateUser(formData);
});

function validateLoginForm(form) {
    let isValid = true;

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
    if (!password.value.trim()) {
        password.setCustomValidity('Password is required');
        isValid = false;
    } else {
        password.setCustomValidity('');
    }

    return isValid;
}

function authenticateUser(formData) {
    // Show loading state
    const submitBtn = document.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Signing In...';
    submitBtn.disabled = true;

    const email = formData.get('email');
    const password = formData.get('password');

    // Simulate authentication (replace with actual Django authentication)
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Demo authentication check
        if (email === 'student@example.com' && password === 'password123') {
            showSuccessAlert();
            // Simulate redirect after successful login
            setTimeout(() => {
                // window.location.href = '/dashboard/'; // Redirect to dashboard
                alert('Redirecting to dashboard...'); // Demo alert
            }, 1500);
        } else {
            showErrorAlert('Invalid email or password. Please try again.');
        }
    }, 1000);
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

function sendResetLink() {
    const resetEmail = document.getElementById('resetEmail').value;

    if (!resetEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Simulate sending reset link
    const modal = bootstrap.Modal.getInstance(document.getElementById('forgotPasswordModal'));
    modal.hide();

    setTimeout(() => {
        showSuccessAlert('Password reset link sent to your email!');
    }, 500);
}

//function switchToRegister() {
//    // In a real application, this would redirect to the registration page
//    alert('Redirecting to registration page...');
//    // window.location.href = '/register/';
//}

function showSuccessAlert(message = 'Login successful. Redirecting...') {
    const alert = document.getElementById('successAlert');
    const alertText = alert.querySelector('strong').nextSibling;
    if (alertText) {
        alertText.textContent = ' ' + message;
    }
    alert.classList.remove('d-none');
    alert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showErrorAlert(message = 'Invalid email or password.') {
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
            validateLoginForm(document.getElementById('loginForm'));
        }
    });
});

// Auto-fill demo credentials on page load for testing
window.addEventListener('load', function() {
    // Uncomment these lines if you want auto-fill for testing
    // document.getElementById('email').value = 'student@example.com';
    // document.getElementById('password').value = 'password123';
});
