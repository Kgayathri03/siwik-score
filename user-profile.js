// SIWIC User Profile - JavaScript Functionality

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize score gauge animation
    animateScoreGauge(745);
});

// Score Gauge Animation
function animateScoreGauge(score) {
    const maxScore = 1000;
    const percentage = (score / maxScore) * 100;
    const rotation = (percentage / 100) * 180 - 90;
    
    // Animate needle
    const needle = document.getElementById('scoreNeedle');
    if (needle) {
        setTimeout(() => {
            needle.style.transform = `translateX(-50%) rotate(${rotation}deg)`;
        }, 100);
    }
    
    // Animate arc
    const arc = document.getElementById('scoreArc');
    if (arc) {
        const circumference = 251.2;
        const offset = circumference - (circumference * percentage / 100);
        setTimeout(() => {
            arc.style.strokeDashoffset = offset;
        }, 100);
    }
}

// Platform Connection Modal
let currentPlatform = '';

function openConnectionModal(platformName) {
    currentPlatform = platformName;
    document.getElementById('platform-name').textContent = platformName;
    document.getElementById('platform-name-success').textContent = platformName;
    
    const modal = document.getElementById('connection-modal');
    modal.classList.add('active');
    
    // Reset to first step
    resetModalSteps();
    showStep('step-username');
}

function closeConnectionModal() {
    const modal = document.getElementById('connection-modal');
    modal.classList.remove('active');
    resetModalSteps();
}

function resetModalSteps() {
    const steps = document.querySelectorAll('.connection-step');
    steps.forEach(step => step.classList.remove('active'));
    
    // Clear inputs
    document.getElementById('username-input').value = '';
    document.getElementById('email-input').value = '';
    document.getElementById('phone-input').value = '';
    
    // Hide OTP sections
    document.getElementById('availability-result').style.display = 'none';
    document.getElementById('email-otp-section').style.display = 'none';
    document.getElementById('phone-otp-section').style.display = 'none';
    
    // Clear OTP inputs
    const otpInputs = document.querySelectorAll('.otp-input');
    otpInputs.forEach(input => input.value = '');
}

function showStep(stepId) {
    const steps = document.querySelectorAll('.connection-step');
    steps.forEach(step => step.classList.remove('active'));
    
    document.getElementById(stepId).classList.add('active');
}

// Username Check
function checkUsername() {
    const username = document.getElementById('username-input').value;
    
    if (!username) {
        alert('Please enter a username');
        return;
    }
    
    // Simulate availability check
    setTimeout(() => {
        document.getElementById('availability-result').style.display = 'flex';
        
        setTimeout(() => {
            showStep('step-email');
        }, 1500);
    }, 500);
}

// Email OTP
function sendEmailOTP() {
    const email = document.getElementById('email-input').value;
    
    if (!email) {
        alert('Please enter your email');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Simulate sending OTP
    setTimeout(() => {
        document.getElementById('email-otp-section').style.display = 'block';
        
        // Focus first OTP input
        const firstInput = document.querySelector('#email-otp-section .otp-input');
        if (firstInput) firstInput.focus();
    }, 500);
}

function verifyEmailOTP() {
    // Get OTP values
    const otpInputs = document.querySelectorAll('#email-otp-section .otp-input');
    const otp = Array.from(otpInputs).map(input => input.value).join('');
    
    if (otp.length !== 6) {
        alert('Please enter the complete 6-digit OTP');
        return;
    }
    
    // Simulate verification
    setTimeout(() => {
        showStep('step-phone');
    }, 500);
}

// Phone OTP
function sendPhoneOTP() {
    const phone = document.getElementById('phone-input').value;
    
    if (!phone) {
        alert('Please enter your phone number');
        return;
    }
    
    // Simulate sending OTP
    setTimeout(() => {
        document.getElementById('phone-otp-section').style.display = 'block';
        
        // Focus first OTP input
        const firstInput = document.querySelector('#phone-otp-section .otp-input');
        if (firstInput) firstInput.focus();
    }, 500);
}

function verifyPhoneOTP() {
    // Get OTP values
    const otpInputs = document.querySelectorAll('#phone-otp-section .otp-input');
    const otp = Array.from(otpInputs).map(input => input.value).join('');
    
    if (otp.length !== 6) {
        alert('Please enter the complete 6-digit OTP');
        return;
    }
    
    // Simulate verification
    setTimeout(() => {
        showStep('step-success');
    }, 500);
}

// OTP Input Navigation
function moveToNext(currentInput, position) {
    if (currentInput.value.length === 1) {
        // Move to next input
        const parent = currentInput.parentElement;
        const inputs = parent.querySelectorAll('.otp-input');
        
        if (position < inputs.length) {
            inputs[position].focus();
        }
    }
}

// Add automatic backspace handling for OTP inputs
document.addEventListener('keydown', function(e) {
    if (e.target.classList.contains('otp-input') && e.key === 'Backspace') {
        const currentInput = e.target;
        
        if (currentInput.value === '') {
            // Move to previous input
            const parent = currentInput.parentElement;
            const inputs = Array.from(parent.querySelectorAll('.otp-input'));
            const currentIndex = inputs.indexOf(currentInput);
            
            if (currentIndex > 0) {
                inputs[currentIndex - 1].focus();
            }
        }
    }
});

// Resend OTP
function resendOTP(type) {
    alert(`OTP resent to your ${type}!`);
}

// Phone Verification (for the verification section)
function verifyPhone() {
    alert('Phone verification initiated! You will receive an OTP shortly.');
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('connection-modal');
    if (e.target === modal) {
        closeConnectionModal();
    }
});

// Prevent modal content clicks from closing modal
document.addEventListener('click', function(e) {
    if (e.target.closest('.modal-container')) {
        e.stopPropagation();
    }
});
