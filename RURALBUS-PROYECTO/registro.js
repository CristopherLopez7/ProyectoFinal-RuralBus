document.addEventListener('DOMContentLoaded', () => {  
    const loginForm = document.getElementById('loginForm');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.querySelector('.toggle-password');

    // Limpia sesión si llega al login (solo aplica para login.js)
    localStorage.removeItem('usuarioActivo');

    // --- Mostrar / Ocultar contraseña ---
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const isHidden = passwordInput.type === 'password';
            passwordInput.type = isHidden ? 'text' : 'password';
            togglePassword.classList.toggle('visible', isHidden);
        });
    }

    // --- Envío de formulario ---
    if (loginForm) {
        loginForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const username = document.getElementById('username').value.trim();
            const password = passwordInput.value.trim();

            if (!username || !password) {
                alert('Por favor complete ambos campos.');
                return;
            }

            try {
                const response = await fetch('http://localhost:3000/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });

                const data = await response.json();

                if (data.success) {
                    localStorage.setItem('usuarioActivo', username);
                    window.location.href = "reservas.html";
                } else {
                    alert(data.message || 'Usuario o contraseña incorrectos');
                }
            } catch (error) {
                console.error("Error al conectar con el servidor:", error);
                alert('No se pudo conectar con el servidor. Verifique Node.js.');
            }
        });
    }
});


