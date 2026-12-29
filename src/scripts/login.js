
// ==============================
// CAPTURAR ELEMENTOS DEL DOM
// ==============================

const formulario = document.getElementById("login-form");
const password = document.getElementById("password");
const mensaje = document.getElementById("mensaje");
const loginBtn = document.getElementById("login-btn");

const loginSection = document.getElementById("login-section");
const welcomePanel = document.getElementById("welcome-panel");
const icono = document.getElementById("icono");
const estadoPanel = document.getElementById("estado-panel");
const accesoBtn = document.getElementById("acceso-btn");
const logoutBtn = document.getElementById("logout-btn");

// Estado inicial de la sesión

let sesionActiva = false;

// ==============================
// MOSTRAR MENSAJES
// ==============================

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = tipo;
}

// ==============================
// OBTENER CONTRASEÑA DEL JSON
// ==============================

async function obtenerPassword() {

    const respuesta = await fetch("/data/pass.json");

    if (!respuesta.ok) {
        throw new Error("No se pudo cargar el archivo JSON");
    }

    const datos = await respuesta.json();

    return datos.password;
}

// ==============================
// DESBLOQUEAR PANEL
// ==============================

function desbloquearPanel() {

    sesionActiva = true;

    welcomePanel.classList.remove("bloqueado");
    welcomePanel.classList.add("desbloqueado");

    welcomePanel.removeAttribute("inert");

    icono.textContent = "🔓";

    estadoPanel.textContent =
        "Panel de bienvenida desbloqueado.";

    accesoBtn.disabled = false;

    loginSection.hidden = true;

    logoutBtn.hidden = false;

    accesoBtn.focus();
}

// ==============================
// BLOQUEAR PANEL
// ==============================

function bloquearPanel() {

    sesionActiva = false;

    welcomePanel.classList.remove("desbloqueado");
    welcomePanel.classList.add("bloqueado");

    welcomePanel.setAttribute("inert", "");

    icono.textContent = "🔒";

    estadoPanel.textContent =
        "Panel de bienvenida bloqueado.";

    accesoBtn.disabled = true;

    loginSection.hidden = false;

    logoutBtn.hidden = true;

    formulario.reset();

    mostrarMensaje("", "");

    password.focus();
}

// ==============================
// VALIDAR EL FORMULARIO
// ==============================

formulario.addEventListener("submit", async (evento) => {

    evento.preventDefault();

    if (sesionActiva || loginBtn.disabled) {
        return;
    }

    loginBtn.disabled = true;

    const passwordIntroducida = password.value;

    try {

        const passwordCorrecta = await obtenerPassword();

        if (passwordIntroducida === passwordCorrecta) {

            formulario.reset();

            mostrarMensaje("", "");

            desbloquearPanel();

        } else {

            mostrarMensaje(
                "Contraseña incorrecta. Inténtalo nuevamente.",
                "error"
            );

            password.value = "";
            password.focus();

        }

    } catch (error) {

        mostrarMensaje(
            "Error al verificar la contraseña.",
            "error"
        );

        console.error(error);

    } finally {

        loginBtn.disabled = false;

    }

});

// ==============================
// ACCEDER AL CONTENIDO
// ==============================

accesoBtn.addEventListener("click", () => {

    if (sesionActiva) {

        alert("¡Has accedido correctamente al contenido!");

    }

});

// ==============================
// CERRAR SESIÓN
// ==============================

logoutBtn.addEventListener("click", () => {

    bloquearPanel();

});
