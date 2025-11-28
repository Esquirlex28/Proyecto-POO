const API_BASE = "http://localhost:3000/api/usuarios";

let htmlEditor, cssEditor, jsEditor;
const firebaseConfig = JSON.parse(typeof __firebase_config !== 'undefined' ? __firebase_config : '{}');

function manejarRespuestaAuth(respuesta, datos) {
    if (respuesta.ok) {
        console.log("Autenticación exitosa:", datos);
        
        // 🎯 GUARDA el número de usuario (FK) en el almacenamiento local
        localStorage.setItem('numeroUsuario', datos.usuario.numeroUsuario); 
        
        // Guardamos el token (aunque la seguridad esté desactivada, es buena práctica)
        if (datos.token) {
            localStorage.setItem('userToken', datos.token); 
        }

        alert(`¡Bienvenido! Usuario: ${datos.usuario.numeroUsuario}`);
        
        // 1. Mueve a la sección del área de usuario
        mostrarSeccion('area-de-usuario-personalizada'); 
        
        // 2. Carga los archivos (debe usar el número de usuario guardado)
        cargarArchivosPrincipal(datos.usuario.numeroUsuario); 
        
    } else {
        alert(`Error: ${datos.mensaje || 'Respuesta de servidor fallida'}`);
        console.error("Error del servidor:", datos);
    }
}

async function manejarRegistro(evento) {
    evento.preventDefault();

    const nombre = document.getElementById('name').value; 
    const correo = document.getElementById('reg-email').value;
    const contrasena = document.getElementById('reg-password').value;

    if (!nombre || !correo || !contrasena) {
        alert("Todos los campos de registro son obligatorios.");
        return;
    }

    try {
        const respuesta = await fetch(`${API_BASE}/registrar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, correo, contraseña: contrasena })
        });

        const datos = await respuesta.json();
        manejarRespuestaAuth(respuesta, datos);

    } catch (error) {
        console.error("Error de conexión al registrar:", error);
        alert("No se pudo conectar con el servidor.");
    }
}

async function manejarLogin(evento) {
    evento.preventDefault();

    const correo = document.getElementById('log-email').value; 
    const contrasena = document.getElementById('log-password').value;

    if (!correo || !contrasena) {
        alert("El correo y la contraseña son obligatorios para iniciar sesión.");
        return;
    }

    try {
        const respuesta = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ correo, contraseña: contrasena })
        });

        const datos = await respuesta.json();
        manejarRespuestaAuth(respuesta, datos);

    } catch (error) {
        console.error("Error de conexión al iniciar sesión:", error);
        alert("No se pudo conectar con el servidor.");
    }
}
// Lista de todas las secciones principales de la aplicación
const SECCIONES = [
    'landing-page', 
    'codificacion', 
    'planes', 
    'area-de-usuario-personalizada' 
];


window.onload = function() {
    // 1. Initialize Firebase (si es necesario)
    if (Object.keys(firebaseConfig).length > 0) {
        console.log("Firebase configuration detected. App initialized.");
    }
    
    // 2. Initialize Ace Editors
    if (document.getElementById("htmlEditor") && typeof ace !== 'undefined') {
        htmlEditor = ace.edit("htmlEditor");
        htmlEditor.setTheme("ace/theme/monokai");
        htmlEditor.session.setMode("ace/mode/html");
    }

    if (document.getElementById("cssEditor") && typeof ace !== 'undefined') {
        cssEditor = ace.edit("cssEditor");
        cssEditor.setTheme("ace/theme/monokai");
        cssEditor.session.setMode("ace/mode/css");
    }
    
    if (document.getElementById("jsEditor") && typeof ace !== 'undefined') {
        jsEditor = ace.edit("jsEditor");
        jsEditor.setTheme("ace/theme/monokai");
        jsEditor.session.setMode("ace/mode/javascript");
    }
    
    // pagina de inicio
    mostrarSeccion('landing-page');
    
    
    if (htmlEditor && cssEditor && jsEditor) {
        runCode();
    }
    const formRegistro = document.getElementById('formulario'); // <-- USA 'formulario' para Registro
    const formLogin = document.getElementById('formularioi');    // <-- USA 'formularioi' para Login
    if (formRegistro) {
        formRegistro.addEventListener('submit', manejarRegistro);
    }
    if (formLogin) {
        formLogin.addEventListener('submit', manejarLogin);
    }
};

// ----------------------------------------------------
// FUNCIONES DE FORMULARIOS 
// ----------------------------------------------------

// Funcion para abrir el formulario de registrarse
function abrirFormulario(event) {
    event.preventDefault();
    const formulario = document.getElementById('formulario');
    if (formulario) {
        formulario.classList.remove('d-none');
        formulario.classList.add('d-flex');
        document.body.style.overflow = 'hidden'; 
    }
}
// Funcion para abrir el formulario de inicio de sesion
function abrirFormulariologin(event) {
    event.preventDefault();
    const formulario = document.getElementById('formularioi');
    if (formulario) {
        formulario.classList.remove('d-none');
        formulario.classList.add('d-flex');
        document.body.style.overflow = 'hidden'; 
    }
}

// Funcion para cerrar el formulario de registrarse
function cerrarFormulario() {
    const formulario = document.getElementById('formulario');
    if (formulario) {
        formulario.classList.remove('d-flex');
        formulario.classList.add('d-none');
        document.body.style.overflow = 'auto'; // para restablecer el scroll
    }
}
//cerrar planes
function cerrarplanes() {
    

    
    mostrarDashboard(); 
}

//cerrar formulario de iniciar sesion
function cerrarFormulariologin() {
    const formulario = document.getElementById('formularioi');
    if (formulario) {
        formulario.classList.remove('d-flex');
        formulario.classList.add('d-none');
        document.body.style.overflow = 'auto'; // para restablecer el scroll
    }
}

// ----------------------------------------------------
// FUNCIONES DE NAVEGACIÓN 
// ----------------------------------------------------

// Función central para mostrar una sección y ocultar las demás
function mostrarSeccion(idSeccion) {
    SECCIONES.forEach(id => {
        const elemento = document.getElementById(id);
        if (elemento) {
            elemento.style.display = (id === idSeccion) ? 'block' : 'none';
        }
    });

    window.scrollTo(0, 0);
}

// Funcion del boton "comienza ya" (va a codificación)
function mostrarCodificacion() {
    cerrarFormulariologin();
    cerrarFormulario();
    mostrarSeccion('codificacion');
    runCode();
}

// Funcion para regresar a la pagina de inicio
function volverLanding() {
    mostrarSeccion('landing-page');
}

// Muestra el Dashboard creado
function mostrarDashboard() {
    cerrarFormulariologin(); 
    cerrarFormulario();      
    mostrarSeccion('area-de-usuario-personalizada');
    event.preventDefault();
}

// Función para navegar a la sección de planes (desde el dashboard)
function mostrarPlanes() {
    mostrarSeccion('planes');
}


// ----------------------------------------------------
// FUNCIÓN DE COMPILACIÓN
// ----------------------------------------------------

// funcion de compilar (con el ace editor funcional)
function runCode(event) {
    if(event) event.preventDefault();
    
    if (!htmlEditor || !cssEditor || !jsEditor || !document.getElementById("preview")) {
        console.error("Los editores Ace o el iframe no están listos.");
        return;
    }

    const html = htmlEditor.getValue();
    const css = "<style>" + cssEditor.getValue() + "</style>";
    const js = jsEditor.getValue();
    const preview = document.getElementById("preview");
    
    const iframeDocument = preview.contentDocument || preview.contentWindow.document;

    iframeDocument.open();
    iframeDocument.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Preview</title>
            ${css}
        </head>
        <body>
            ${html}
            <script>${js}</script>
        </body>
        </html>
    `);
    iframeDocument.close();
}

// funcion de compilar (con el ace editor funcional)
function runCode(event) {
    if(event) event.preventDefault();
    
    if (!htmlEditor || !cssEditor || !jsEditor) {
        console.error("Ace editors are not initialized.");
        return;
    }

    const html = htmlEditor.getValue();
    const css = "<style>" + cssEditor.getValue() + "</style>";
    const js = jsEditor.getValue();
    const preview = document.getElementById("preview");
    
    
    preview.contentDocument.body.innerHTML = html + css;
    
    
    try {
    
        preview.contentWindow.eval(js); 
    } catch (e) {
        
        console.error("Error al ejecutar JavaScript en el preview:", e);
    }
}