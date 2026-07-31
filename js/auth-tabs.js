/* ==========================================================================
   PUPMANCE - REGISTER / LOGIN TAB TOGGLE & FORM HANDLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const tabBtns = document.querySelectorAll('.auth-tab-btn');
  const authForms = document.querySelectorAll('.auth-form');

  if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');

        // Update active tab button
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Show target form
        authForms.forEach(form => {
          if (form.id === `${targetTab}-form`) {
            form.classList.add('active');
          } else {
            form.classList.remove('active');
          }
        });
      });
    });
  }

  // Handle Register Form Submission
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (window.showToast) {
        window.showToast('Welcome to the Pack! Profile created successfully.', '🐶🎉');
      }
    });
  }

  // Handle Login Form Submission
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (window.showToast) {
        window.showToast('Welcome back! Logging you in...', '🔑🐾');
      }
    });
  }
});
