const form = document.querySelector('#login-form');


async function submitForm (event) {
    event.preventDefault();

    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;

    const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    });

    if (response.status === 200) {
        const data = await response.json();
        
        // Guardar el token en localStorage (si lo envías en la respuesta)
        if (data.token) {
            localStorage.setItem('authToken', data.token);
        }

        // Redirigir al dashboard
        window.location.href = 'tasks.html';
    } else {
        alert('Login failed. Check your credentials.');
    }
    

}

form.addEventListener('submit', submitForm);