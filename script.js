const form = document.querySelector('#form');

// Form submission
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const inputs = form.querySelectorAll('input, select, textarea');
    let __continue = true;
    inputs.forEach(input => {
        validateField(input);
        if (!input.checkValidity()) __continue = false
    });
    if(__continue) showSuccess()
    
});

// Show success
function showSuccess() {
    // Tab to edit
    document.querySelector('#success-box').showModal()
}


// Real-time validation
form.addEventListener('input', (event) => {
    const input = event.target;

    if (!input.matches('input, select, textarea')) return;

    validateField(input);
});

// Validation and presentation
function validateField(input) {
    const errorId = input.getAttribute('aria-describedby');
    const errorMessage = errorId
        ? document.getElementById(errorId)
        : null;

    const isValid = input.checkValidity();

    input.setAttribute('aria-invalid', String(!isValid));

    input.classList.toggle('valid', isValid);
    input.classList.toggle('invalid', !isValid);

    if (errorMessage) {
        errorMessage.style.visibility = isValid
            ? 'hidden'
            : 'visible';
    }
}
