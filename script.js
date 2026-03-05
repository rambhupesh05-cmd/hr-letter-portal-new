// HR Letter Portal - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const employeeIdInput = document.getElementById('employeeId');
    const passwordInput = document.getElementById('password');
    const letterList = document.getElementById('letterList');

    // Login form submission handler
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const employeeId = employeeIdInput.value.trim();
        const password = passwordInput.value.trim();

        if (employeeId && password) {
            // Simulate login - in production, this would call an API
            alert(`Welcome, Employee ${employeeId}! You are now logged in.`);
            
            // Show available letters (in a real app, this would be fetched from server)
            updateLetterList(employeeId);
        }
    });

    // Update letter list based on logged-in employee
    function updateLetterList(employeeId) {
        // Sample letters - in production, fetch from API
        const letters = [
            'Offer Letter',
            'Appointment Letter',
            'Experience Certificate',
            'Salary Certificate',
            'Relieving Letter',
            'Bonus Letter',
            'Promotion Letter'
        ];

        letterList.innerHTML = '';
        
        letters.forEach(letter => {
            const li = document.createElement('li');
            li.textContent = letter;
            li.style.cursor = 'pointer';
            li.addEventListener('click', function() {
                alert(`Downloading: ${letter}`);
            });
            letterList.appendChild(li);
        });
    }

    // Add input validation feedback
    employeeIdInput.addEventListener('input', function() {
        validateInput(this);
    });

    passwordInput.addEventListener('input', function() {
        validateInput(this);
    });

    function validateInput(input) {
        if (input.value.trim().length > 0) {
            input.style.borderColor = '#667eea';
        } else {
            input.style.borderColor = '#e0e0e0';
        }
    }

    // Smooth animations on page load
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});

