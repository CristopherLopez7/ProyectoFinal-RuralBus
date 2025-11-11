document.addEventListener('DOMContentLoaded', () => { 
    const loginForm = document.getElementById('loginForm');

    // Limpia sesión si alguien llega al login (previene acceso después de cerrar)
    localStorage.removeItem('usuarioActivo');
    

    if (loginForm) {
        loginForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            try {
                const response = await fetch('http://localhost:3000/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });

                const data = await response.json();

                if (data.success) {
                    // Guardar usuario en sesión local
                    localStorage.setItem('usuarioActivo', username);

                    // Redirigir al panel
                    window.location.href = "reservas.html";
                } else {
                    alert(data.message || 'Usuario o contraseña incorrectos');
                }

            } catch (e) {
                console.error("Error en la conexión con el servidor:", e);
                alert('No se pudo conectar con el servidor. Revisa Node.js.');
            }
        });
    }
});

