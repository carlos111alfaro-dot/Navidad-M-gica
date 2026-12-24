
/* ==========================================
   NAVIDAD MÁGICA
   Dionel Alfaro 125 Oficial
   ========================================== */

// 1. ELEMENTOS PRINCIPALES

const nieve = document.getElementById("nieve");
const ventanaRegalo = document.getElementById("ventanaRegalo");
const tituloVentana = document.getElementById("tituloVentana");
const textoVentana = document.getElementById("textoVentana");

document.getElementById("anio").textContent = new Date().getFullYear();


// 2. MENSAJES DE LOS REGALOS

const mensajesRegalos = [
    {
        titulo: "❤️ Un regalo de amor",
        mensaje: `Que nunca te falte el amor verdadero, ese que se demuestra
        con pequeños detalles, palabras sinceras y acciones que nacen
        del corazón. Que tengas a tu lado personas que te respeten,
        te valoren y te acompañen tanto en los días felices como en
        los momentos difíciles. Que esta Navidad te recuerde que eres
        importante y que una palabra amable puede cambiarle el día
        a alguien. ¡Que el amor sea siempre el regalo más grande
        de tu vida!`
    },
    {
        titulo: "✨ Un regalo de esperanza",
        mensaje: `Si este año no fue como esperabas, no pierdas la esperanza.
        Cada amanecer trae una nueva oportunidad para aprender,
        levantarte y continuar. No todos los caminos son fáciles,
        pero cada esfuerzo sincero puede acercarte a tus sueños.
        Que esta Navidad renueve tus fuerzas, ilumine tus decisiones
        y te recuerde que todavía hay muchas páginas bonitas
        por escribir en tu historia. ¡Nunca dejes de creer en un
        mañana mejor!`
    },
    {
        titulo: "🙏 Un regalo de fe",
        mensaje: `Que el Niño Jesús bendiga tu hogar y acompañe cada paso
        de tu familia. Que te conceda fortaleza en las dificultades,
        serenidad cuando tengas preocupaciones y sabiduría para
        tomar buenas decisiones. Que la fe te ayude a mirar el futuro
        con confianza y que la oración sea un refugio de paz en
        los momentos de incertidumbre. Que nunca falten salud,
        unión, alimento y amor en tu mesa. ¡Dios bendiga tu Navidad!`
    },
    {
        titulo: "🤝 Un regalo de amistad",
        mensaje: `La amistad sincera es uno de los regalos más bonitos
        que podemos recibir. Gracias a quienes nos escuchan,
        nos animan, comparten nuestras alegrías y permanecen
        cerca cuando las cosas no salen bien. En esta Navidad
        deseo que tus amistades estén llenas de respeto, lealtad
        y buenos momentos. Y si hace tiempo no saludas a alguien
        especial, quizá hoy sea una bonita oportunidad para enviar
        un mensaje y decirle cuánto valoras su amistad.`
    }
];


// 3. ABRIR LOS REGALOS

document.querySelectorAll(".regalo").forEach((boton) => {

    boton.addEventListener("click", () => {

        const indice = Number(boton.dataset.regalo);
        const regalo = mensajesRegalos[indice];

        if (!regalo) return;

        tituloVentana.textContent = regalo.titulo;
        textoVentana.textContent = regalo.mensaje;

        ventanaRegalo.hidden = false;

        lanzarConfeti();

    });

});


// 4. CERRAR LA VENTANA

function cerrarRegalo() {
    ventanaRegalo.hidden = true;
}

document.getElementById("cerrarVentana")
    .addEventListener("click", cerrarRegalo);

document.getElementById("aceptarRegalo")
    .addEventListener("click", cerrarRegalo);

ventanaRegalo.addEventListener("click", (evento) => {

    if (evento.target === ventanaRegalo) {
        cerrarRegalo();
    }

});

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {
        cerrarRegalo();
    }

});


// 5. RETOS Y JUEGOS NAVIDEÑOS ALEATORIOS

const retosNavidenos = [

    {
        icono: "🎵",
        titulo: "¡A cantar un villancico!",
        texto: `Canta una parte de tu villancico favorito para que
        los demás intenten adivinar el nombre de la canción.
        Si están jugando en familia, pueden cantar todos juntos
        y convertir el reto en un pequeño concierto navideño.`
    },

    {
        icono: "🧠",
        titulo: "La adivinanza del árbol",
        texto: `Tengo ramas, pero no soy un árbol del bosque;
        me llenan de luces y adornos una vez al año.
        En Navidad me convierto en el centro de muchas casas.
        ¿Quién soy? ¡Respuesta: el árbol de Navidad!`
    },

    {
        icono: "🎁",
        titulo: "El regalo imaginario",
        texto: `Imagina que puedes regalarle cualquier cosa a la persona
        que tienes a tu derecha. Dile qué le regalarías y explica
        por qué lo elegiste. Recuerda que los mejores regalos
        pueden ser tiempo, compañía, cariño y buenos deseos.`
    },

    {
        icono: "⭐",
        titulo: "Un deseo de corazón",
        texto: `Cierra los ojos un instante y piensa en algo bueno
        que deseas para tu familia. Después comparte tu deseo
        en voz alta. Puede ser salud, unión, trabajo, tranquilidad,
        oportunidades o que todos puedan cumplir sus sueños.`
    },

    {
        icono: "😂",
        titulo: "¡Haz reír a todos!",
        texto: `Cuenta una anécdota graciosa que hayas vivido en
        Navidad o inventa una historia divertida relacionada
        con Papá Noel, los regalos o la cena navideña.
        Tu misión es conseguir que alguien sonría.`
    },

    {
        icono: "🎭",
        titulo: "Mímica navideña",
        texto: `Representa sin hablar a Papá Noel, un reno,
        un muñeco de nieve o alguien abriendo un regalo.
        Los demás tienen que adivinar qué estás representando.
        ¡No puedes usar palabras ni hacer sonidos!`
    },

    {
        icono: "❓",
        titulo: "Pregunta relámpago",
        texto: `¿Cómo se llama el reno famoso por tener la nariz roja?
        Piensa bien tu respuesta antes de continuar.
        ¡La respuesta es Rodolfo! Si acertaste, suma un punto
        para tu equipo y prepárate para el siguiente desafío.`
    },

    {
        icono: "💚",
        titulo: "El reto de la gratitud",
        texto: `Menciona tres cosas por las que estás agradecido
        este año. Puede ser tu familia, tus amistades, tu salud,
        tus estudios, tu trabajo o una oportunidad que recibiste.
        Después invita a otra persona a compartir su gratitud.`
    },

    {
        icono: "🔔",
        titulo: "Palabras prohibidas",
        texto: `Durante treinta segundos habla de la Navidad
        sin utilizar las palabras “Navidad”, “regalo” ni “Jesús”.
        Los demás deben escuchar con atención y avisarte
        si dices alguna de las palabras prohibidas. ¡A jugar!`
    },

    {
        icono: "📸",
        titulo: "La foto más divertida",
        texto: `Organiza una pose original para una fotografía
        navideña. Todos deben imitar tu posición: puede ser
        una estrella, un árbol, un reno o una familia de
        muñecos de nieve. ¡Guarden el recuerdo de ese momento!`
    },

    {
        icono: "🍪",
        titulo: "El desafío de los sabores",
        texto: `Tienes cinco segundos para nombrar tres comidas
        típicas de las fiestas navideñas. Puedes mencionar
        platos de tu región, postres, galletas o bebidas.
        ¡No repitas las respuestas de los demás!`
    },

    {
        icono: "🤗",
        titulo: "Un mensaje bonito",
        texto: `Elige a una persona del grupo y dile algo bueno
        que admires de ella. Puede ser su generosidad,
        su alegría, su esfuerzo o la forma en que ayuda
        a los demás. ¡Compartir palabras sinceras también
        es una manera de regalar felicidad!`
    },

    {
        icono: "🙏",
        titulo: "Un deseo de bendición",
        texto: `Dedica unas palabras de bendición para todas las
        familias. Pide por la salud, la paz, el trabajo,
        la protección de los niños y el consuelo de quienes
        extrañan a alguien. Que este reto nos recuerde
        la importancia de pensar también en los demás.`
    },

    {
        icono: "🎄",
        titulo: "Cinco cosas navideñas",
        texto: `Nombra cinco cosas que relacionas con la Navidad
        antes de que termine la cuenta regresiva de diez
        segundos. ¡No puedes repetir ninguna palabra!
        Invita a alguien más a intentarlo y compara sus respuestas.`
    },

    {
        icono: "❤️",
        titulo: "Un acto de bondad",
        texto: `Propón una acción solidaria que puedas realizar
        antes de terminar el año. Puede ser visitar a alguien
        que esté solo, ayudar a una familia, compartir alimentos
        o escuchar a una persona que necesite compañía.
        ¡La bondad convierte cualquier día en algo especial!`
    },

    {
        icono: "🎶",
        titulo: "Tararea la canción",
        texto: `Elige una canción navideña y tararea su melodía
        sin decir la letra. Los demás deben adivinar cuál es.
        Si nadie lo consigue, puedes dar una pista relacionada
        con el título o con una parte de la canción.`
    },

    {
        icono: "🌟",
        titulo: "Un recuerdo inolvidable",
        texto: `Comparte un recuerdo bonito de una Navidad pasada.
        Puede ser una reunión familiar, una sorpresa,
        un regalo inesperado o un momento que te hizo feliz.
        Escuchemos las historias de los demás con cariño.`
    },

    {
        icono: "🎅",
        titulo: "El mensaje de Papá Noel",
        texto: `Imagina que eres Papá Noel y debes enviar un mensaje
        de treinta segundos a todas las personas del mundo.
        ¿Qué les dirías para que haya más paz, generosidad
        y unión? ¡Este es tu momento para dar un discurso!`
    }

];

let ultimoReto = -1;
let cantidadRetos = 0;

document.getElementById("nuevoReto").addEventListener("click", () => {

    let indice;

    do {
        indice = Math.floor(Math.random() * retosNavidenos.length);
    } while (
        retosNavidenos.length > 1 &&
        indice === ultimoReto
    );

    ultimoReto = indice;
    cantidadRetos++;

    const reto = retosNavidenos[indice];

    document.getElementById("iconoJuego").textContent = reto.icono;
    document.getElementById("tituloJuego").textContent = reto.titulo;
    document.getElementById("textoJuego").textContent =
        reto.texto.replace(/\s+/g, " ").trim();

    document.getElementById("contadorJuego").textContent =
        `Reto número ${cantidadRetos}. ¡Sigue jugando y compartiendo alegría!`;

    lanzarConfeti();

});


// 6. NIEVE ANIMADA

function crearNieve() {

    // Evitamos demasiados elementos en teléfonos.
    const cantidad = window.innerWidth < 600 ? 25 : 50;

    for (let i = 0; i < cantidad; i++) {

        const copo = document.createElement("span");

        copo.className = "copo";

        copo.textContent = Math.random() > 0.5 ? "❄" : "·";

        copo.style.left = `${Math.random() * 100}%`;

        copo.style.fontSize =
            `${Math.random() * 12 + 8}px`;

        copo.style.animationDuration =
            `${Math.random() * 9 + 7}s`;

        copo.style.animationDelay =
            `${Math.random() * -15}s`;

        nieve.appendChild(copo);

    }

}

crearNieve();


// 7. CONFETI Y EFECTOS DE CELEBRACIÓN

function lanzarConfeti() {

    const simbolos = ["✦", "❄", "✧", "•"];

    const colores = [
        "#f4d58b",
        "#fff8e9",
        "#c7434c",
        "#69b68a"
    ];

    for (let i = 0; i < 45; i++) {

        const pieza = document.createElement("span");

        pieza.className = "confeti";

        pieza.textContent =
            simbolos[Math.floor(Math.random() * simbolos.length)];

        pieza.style.left = `${Math.random() * 100}%`;

        pieza.style.color =
            colores[Math.floor(Math.random() * colores.length)];

        pieza.style.animationDelay = `${Math.random() * 0.7}s`;

        pieza.style.fontSize =
            `${Math.random() * 12 + 8}px`;

        document.body.appendChild(pieza);

        setTimeout(() => {
            pieza.remove();
        }, 3500);

    }

}


// 8. BOTÓN PARA ACTIVAR LA MAGIA

document.getElementById("botonMagia").addEventListener("click", () => {

    lanzarConfeti();

    const boton = document.getElementById("botonMagia");

    boton.textContent = "✨ ¡La magia está en tu corazón!";

    setTimeout(() => {

        boton.textContent = "✨ ¡Haz brillar la Navidad!";

    }, 2200);

});


// 9. COMPARTIR LA FELICITACIÓN

document.getElementById("compartir").addEventListener("click", async () => {

    const estado = document.getElementById("estadoCompartir");

    const datosCompartir = {
        title: "Feliz Nochebuena y Feliz Navidad",
        text: "🎄✨ Que la paz de Jesús ilumine tu hogar y que esta Navidad traiga amor, salud, esperanza y bendiciones para ti y toda tu familia. Con cariño, Dionel Alfaro 125 Oficial.",
        url: window.location.href
    };

    try {

        if (navigator.share) {

            await navigator.share(datosCompartir);

            estado.textContent =
                "¡Gracias por compartir la magia de la Navidad! ❤️";

        } else if (
            navigator.clipboard &&
            window.isSecureContext
        ) {

            await navigator.clipboard.writeText(
                `${datosCompartir.text}\n${datosCompartir.url}`
            );

            estado.textContent =
                "¡Mensaje y enlace copiados! Ya puedes compartirlos.";

        } else {

            estado.textContent =
                "Copia el enlace de la barra del navegador y compártelo con tus familiares y amigos.";

        }

    } catch (error) {

        if (error.name !== "AbortError") {

            estado.textContent =
                "Puedes copiar el enlace de esta página y enviarlo a quien quieras.";

        }

    }

});


// 10. SONIDO OPCIONAL

// El sonido se activa solamente después de pulsar el botón.
// No se reproduce automáticamente al entrar en la página.

const botonMusica = document.getElementById("botonMusica");

let audioContexto = null;
let musicaActiva = false;
let temporizadorMusica = null;
let notaActual = 0;

const notas = [
    523.25,
    659.25,
    783.99,
    659.25,
    587.33,
    698.46,
    880,
    698.46
];

function reproducirNota() {

    if (!musicaActiva || !audioContexto) return;

    const oscilador = audioContexto.createOscillator();
    const volumen = audioContexto.createGain();

    oscilador.type = "sine";

    oscilador.frequency.value =
        notas[notaActual % notas.length];

    volumen.gain.setValueAtTime(
        0.0001,
        audioContexto.currentTime
    );

    volumen.gain.exponentialRampToValueAtTime(
        0.035,
        audioContexto.currentTime + 0.04
    );

    volumen.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContexto.currentTime + 0.4
    );

    oscilador.connect(volumen);
    volumen.connect(audioContexto.destination);

    oscilador.start();

    oscilador.stop(audioContexto.currentTime + 0.42);

    notaActual++;

}

botonMusica.addEventListener("click", async () => {

    if (!musicaActiva) {

        const ClaseAudio =
            window.AudioContext || window.webkitAudioContext;

        if (!ClaseAudio) {

            botonMusica.textContent = "Audio no disponible";

            return;

        }

        audioContexto = audioContexto || new ClaseAudio();

        if (audioContexto.state === "suspended") {

            await audioContexto.resume();

        }

        musicaActiva = true;

        botonMusica.textContent = "♫ Silenciar";

        reproducirNota();

        temporizadorMusica = setInterval(
            reproducirNota,
            480
        );

    } else {

        musicaActiva = false;

        clearInterval(temporizadorMusica);

        botonMusica.textContent = "♫ Activar música";

    }

});


// 11. MENSAJE DE BIENVENIDA EN CONSOLA

console.log(
    "🎄 Bienvenido a Navidad Mágica — Dionel Alfaro 125 Oficial. ¡Felices fiestas!"
);
