document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const signinForm = document.getElementById('signin-form');
    const signupForm = document.getElementById('signup-form');
    const signinMessage = document.getElementById('signin-message');
    const signupMessage = document.getElementById('signup-message');

    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            if (tab === 'signin') {
                signinForm.classList.add('active');
                signupForm.classList.remove('active');
            } else {
                signupForm.classList.add('active');
                signinForm.classList.remove('active');
            }
            
            signinMessage.textContent = '';
            signupMessage.textContent = '';
        });
    });

    // Sign In
    signinForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const mobile = document.getElementById('signin-mobile').value;
        const password = document.getElementById('signin-password').value;

        try {
            const response = await fetch('/api/auth/signin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mobile, password })
            });

            const data = await response.json();

            if (data.success) {
                signinMessage.textContent = data.message;
                signinMessage.className = 'message success';
                
                // Store user data
                localStorage.setItem('user', JSON.stringify(data.user));
                
                // Redirect to game
                setTimeout(() => {
                    window.location.href = '/index.html';
                }, 1000);
            } else {
                signinMessage.textContent = data.message;
                signinMessage.className = 'message error';
            }
        } catch (error) {
            signinMessage.textContent = 'An error occurred. Please try again.';
            signinMessage.className = 'message error';
        }
    });

    // Sign Up
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('signup-name').value;
        const mobile = document.getElementById('signup-mobile').value;
        const password = document.getElementById('signup-password').value;

        try {
            const response = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, mobile, password })
            });

            const data = await response.json();

            if (data.success) {
                signupMessage.textContent = data.message + ' Please sign in.';
                signupMessage.className = 'message success';
                
                // Switch to sign in tab after 2 seconds
                setTimeout(() => {
                    document.querySelector('[data-tab="signin"]').click();
                    document.getElementById('signin-mobile').value = mobile;
                }, 2000);
            } else {
                signupMessage.textContent = data.message;
                signupMessage.className = 'message error';
            }
        } catch (error) {
            signupMessage.textContent = 'An error occurred. Please try again.';
            signupMessage.className = 'message error';
        }
    });
});
