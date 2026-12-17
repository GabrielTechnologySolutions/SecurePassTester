const passwordInput = document.getElementById('password');
const strengthFill = document.getElementById('strength-fill');
const strengthText = document.getElementById('strength-text');

passwordInput.addEventListener('input', () => {
    const password = passwordInput.value;
    const strength = getPasswordStrength(password);

    strengthFill.style.width = strength.percent + '%';
    strengthFill.style.backgroundColor = strength.color;
    strengthText.textContent = strength.message;
});

function getPasswordStrength(password) {
    let score = 0;

    if (!password) return {percent: 0, color: '#000', message: ''};

    // Length check
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;

    // Letters, numbers, symbols
    if (/[a-z]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/\d/.test(password)) score += 1;
    if (/[@$!%*?&]/.test(password)) score += 1;

    let percent = (score / 6) * 100;
    let color = '#ff4d4d';
    let message = 'Very Weak';

    if (score >= 2) { color = '#ffb84d'; message = 'Weak'; }
    if (score >= 4) { color = '#ffff4d'; message = 'Moderate'; }
    if (score >= 5) { color = '#b3ff66'; message = 'Strong'; }
    if (score === 6) { color = '#33ff33'; message = 'Very Strong'; }

    return {percent, color, message};
}