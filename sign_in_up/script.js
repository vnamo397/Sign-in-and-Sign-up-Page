const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

// Toggle between Sign In and Sign Up
signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// Social Login Handlers
const socialButtons = document.querySelectorAll('.social');

// Social login configuration
const socialLoginUrls = {
    facebook: 'https://www.facebook.com/v12.0/dialog/oauth?client_id=YOUR_FACEBOOK_APP_ID&redirect_uri=YOUR_REDIRECT_URI&scope=email',
    google: 'https://accounts.google.com/o/oauth2/v2/auth?client_id=YOUR_GOOGLE_CLIENT_ID&redirect_uri=YOUR_REDIRECT_URI&response_type=code&scope=email%20profile',
    linkedin: 'https://www.linkedin.com/oauth/v2/authorization?client_id=YOUR_LINKEDIN_CLIENT_ID&redirect_uri=YOUR_REDIRECT_URI&response_type=code&scope=r_liteprofile%20r_emailaddress'
};

// Add click handlers to all social login buttons
socialButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Determine which social platform was clicked
        const icon = button.querySelector('i');
        let platform = '';
        
        if (icon.classList.contains('fa-facebook-f')) {
            platform = 'Facebook';
            handleSocialLogin('facebook');
        } else if (icon.classList.contains('fa-google-plus-g')) {
            platform = 'Google';
            handleSocialLogin('google');
        } else if (icon.classList.contains('fa-linkedin-in')) {
            platform = 'LinkedIn';
            handleSocialLogin('linkedin');
        }
    });
});

// Handle social login
function handleSocialLogin(provider) {
    // Show loading state
    const button = event.target.closest('.social');
    const originalContent = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    button.style.pointerEvents = 'none';
    
    // Simulate OAuth flow (replace with actual OAuth implementation)
    setTimeout(() => {
        // Option 1: Redirect to OAuth URL (uncomment to use real OAuth)
        // window.location.href = socialLoginUrls[provider];
        
        // Option 2: Simulate successful login (for demo purposes)
        alert(`Successfully signed in with ${provider.charAt(0).toUpperCase() + provider.slice(1)}!`);
        console.log(`${provider} login initiated`);
        
        // Restore button
        button.innerHTML = originalContent;
        button.style.pointerEvents = 'auto';
        
        // Optional: Store login state
        sessionStorage.setItem('loggedIn', 'true');
        sessionStorage.setItem('loginProvider', provider);
        
    }, 1000);
}

// Check if user is already logged in
window.addEventListener('load', () => {
    const loggedIn = sessionStorage.getItem('loggedIn');
    const provider = sessionStorage.getItem('loginProvider');
    
    if (loggedIn === 'true' && provider) {
        console.log(`User is logged in via ${provider}`);
        // You can redirect to dashboard or show welcome message
    }
});

// Handle Sign Up Form Submission
const signUpForm = document.getElementById('signUpForm');
signUpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('signUpName').value;
    const email = document.getElementById('signUpEmail').value;
    const password = document.getElementById('signUpPassword').value;
    
    // Here you can add your sign up logic
    console.log('Sign Up:', { name, email, password });
    
    // Show success message
    alert(`Account created successfully!\nName: ${name}\nEmail: ${email}`);
    
    // Clear form
    signUpForm.reset();
    
    // Switch to sign in
    container.classList.remove("right-panel-active");
});

// Handle Sign In Form Submission
const signInForm = document.getElementById('signInForm');
signInForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('signInEmail').value;
    const password = document.getElementById('signInPassword').value;
    
    // Here you can add your sign in logic
    console.log('Sign In:', { email, password });
    
    // Show success message
    alert(`Welcome back!\nEmail: ${email}`);
    
    // Clear form
    signInForm.reset();
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    // Press 'Escape' to switch to Sign In
    if (e.key === 'Escape') {
        container.classList.remove("right-panel-active");
    }
});

// Add form validation feedback
const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('invalid', (e) => {
        e.target.style.borderColor = '#FF4B2B';
    });
    
    input.addEventListener('input', (e) => {
        e.target.style.borderColor = '';
    });
});
