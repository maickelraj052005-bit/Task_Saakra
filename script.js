// Password strength indicator
document.getElementById('password').addEventListener('input', function(e) {
    updatePasswordStrength(e.target.value, 'strengthBar');
});

document.getElementById('signupPassword').addEventListener('input', function(e) {
    updatePasswordStrength(e.target.value, 'signupStrengthBar');
});

function updatePasswordStrength(password, elementId) {
    const strengthBar = document.getElementById(elementId);
    let strength = 0;
    
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    
    strengthBar.style.width = strength + '%';
    
    if (strength < 50) {
        strengthBar.style.background = '#ff4757';
    } else if (strength < 75) {
        strengthBar.style.background = '#ffa502';
    } else {
        strengthBar.style.background = '#2ed573';
    }
}

// Show/Hide Password
document.getElementById('showPassword').addEventListener('change', function(e) {
    const passwordField = document.getElementById('password');
    passwordField.type = e.target.checked ? 'text' : 'password';
});

document.getElementById('showSignupPassword').addEventListener('change', function(e) {
    const passwordField = document.getElementById('signupPassword');
    passwordField.type = e.target.checked ? 'text' : 'password';
});

// Form Navigation
function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('forgotPasswordForm').style.display = 'none';
    hideSuccessMessage();
}

function showSignup() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
    document.getElementById('forgotPasswordForm').style.display = 'none';
    hideSuccessMessage();
}

function showForgotPassword() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('forgotPasswordForm').style.display = 'block';
    hideSuccessMessage();
}

// Success Message
function showSuccessMessage(message) {
    const successMsg = document.getElementById('successMessage');
    successMsg.textContent = message;
    successMsg.style.display = 'block';
    setTimeout(hideSuccessMessage, 5000);
}

function hideSuccessMessage() {
    document.getElementById('successMessage').style.display = 'none';
}

// Login Function
function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (!username || !password) {
        showSuccessMessage('Please fill in all fields!');
        return;
    }
    
    showSuccessMessage(`Welcome back, ${username}! Login successful! 🎉`);
}

// Signup Function
function signup() {
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    
    if (!name || !email || !password) {
        showSuccessMessage('Please fill in all fields!');
        return;
    }
    
    showSuccessMessage(`Account created successfully, ${name}! Welcome! 🎉`);
    setTimeout(showLogin, 2000);
}

// OTP Functions
function sendOTP() {
    const email = document.getElementById('forgotEmail').value;
    
    if (!email) {
        showSuccessMessage('Please enter your email address!');
        return;
    }
    
    // Simulate OTP generation
    const generatedOTP = Math.floor(100000 + Math.random() * 900000);
    localStorage.setItem('resetOTP', generatedOTP);
    localStorage.setItem('resetEmail', email);
    
    document.getElementById('otpSection').style.display = 'block';
    showSuccessMessage(`OTP sent to ${email}! Check your inbox. 📧`);
}

function resetPassword() {
    const otp = document.getElementById('otp').value;
    const newPassword = document.getElementById('newPassword').value;
    const storedOTP = localStorage.getItem('resetOTP');
    
    if (!otp || !newPassword) {
        showSuccessMessage('Please fill in all fields!');
        return;
    }
    
    if (otp !== storedOTP) {
        showSuccessMessage('Invalid OTP! Please try again.');
        return;
    }
    
    showSuccessMessage('Password reset successfully! ✅');
    setTimeout(showLogin, 2000);
}

// Google Sign In (Simulation)
function signInWithGoogle() {
    showSuccessMessage('Redirecting to Google Sign In... 🔐');
    // In real implementation, this would redirect to Google OAuth
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    showLogin();
});