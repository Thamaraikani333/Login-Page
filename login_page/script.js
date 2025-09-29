// Function to switch between Login and Signup forms
function toggleForm(form) {
    document.getElementById('loginForm').style.display = form === 'login' ? 'block' : 'none';
    document.getElementById('signupForm').style.display = form === 'signup' ? 'block' : 'none';
  }

  // --------------------
  // Login Validation
  // --------------------
  document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page reload

    let email = document.getElementById('loginEmail').value.trim();
    let password = document.getElementById('loginPassword').value.trim();
    let valid = true;

    // Reset error messages
    document.getElementById('loginEmailError').textContent = '';
    document.getElementById('loginPasswordError').textContent = '';

    // Email validation
    if (!validateEmail(email)) {
      document.getElementById('loginEmailError').textContent = 'Invalid email format';
      valid = false;
    }

    // Password validation (at least 6 chars)
    if (password.length < 6) {
      document.getElementById('loginPasswordError').textContent = 'Password must be at least 6 characters';
      valid = false;
    }

    if (valid) {
      alert('Login successful!');
    }
  });

  // --------------------
  // Signup Validation
  // --------------------
  document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let email = document.getElementById('signupEmail').value.trim();
    let password = document.getElementById('signupPassword').value.trim();
    let confirmPassword = document.getElementById('signupConfirmPassword').value.trim();
    let valid = true;

    // Reset error messages
    document.getElementById('signupEmailError').textContent = '';
    document.getElementById('signupPasswordError').textContent = '';
    document.getElementById('signupConfirmError').textContent = '';

    // Email validation
    if (!validateEmail(email)) {
      document.getElementById('signupEmailError').textContent = 'Invalid email format';
      valid = false;
    }

    // Password validation
    if (password.length < 6) {
      document.getElementById('signupPasswordError').textContent = 'Password must be at least 6 characters';
      valid = false;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
      document.getElementById('signupConfirmError').textContent = 'Passwords do not match';
      valid = false;
    }

    if (valid) {
      alert('Signup successful!');
    }
  });

  // Utility function for email validation using regex
  function validateEmail(email) {
    const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    return regex.test(email);
  }