document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("btnShowLogin").onclick = () => switchTab("login");
    document.getElementById("btnShowRegister").onclick = () => switchTab("register");
    document.getElementById("loginBtn").onclick = login;
    document.getElementById("registerBtn").onclick = register;
});

function switchTab(tab){
    const loginCard = document.getElementById("loginCard");
    const registerCard = document.getElementById("registerCard");

    const btnLogin = document.getElementById("btnShowLogin");
    const btnRegister = document.getElementById("btnShowRegister");

    if(tab === "login"){
        loginCard.classList.remove("hidden");
        registerCard.classList.add("hidden");

        btnLogin.classList.add("active");
        btnRegister.classList.remove("active");
    }else{
        loginCard.classList.add("hidden");
        registerCard.classList.remove("hidden");

        btnLogin.classList.remove("active");
        btnRegister.classList.add("active");
    }
}

async function register() {
    const username = document.getElementById("regUser").value;
    const password = document.getElementById("regPass").value;
    const role = document.getElementById("regRole").value;
    const regMsg = document.getElementById("regMsg");

    if (!username || !password) {
        regMsg.innerText = "Por favor, complete todos los campos";
        return;
    }

    try {
        // ENVÍO SEGURO - usando POST con body
        const res = await fetch("http://localhost:8080/auth/register", {
            method: "POST",
            // Le aviso al servidor que le estoy enviando datos de formulario
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}&role=${(role)}`
        });

        if (!res.ok) {
            regMsg.innerText = "Error en el registro";
            return;
        }

        regMsg.innerText = "Registro exitoso!";
        
        setTimeout(() => {
            switchTab("login");
            regMsg.innerText = "";
        }, 1500);

    } catch (error) {
        regMsg.innerText = "Error de conexión con el servidor";
    }
}

async function login() {
    const username = document.getElementById("logUser").value;
    const password = document.getElementById("logPass").value;
    const loginMsg = document.getElementById("loginMsg");

    if (!username || !password) {
        loginMsg.innerText = "Por favor, complete todos los campos";
        return;
    }

    try {
        // ENVÍO SEGURO - usando POST con body
        const res = await fetch("http://localhost:8080/auth/login", {
            method: "POST",
            // Le aviso al servidor que le estoy enviando datos de formulario
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`
        });

        const tokenText = await res.text();

        if (!res.ok) {
            loginMsg.innerText = "Credenciales incorrectas";
            return;
        }

        localStorage.setItem("jwt", tokenText);
        loginMsg.innerText = "Inicio de sesión exitoso!!";

        setTimeout(() => {
            window.location.href = "panel.html";
        }, 800);

    } catch (error) {
        loginMsg.innerText = "Error de conexión con el servidor";
    }
}
