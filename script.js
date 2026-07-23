// Contact Form Validation — Charis Mungathia Portfolio

const form = document.getElementById('contact-form');

// Helper: show error message under a field
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    let error = document.getElementById(fieldId + '-error');

    if (!error) {
        error = document.createElement('span');
        error.id = fieldId + '-error';
        error.className = 'field-error';
        field.parentNode.appendChild(error);
    }

    error.textContent = message;
    field.classList.add('input-invalid');
}

// Helper: clear error message from a field
function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + '-error');
    if (error) error.textContent = '';
    field.classList.remove('input-invalid');
}

// Live validation — clears error as user types
['name', 'email', 'message'].forEach(function(id) {
    document.getElementById(id).addEventListener('input', function() {
        clearError(id);
    });
});

// Submit validation
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    let valid = true;

    // Name: required, at least 2 characters
    if (name === '') {
        showError('name', 'Please enter your name.');
        valid = false;
    } else if (name.length < 2) {
        showError('name', 'Name must be at least 2 characters.');
        valid = false;
    } else {
        clearError('name');
    }

    // Email: required, must be @gmail.com, @yahoo.com or @outlook.com
    const emailPattern = /^[^\s@]+@(gmail\.com|yahoo\.com|outlook\.com)$/;
    if (email === '') {
        showError('email', 'Please enter your email address.');
        valid = false;
    } else if (!emailPattern.test(email)) {
        showError('email', 'Invalid email address.');
        valid = false;
    } else {
        clearError('email');
    }

    // Message: required, at least 10 characters
    if (message === '') {
        showError('message', 'Please write a message before sending.');
        valid = false;
    } else if (message.length < 10) {
        showError('message', 'Message is too short — please add more detail.');
        valid = false;
    } else {
        clearError('message');
    }

    // If all fields pass, show success and reset form
    if (valid) {
        document.getElementById('form-success').style.display = 'block';
        form.reset();
    }
});