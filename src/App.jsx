import { useState, useEffect } from "react";

/* ────────────────────────────────────────────────────────────────
   DATOS — Ane Fernández de Retana
──────────────────────────────────────────────────────────────── */
const PERFIL = {
  nombre: "Ane Fernández de Retana",
  email: "aneefdr@gmail.com",
  linkedin: "https://linkedin.com/in/ane-fernandez-de-retana-03147029b",
  linkedinLabel: "in/ane-fernandez-de-retana",
  instagram: "https://instagram.com/aneefdr",
  instagramLabel: "@aneefdr",
  // Discord: solo se muestra el nombre de usuario, sin enlace directo
  discordUser: "anefdr",
  // Sube tus dos CV en PDF a la carpeta pública del proyecto con estos nombres (o cambia las rutas):
  cvEs: "/cv-ane-fernandez-de-retana-es.pdf",
  cvEn: "/cv-ane-fernandez-de-retana-en.pdf",
  // Redes del pie de página: rellena las que tengas y deja en null las que no
  // (solo se muestran los iconos con enlace, excepto Discord que es informativo)
  github: "https://github.com/c4r0nt",
  youtube: null, // ej. "https://youtube.com/@tucanal"
  spotifyPerfil: "https://open.spotify.com/user/anetepete",
};

/* Textos en ambos idiomas */
const T = {
  es: {
    nav: { home: "Inicio", about: "Sobre mí", contact: "Contacto" },
    saludo: "hola, soy Ane",
    rol: "Apasionada de la Ciberseguridad & Desarrolladora",
    ubicacion: "Vitoria-Gasteiz, Euskadi — España",
    bio: "De técnico de soporte a analista de ciberseguridad: una trayectoria construida puesto a puesto hasta el rol actual de Junior Consultant en Thales Cybersecurity Services.",
    datosRapidos: [
      { label: "Rol actual", value: "Junior Consultant" },
      { label: "Empresa", value: "Thales" },
      { label: "Formación", value: "EGIBIDE" },
      { label: "Idiomas", value: "ES / EN" },
    ],
    experiencia: "Experiencia",
    educacion: "Educación",
    proyectos: "Proyectos",
    verTodos: "Ver todos los proyectos",
    proyectosSub: "Herramientas de seguridad que he ido construyendo.",
    volver: "← Volver",
    galeria: "Galería",
    ampliar: "Ampliar imagen",
    cerrar: "Cerrar",
    descargarCV: "Descargar CV",
    aboutTitle: "Sobre mí",
    aboutSub: "Quién soy.",
    sobreMi:
      "Me formé como Especialista en Ciberseguridad y en Administración de Sistemas y Redes en EGIBIDE, así que combino una base sólida en sistemas y redes con un interés activo en la seguridad ofensiva y defensiva. Mi recorrido —de soporte técnico a consultoría de ciberseguridad en Thales— ha sido una progresión deliberada: cada puesto ha sumado una capa técnica sobre la anterior. Lo que empezó trasteando con Kali en una máquina virtual acabó convirtiéndose en mi camino profesional.",
    skills: "Habilidades",
    certs: "Certificaciones",
    contactTitle: "Contacto",
    contactSub: "Hablemos.",
    contactIntro: "Puedes contactarme a través de cualquiera de estas plataformas.",
    bookTitle: "Reserva una llamada",
    bookIntro: "Elige el día y la hora que mejor te venga y te confirmaré la llamada por correo.",
    slotElegido: "Has elegido:",
    solicitar: "Solicitar llamada",
    confirmNota: "Al enviar se abrirá tu correo con los datos de la cita; te responderé confirmando la llamada.",
    meses: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
    dias: ["lu", "ma", "mi", "ju", "vi", "sá", "do"],
    emailSubject: (fecha, hora) => `Solicitud de llamada — ${fecha} a las ${hora}`,
    emailBody: (fecha, hora) =>
      `Hola Ane,%0D%0A%0D%0AMe gustaría tener una llamada contigo el ${fecha} a las ${hora}.%0D%0A%0D%0AUn saludo,`,
    copyright: "Todos los derechos reservados.",
  },
  en: {
    nav: { home: "Home", about: "About", contact: "Contact" },
    saludo: "hi, I'm Ane",
    rol: "Cybersecurity Enthusiast & Developer",
    ubicacion: "Vitoria-Gasteiz, Basque Country — Spain",
    bio: "From support technician to cybersecurity analyst: a career built role by role up to the current position of Junior Consultant at Thales Cybersecurity Services.",
    datosRapidos: [
      { label: "Current role", value: "Junior Consultant" },
      { label: "Company", value: "Thales" },
      { label: "Education", value: "EGIBIDE" },
      { label: "Languages", value: "ES / EN" },
    ],
    experiencia: "Experience",
    educacion: "Education",
    proyectos: "Projects",
    verTodos: "See all projects",
    proyectosSub: "Security tools I have been building.",
    volver: "← Back",
    galeria: "Gallery",
    ampliar: "Enlarge image",
    cerrar: "Close",
    descargarCV: "Download CV",
    aboutTitle: "About",
    aboutSub: "Who I am.",
    sobreMi:
      "I trained as a Cybersecurity Specialist and in Systems and Network Administration at EGIBIDE, so I combine a solid systems and networking background with an active interest in offensive and defensive security. My path —from technical support to cybersecurity consulting at Thales— has been a deliberate progression: each role added a technical layer on top of the previous one. What started as tinkering with Kali in a virtual machine ended up becoming my career.",
    skills: "Skills",
    certs: "Certifications",
    contactTitle: "Contact",
    contactSub: "Let's connect.",
    contactIntro: "Connect with me through any of these platforms.",
    bookTitle: "Book a Call",
    bookIntro: "Pick the day and time that suits you best and I'll confirm the call by email.",
    slotElegido: "You picked:",
    solicitar: "Request call",
    confirmNota: "Sending will open your email client with the appointment details; I'll reply to confirm the call.",
    meses: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    dias: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    emailSubject: (fecha, hora) => `Call request — ${fecha} at ${hora}`,
    emailBody: (fecha, hora) =>
      `Hi Ane,%0D%0A%0D%0AI'd like to have a call with you on ${fecha} at ${hora}.%0D%0A%0D%0ABest regards,`,
    copyright: "All rights reserved.",
  },
};

/* Timeline: punto de color, cargo en cursiva y fechas (bilingüe) */
const EXPERIENCIA_TL = [
  {
    color: "#3b82f6",
    entidad: "Thales Cybersecurity Services",
    cargo: { es: "Junior Consultant · España/Portugal", en: "Junior Consultant · Spain/Portugal" },
    fecha: { es: "2026 - Actualidad", en: "2026 - Now" },
  },
  {
    color: "#eab308",
    entidad: "Entelgy",
    cargo: { es: "Técnico de soporte de equipos informáticos", en: "IT Equipment Support Technician" },
    fecha: { es: "2024 - 2026", en: "2024 - 2026" },
  },
  {
    color: "#22c55e",
    entidad: "Bullhost Cloud Services",
    cargo: { es: "Analista de ciberseguridad (Prácticas)", en: "Cybersecurity Analyst (Internship)" },
    fecha: { es: "2025 - 2025", en: "2025 - 2025" },
  },
  {
    color: "#ef4444",
    entidad: "Liof Pharma",
    cargo: { es: "Técnico de sistemas (Prácticas)", en: "Systems Technician (Internship)" },
    fecha: { es: "2024 - 2024", en: "2024 - 2024" },
  },
  {
    color: "#f97316",
    entidad: "Naroa Informática",
    cargo: { es: "Especialista en soporte técnico (Prácticas)", en: "Technical Support Specialist (Internship)" },
    fecha: { es: "2022 - 2022", en: "2022 - 2022" },
  },
];

const EDUCACION_TL = [
  {
    color: "#a855f7",
    entidad: "EGIBIDE",
    cargo: { es: "Especialista en Ciberseguridad · Grado Superior", en: "Cybersecurity Specialist · Higher Degree" },
    fecha: { es: "2024 - 2025", en: "2024 - 2025" },
  },
  {
    color: "#06b6d4",
    entidad: "EGIBIDE",
    cargo: { es: "Administración de Sistemas y Redes · CFGS", en: "Systems & Network Administration · Higher VET" },
    fecha: { es: "2022 - 2024", en: "2022 - 2024" },
  },
  {
    color: "#ec4899",
    entidad: "C.I.F.P. Ciudad Jardín L.H.I.I.",
    cargo: { es: "Data Entry / Microcomputer Applications · CFGM", en: "Data Entry / Microcomputer Applications · Intermediate VET" },
    fecha: { es: "2020 - 2022", en: "2020 - 2022" },
  },
];

/* Proyectos reales de Ane.
   Cada proyecto tiene su propia página de detalle:
   - contenido: párrafos largos explicando el proyecto (es/en)
   - imagenes: capturas; pon la ruta en src (ej. "/img/cybertoolkit-1.png")
     o déjalo en null para mostrar un marcador de posición */
const PROYECTOS = [
  {
    id: "cybertoolkit",
    nombre: { es: "CyberToolKit", en: "CyberToolKit" },
    desc: {
      es: "Framework de pentesting en Bash con menú interactivo que unifica 7 fases de una auditoría en una sola herramienta.",
      en: "Bash pentesting framework with an interactive menu that unifies 7 phases of an audit into a single tool.",
    },
    pills: [
      { name: "Bash", color: "#374151" },
      { name: "Nmap", color: "#ef4444" },
      { name: "Metasploit", color: "#3b82f6" },
      { name: "Hashcat", color: "#f59e0b" },
      { name: "Linux", color: "#f97316" },
    ],
    contenido: {
      es: [
        "CyberToolKit es una herramienta de línea de comandos que escribí en Bash para agrupar, bajo un único menú interactivo, las tareas que más se repiten durante una auditoría de seguridad. La idea nació de la práctica: cansada de encadenar comandos sueltos y recordar la sintaxis de cada utilidad, quise automatizar el flujo completo en un script cómodo y reutilizable.",
        "La herramienta comprueba que se ejecute como root y ofrece un instalador que prepara todas las dependencias de golpe (nmap, john, hashcat, hashid, fping, wfuzz, exiftool, Metasploit y el diccionario rockyou), de modo que en una máquina nueva queda operativa en cuestión de minutos.",
        "A partir de ahí, el menú cubre siete módulos que siguen el orden natural de un pentest:",
        "· Análisis de logs — parsea registros de Nginx y Apache con awk y grep para detectar IPs sospechosas: peticiones a horas inusuales (00:00–06:00), errores 404 repetidos, direcciones con un volumen anómalo de solicitudes e intentos de acceso a rutas sensibles (/etc/, /var/, /proc/), con opción de exportar el informe a fichero.",
        "· Ataque de diccionario — identifica el tipo de hash con hashid y lo craquea con Hashcat o John the Ripper, dejando elegir el modo/formato y el diccionario, y extrae automáticamente la contraseña descifrada.",
        "· Fingerprinting — descubre hosts activos en la red con fping y lanza escaneos de puertos y servicios con Nmap, incluyendo scripts NSE adicionales (vuln, default…) y guardado de resultados.",
        "· Footprinting — extrae, muestra y edita metadatos de ficheros con exiftool, útil en fases de reconocimiento y análisis forense.",
        "· Fuzzing — descubrimiento de directorios y recursos web con Wfuzz o Gobuster (o una herramienta personalizada), con diccionarios configurables.",
        "· Ataque con Metasploit — asistente que busca exploits y payloads compatibles para un servicio, genera el archivo .rc y lanza msfconsole de forma guiada.",
        "Como ejercicio de seguridad sobre mi propio código, revisé la herramienta y corregí una inyección de comandos en el módulo de fuzzing: la opción de herramienta personalizada usaba eval sobre la entrada del usuario, así que la sustituí por una lista blanca de utilidades permitidas y ejecución mediante array (sin eval), de forma que los metacaracteres de shell ya no se interpretan. Auditar tu propio trabajo es parte del oficio.",
        "El proyecto me sirvió para consolidar Bash a un nivel serio (funciones, gestión de errores, validación de entradas, colores ANSI) y, sobre todo, para entender de punta a punta cómo se encadenan las fases de una auditoría real.",
      ],
      en: [
        "CyberToolKit is a command-line tool I wrote in Bash to gather, under a single interactive menu, the tasks that come up most often during a security audit. The idea came from practice: tired of chaining loose commands and remembering the syntax of each utility, I wanted to automate the whole workflow into one convenient, reusable script.",
        "The tool checks that it runs as root and offers an installer that sets up every dependency at once (nmap, john, hashcat, hashid, fping, wfuzz, exiftool, Metasploit and the rockyou wordlist), so a fresh machine is ready in minutes.",
        "From there, the menu covers seven modules following the natural order of a pentest:",
        "· Log analysis — parses Nginx and Apache logs with awk and grep to spot suspicious IPs: requests at unusual hours (00:00–06:00), repeated 404s, addresses with an abnormal request volume and attempts to reach sensitive paths (/etc/, /var/, /proc/), with an option to export the report.",
        "· Dictionary attack — identifies the hash type with hashid and cracks it with Hashcat or John the Ripper, letting you pick mode/format and wordlist, and extracts the cracked password automatically.",
        "· Fingerprinting — discovers live hosts with fping and runs port/service scans with Nmap, including extra NSE scripts (vuln, default…) and result saving.",
        "· Footprinting — extracts, shows and edits file metadata with exiftool, useful for reconnaissance and forensic stages.",
        "· Fuzzing — web directory and resource discovery with Wfuzz or Gobuster (or a custom tool), with configurable wordlists.",
        "· Metasploit attack — a wizard that searches compatible exploits and payloads for a service, generates the .rc file and launches msfconsole in a guided way.",
        "As a security exercise on my own code, I reviewed the tool and fixed a command injection in the fuzzing module: the custom-tool option used eval on user input, so I replaced it with an allowlist of permitted utilities and array-based execution (no eval), so shell metacharacters are no longer interpreted. Auditing your own work is part of the job.",
        "This project helped me consolidate Bash at a serious level (functions, error handling, input validation, ANSI colors) and, above all, to understand end to end how the phases of a real audit connect.",
      ],
    },
    imagenes: [
      { src: "/img/cybertoolkit-menu.png", caption: { es: "Menú principal de CyberToolKit", en: "CyberToolKit main menu" } },
      { src: "/img/cybertoolkit-logs.png", caption: { es: "Módulo de análisis de logs", en: "Log analysis module" } },
    ],
    link: "https://github.com/c4r0nt/CyberToolKit",
  },
  {
    id: "phishcheck",
    nombre: { es: "PhishCheck", en: "PhishCheck" },
    desc: {
      es: "Analizador de phishing en Python: evalúa cabeceras (SPF/DKIM/DMARC) y URLs de un .eml y da una puntuación de riesgo.",
      en: "Python phishing analyzer: inspects headers (SPF/DKIM/DMARC) and URLs of an .eml and returns a risk score.",
    },
    pills: [
      { name: "Python", color: "#3b82f6" },
      { name: "Email security", color: "#8b5cf6" },
      { name: "DFIR", color: "#ef4444" },
    ],
    contenido: {
      es: [
        "PhishCheck es una herramienta en Python que analiza correos de phishing de forma estática y segura: recibe un fichero .eml y devuelve una puntuación de riesgo (BAJO / MEDIO / ALTO) a partir de las señales sospechosas que encuentra. No se conecta a Internet ni ejecuta nada del correo, solo lo inspecciona.",
        "En las cabeceras revisa la autenticación SPF, DKIM y DMARC, detecta spoofing del remitente (cuando Reply-To o Return-Path no coinciden con From), nombres visibles que fingen un dominio distinto del real, y lenguaje de urgencia o ingeniería social en el asunto.",
        "En las URLs del cuerpo detecta enlaces a IPs en lugar de dominios, acortadores que ocultan el destino, TLDs frecuentemente abusados (.zip, .top, .tk…), dominios con estructura sospechosa y ataques homógrafos con Punycode.",
        "El resultado se muestra con colores en la terminal y una barra de riesgo, y también admite salida en JSON para integrarlo en otros flujos. Nació al hilo de mi certificación de Proofpoint en seguridad de correo con IA, aplicando de forma práctica lo aprendido sobre cómo se construyen y se detectan las campañas de phishing.",
      ],
      en: [
        "PhishCheck is a Python tool that analyzes phishing emails statically and safely: it takes an .eml file and returns a risk score (LOW / MEDIUM / HIGH) based on the suspicious signals it finds. It never connects to the Internet nor executes anything from the email, it only inspects it.",
        "In the headers it checks SPF, DKIM and DMARC authentication, detects sender spoofing (when Reply-To or Return-Path don't match From), display names faking a different domain, and urgency or social-engineering language in the subject.",
        "In the body URLs it detects links to IPs instead of domains, shorteners hiding the destination, commonly abused TLDs (.zip, .top, .tk…), suspicious domain structures and homograph attacks using Punycode.",
        "Results are shown with colors and a risk bar in the terminal, and it also supports JSON output to plug into other workflows. It was born alongside my Proofpoint certification in AI email security, putting into practice what I learned about how phishing campaigns are built and detected.",
      ],
    },
    imagenes: [
      { src: "/img/phishcheck-report.png", caption: { es: "Informe de un correo de phishing", en: "Phishing email report" } },
      { src: "/img/phishcheck-json.png", caption: { es: "Salida en JSON para integrar con otras herramientas", en: "JSON output to integrate with other tools" } },
    ],
    link: "https://github.com/c4r0nt/PhishCheck",
  },
  {
    id: "netscope",
    nombre: { es: "NetScope", en: "NetScope" },
    desc: {
      es: "Auditor de red asíncrono en Python: descubre hosts y escanea puertos identificando servicios por banner.",
      en: "Async network auditor in Python: discovers hosts and scans ports, fingerprinting services by banner.",
    },
    pills: [
      { name: "Python", color: "#3b82f6" },
      { name: "asyncio", color: "#0ea5e9" },
      { name: "Networking", color: "#22c55e" },
    ],
    contenido: {
      es: [
        "NetScope es un auditor de red escrito en Python que descubre hosts vivos y escanea puertos identificando los servicios por el fingerprint del banner. Está construido sobre asyncio, así que es rápido incluso con muchos puertos, y ofrece la salida en tres formatos —consola, JSON y CSV— lista para integrar en pipelines o en un SIEM.",
        "El descubrimiento de hosts se hace por TCP ping en lugar de ICMP, lo que permite funcionar sin privilegios de root, y admite notación CIDR para barrer redes enteras (192.168.1.0/24). Para el fingerprint de servicios combina el puerto conocido con el banner real, dando prioridad al banner como evidencia frente a la simple convención del número de puerto.",
        "En el diseño cuidé cosas propias de una herramienta seria: un asyncio.Semaphore para acotar la concurrencia y no saturar el objetivo, la salida desacoplada del escaneo (para poder añadir formatos nuevos fácilmente) y una suite de tests que levanta servidores TCP reales en localhost, de forma que las pruebas no escanean nada externo.",
        "Es la evolución natural del módulo de fingerprinting de CyberToolKit: lo que allí era un script en Bash, aquí es un paquete Python instalable, asíncrono y con tests.",
      ],
      en: [
        "NetScope is a network auditor written in Python that discovers live hosts and scans ports, identifying services by their banner fingerprint. It's built on asyncio, so it's fast even with many ports, and offers output in three formats —console, JSON and CSV— ready to integrate into pipelines or a SIEM.",
        "Host discovery uses TCP ping instead of ICMP, which lets it run without root privileges, and supports CIDR notation to sweep whole networks (192.168.1.0/24). For service fingerprinting it combines the known port with the real banner, prioritising the banner as evidence over the mere convention of the port number.",
        "In the design I took care of things you'd expect from a serious tool: an asyncio.Semaphore to bound concurrency and avoid overwhelming the target, output decoupled from scanning (so new formats are easy to add), and a test suite that spins up real TCP servers on localhost, so tests never scan anything external.",
        "It's the natural evolution of CyberToolKit's fingerprinting module: what was a Bash script there is here an installable, asynchronous Python package with tests.",
      ],
    },
    imagenes: [
      { src: "/img/netscope-scan.png", caption: { es: "Escaneo de puertos y descubrimiento de hosts", en: "Port scan and host discovery" } },
      { src: "/img/netscope-json.png", caption: { es: "Salida en JSON, lista para un SIEM o pipeline", en: "JSON output, ready for a SIEM or pipeline" } },
    ],
    link: "https://github.com/c4r0nt/netscope",
  },
  {
    id: "osintguard",
    nombre: { es: "OSINTGuard", en: "OSINTGuard" },
    desc: {
      es: "Kit defensivo de auto-auditoría OSINT: revisa qué expones tú (metadatos, brechas, huella de usuario) antes de que lo vea otro.",
      en: "Defensive OSINT self-audit kit: check what you expose (metadata, breaches, username footprint) before someone else does.",
    },
    pills: [
      { name: "Python", color: "#3b82f6" },
      { name: "OSINT", color: "#8b5cf6" },
      { name: "Privacidad", color: "#ef4444" },
    ],
    contenido: {
      es: [
        "OSINTGuard es un kit defensivo que reúne tres herramientas para auditar tu propia exposición pública antes de que lo haga otra persona. Está pensado desde el respeto a la privacidad: no geolocaliza personas, no agrega dossiers ni extrae datos de perfiles; solo comprueba lo que tú mismo expones.",
        "El módulo exif analiza los metadatos de una foto (GPS, dispositivo, fecha, software) y avisa de qué está filtrando, con un resumen de riesgos de privacidad y recordatorio de limpiarlos antes de publicar.",
        "El módulo breach comprueba si una contraseña ha aparecido en brechas conocidas usando el modelo de k-anonymity de Pwned Passwords: calcula el hash SHA-1 y solo envía los cinco primeros caracteres del hash, de modo que la contraseña nunca sale del equipo. También comprueba emails contra HaveIBeenPwned.",
        "El módulo footprint revisa en qué plataformas públicas existe un nombre de usuario, marcando encontrado / no existe / incierto, y avisando de los sitios que pueden dar falsos positivos.",
        "Técnicamente, las funciones de red se inyectan en los módulos, lo que permite testear toda la lógica sin tocar internet: los tests generan una imagen con GPS real, mockean la red en las comprobaciones de brechas y validan la huella contra un perfil real. Ningún test consulta datos de terceros.",
      ],
      en: [
        "OSINTGuard is a defensive kit bringing together three tools to audit your own public exposure before someone else does. It's designed with privacy in mind: it doesn't geolocate people, build dossiers or extract profile data; it only checks what you yourself expose.",
        "The exif module analyses a photo's metadata (GPS, device, date, software) and warns what it's leaking, with a privacy risk summary and a reminder to strip it before publishing.",
        "The breach module checks whether a password has appeared in known breaches using Pwned Passwords' k-anonymity model: it computes the SHA-1 hash and only sends the first five characters, so the password never leaves your machine. It also checks emails against HaveIBeenPwned.",
        "The footprint module checks which public platforms a username exists on, marking found / not found / uncertain, and warning about sites that can give false positives.",
        "Technically, the network functions are injected into the modules, which lets all the logic be tested without touching the internet: tests generate an image with real GPS, mock the network in breach checks and validate the footprint against a real profile. No test queries third-party data.",
      ],
    },
    imagenes: [
      { src: "/img/osintguard-exif.png", caption: { es: "Análisis EXIF con detección de GPS y riesgos", en: "EXIF analysis with GPS and risk detection" } },
      { src: "/img/osintguard-breach.png", caption: { es: "Comprobación de brechas (k-anonymity) y huella de usuario", en: "Breach check (k-anonymity) and username footprint" } },
    ],
    link: "https://github.com/c4r0nt/osintguard",
  },
];


const SKILLS = [
  {
    grupo: { es: "Ciberseguridad", en: "Cybersecurity" },
    pills: [
      { name: { es: "Hacking ético", en: "Ethical hacking" }, color: "#ef4444" },
      { name: { es: "Seguridad de sistemas", en: "Systems security" }, color: "#3b82f6" },
      { name: { es: "Seguridad de la información", en: "Information security" }, color: "#8b5cf6" },
      { name: { es: "Operaciones de seguridad TI", en: "IT security operations" }, color: "#0ea5e9" },
      { name: { es: "Gestión de incidencias", en: "Incident management" }, color: "#f59e0b" },
    ],
  },
  {
    grupo: { es: "Sistemas y redes", en: "Systems & networks" },
    pills: [
      { name: { es: "Linux", en: "Linux" }, color: "#f97316" },
      { name: { es: "Windows", en: "Windows" }, color: "#0ea5e9" },
      { name: { es: "macOS Server", en: "macOS Server" }, color: "#6b7280" },
      { name: { es: "Cisco Networking", en: "Cisco Networking" }, color: "#0891b2" },
      { name: { es: "Administración de sistemas", en: "Systems administration" }, color: "#22c55e" },
    ],
  },
  {
    grupo: { es: "Cloud & scripting", en: "Cloud & scripting" },
    pills: [
      { name: { es: "AWS", en: "AWS" }, color: "#f59e0b" },
      { name: { es: "Bash", en: "Bash" }, color: "#374151" },
      { name: { es: "PowerShell", en: "PowerShell" }, color: "#2563eb" },
      { name: { es: "Microsoft 365", en: "Microsoft 365" }, color: "#dc2626" },
    ],
  },
  {
    grupo: { es: "Desarrollo & datos", en: "Development & data" },
    pills: [
      { name: { es: "Python", en: "Python" }, color: "#3b82f6" },
      { name: { es: "JavaScript", en: "JavaScript" }, color: "#eab308" },
      { name: { es: "PHP", en: "PHP" }, color: "#8b5cf6" },
      { name: { es: "HTML", en: "HTML" }, color: "#f97316" },
      { name: { es: "CSS", en: "CSS" }, color: "#0ea5e9" },
      { name: { es: "MySQL", en: "MySQL" }, color: "#0891b2" },
      { name: { es: "Oracle Database", en: "Oracle Database" }, color: "#dc2626" },
    ],
  },
  {
    grupo: { es: "Idiomas", en: "Languages" },
    pills: [
      { name: { es: "Español (nativo)", en: "Spanish (native)" }, color: "#22c55e" },
      { name: { es: "Inglés (profesional básico)", en: "English (basic professional)" }, color: "#3b82f6" },
    ],
  },
];

const CERTIFICACIONES = [
  { nombre: "Proofpoint Certified AI Email Security Specialist", org: "Proofpoint", fecha: "2026–2028" },
  { nombre: { es: "Seguridad de Terminales", en: "Endpoint Security" }, org: "Cisco Networking Academy" },
  { nombre: { es: "Dispositivos de Red y Configuración Inicial", en: "Network Devices & Initial Configuration" }, org: "Cisco Networking Academy" },
  { nombre: { es: "Conceptos básicos de redes", en: "Networking Basics" }, org: "Cisco Networking Academy" },
  { nombre: "Introduction to Cybersecurity", org: "Cisco Networking Academy" },
];

/* helper: texto bilingüe o simple */
const tx = (v, lang) => (typeof v === "object" && v !== null && !Array.isArray(v) ? v[lang] : v);

/* ────────────────────────────────────────────────────────────────
   UTILIDADES
──────────────────────────────────────────────────────────────── */
const FadeIn = ({ children, delay = 0 }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(20px)",
        transition: "opacity .5s ease, transform .5s ease",
      }}
    >
      {children}
    </div>
  );
};

const TypeAnimation = ({ text }) => {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setOut("");
    setDone(false);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, 55);
    return () => clearInterval(id);
  }, [text]);
  const [blink, setBlink] = useState(true);
  useEffect(() => {
    const id = setInterval(() => setBlink((b) => !b), 500);
    return () => clearInterval(id);
  }, []);
  return (
    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
      {out}
      <span style={{ opacity: done ? (blink ? 1 : 0) : 1 }}>|</span>
    </h1>
  );
};

/* ────────────────────────────────────────────────────────────────
   NAVBAR — tema + idioma
──────────────────────────────────────────────────────────────── */
const Navbar = ({ page, setPage, dark, setDark, lang, setLang, t }) => {
  const items = [
    { path: "home", label: t.nav.home },
    { path: "about", label: t.nav.about },
    { path: "contact", label: t.nav.contact },
  ];
  return (
    <header className="w-full">
      <nav className="max-w-2xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <button onClick={() => setPage("home")} className="flex items-center" aria-label="Inicio">
          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" strokeLinejoin="round" />
            <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex items-center space-x-1">
          {items.map((item) => (
            <button
              key={item.path}
              onClick={() => setPage(item.path)}
              className={`px-3 py-2 text-sm rounded-lg relative transition-colors ${
                page === item.path
                  ? dark ? "text-white" : "text-gray-900"
                  : dark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"
              }`}
              style={{
                backgroundColor:
                  page === item.path ? (dark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.05)") : "transparent",
                transition: "background-color .3s ease, color .2s ease",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {/* botón de idioma, junto al de la luz */}
          <button
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            className={`px-2 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              dark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"
            }`}
            aria-label="Cambiar idioma"
            title={lang === "es" ? "Switch to English" : "Cambiar a español"}
          >
            {lang === "es" ? "EN" : "ES"}
          </button>

          <button
            onClick={() => setDark(!dark)}
            className={`p-2 rounded-lg transition-colors ${dark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"}`}
            aria-label="Cambiar tema"
          >
            {dark ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};

/* ────────────────────────────────────────────────────────────────
   HOME
──────────────────────────────────────────────────────────────── */
/* solo la lista del timeline (sin columna de título), para reutilizar dentro de About */
const TimelineList = ({ dark, items, lang }) => (
  <div className="relative pl-5">
    <div className={`absolute left-[3px] top-1.5 bottom-1.5 w-px ${dark ? "bg-gray-800" : "bg-gray-200"}`} />
    <div className="space-y-3.5">
      {items.map((item) => (
        <div key={item.entidad + tx(item.fecha, lang)} className="relative">
          <span
            className="absolute -left-5 top-[7px] w-2 h-2 rounded-full"
            style={{ backgroundColor: item.color, boxShadow: `0 0 0 3px ${dark ? "#030712" : "#ffffff"}` }}
          />
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm leading-snug">
              <span className={`font-medium ${dark ? "text-white" : "text-gray-900"}`}>{item.entidad}</span>
              <span className="italic text-gray-500"> — {tx(item.cargo, lang)}</span>
            </p>
            <span className={`text-xs whitespace-nowrap ${dark ? "text-gray-500" : "text-gray-400"}`}>
              {tx(item.fecha, lang)}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Home = ({ dark, lang, t }) => (
  <div>
    <FadeIn>
      <section className="space-y-4">
        <TypeAnimation text={t.saludo} />
        <p className={`text-sm font-medium ${dark ? "text-gray-300" : "text-gray-700"}`}>
          {t.rol} · {t.ubicacion}
        </p>
        <p className="text-sm sm:text-base leading-relaxed">{t.bio}</p>
        <a
          href={lang === "en" ? PERFIL.cvEn : PERFIL.cvEs}
          download
          className={`inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border transition-colors ${
            dark
              ? "border-gray-700 text-gray-200 hover:bg-gray-900 hover:border-gray-500"
              : "border-gray-300 text-gray-800 hover:bg-gray-50 hover:border-gray-400"
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4" />
          </svg>
          {t.descargarCV}
        </a>
      </section>
    </FadeIn>

    <FadeIn delay={0.2}>
      <section className="mt-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {t.datosRapidos.map((d) => (
            <div key={d.label} className={`rounded-xl p-3 border ${dark ? "border-gray-800 bg-gray-900" : "border-gray-200 bg-white"}`}>
              <p className={`text-xs ${dark ? "text-gray-500" : "text-gray-400"}`}>{d.label}</p>
              <p className={`text-sm font-medium ${dark ? "text-white" : "text-gray-900"}`}>{d.value}</p>
            </div>
          ))}
        </div>
      </section>
    </FadeIn>

    <FadeIn delay={0.4}>
      <TerminalWidget dark={dark} lang={lang} />
    </FadeIn>
  </div>
);

/* ── Sección de música estilo Spotify (como el original) ── */
/* ── Terminal interactiva: 100% estática, sin APIs ni backend, nada que pueda fallar ──
   Sistema de archivos virtual navegable (cd/ls/cat/pwd), autocompletado con Tab,
   historial con ↑/↓ y comandos animados. Todo lo que se muestra funciona de verdad. */
const TerminalWidget = ({ dark, lang }) => {
  const es = lang === "es";
  const USER = "visitante";

  /* ── sistema de archivos virtual (mini-exploración) ──
     un nodo carpeta es un objeto; un nodo archivo es una función que devuelve
     líneas. Los nombres que empiezan por '.' están ocultos (se ven con 'ls -a'). */
  const FS = {
    "README.txt": () => es
      ? ["¡Hola, hacker! 👋", "Si estás leyendo esto es que te pica la curiosidad.", "En algún rincón de este sistema hay una flag 🚩.", "Explora, husmea... y recuerda que en Linux no todo está a la vista 😉"]
      : ["Hey, hacker! 👋", "If you're reading this, you're the curious type.", "Somewhere in this system there's a flag 🚩.", "Explore, dig around... and remember, in Linux not everything is in plain sight 😉"],
    notas: {
      "por-aprender.txt": () => es
        ? ["TODO list de Ane:", "[x] Security+  ·  [x] eJPT", "[ ] OSCP  (en ello 💪)", "[ ] montar más máquinas en el lab", "[ ] romper (y arreglar) alguna cosa nueva cada semana"]
        : ["Ane's TODO list:", "[x] Security+  ·  [x] eJPT", "[ ] OSCP  (working on it 💪)", "[ ] spin up more machines in the lab", "[ ] break (and fix) something new every week"],
      "cybertoolkit.txt": () => es
        ? ["Mi framework de pentesting en Bash 🛠️", "7 módulos: logs, diccionario, fingerprinting,", "footprinting, fuzzing y Metasploit.", "→ github.com/c4r0nt/CyberToolKit"]
        : ["My Bash pentesting framework 🛠️", "7 modules: logs, dictionary, fingerprinting,", "footprinting, fuzzing and Metasploit.", "→ github.com/c4r0nt/CyberToolKit"],
      ".pista.txt": () => es
        ? ["Vas bien 😏", "La flag está en una carpeta oculta en el home.", "Vuelve atrás (cd ..) y haz 'ls -a'."]
        : ["You're on track 😏", "The flag is in a hidden folder in home.", "Go back (cd ..) and run 'ls -a'."],
    },
    logs: {
      "acceso.log": () => [
        "10:02 login OK   — café ☕",
        "10:17 sudo intento fallido — visitante 😅",
        "11:45 nmap desde 127.0.0.1 — alguien cotilleando",
        "12:03 flag.txt — acceso denegado (aún)",
      ],
    },
    ".secreto": {
      "flag.txt": () => es
        ? ["🚩 ANE{la_curiosidad_es_la_mejor_skill}", "", "¡Enhorabuena! Has encontrado la flag 🎉", "La curiosidad y las ganas de trastear son", "el mejor punto de partida en ciberseguridad.", "Gracias por explorar mi terminal 👾"]
        : ["🚩 ANE{curiosity_is_the_best_skill}", "", "Congrats! You found the flag 🎉", "Curiosity and the urge to tinker are", "the best starting point in cybersecurity.", "Thanks for exploring my terminal 👾"],
    },
  };

  // resuelve una ruta (array de segmentos) a un nodo del FS
  const nodoEn = (segmentos) => {
    let nodo = FS;
    for (const seg of segmentos) {
      if (nodo && typeof nodo === "object" && seg in nodo) nodo = nodo[seg];
      else return undefined;
    }
    return nodo;
  };

  const esCarpeta = (n) => n && typeof n === "object";

  /* ── comandos animados (salida línea a línea) ── */
  const NMAP = es
    ? ["Starting Nmap 7.94 ( https://nmap.org )", "Nmap scan report for ane (127.0.0.1)", "PORT     STATE  SERVICE", "22/tcp   open   dedicación", "80/tcp   open   curiosidad", "443/tcp  open   ganas-de-aprender", "3389/tcp closed pereza", "", "Nmap done: 1 host up — sin vulnerabilidades conocidas ;)", "Pista: inspecciona un puerto con 'nc ane <puerto>' (ej. nc ane 22)"]
    : ["Starting Nmap 7.94 ( https://nmap.org )", "Nmap scan report for ane (127.0.0.1)", "PORT     STATE  SERVICE", "22/tcp   open   dedication", "80/tcp   open   curiosity", "443/tcp  open   eagerness-to-learn", "3389/tcp closed laziness", "", "Nmap done: 1 host up — no known vulnerabilities ;)", "Hint: inspect a port with 'nc ane <port>' (e.g. nc ane 22)"];

  const HACK = es
    ? ["Iniciando intrusión...", "[■■□□□□□□□□] 20%  buscando puertos abiertos...", "[■■■■■□□□□□] 50%  probando credenciales por defecto...", "[■■■■■■■■□□] 80%  esquivando el firewall...", "[■■■■■■■■■■] 100%", "", "ACCESO DENEGADO ⛔", "¿De verdad pensabas que iba a ser tan fácil? 😏"]
    : ["Starting intrusion...", "[■■□□□□□□□□] 20%  looking for open ports...", "[■■■■■□□□□□] 50%  trying default credentials...", "[■■■■■■■■□□] 80%  dodging the firewall...", "[■■■■■■■■■■] 100%", "", "ACCESS DENIED ⛔", "Did you really think it would be that easy? 😏"];

  const PUERTOS = es
    ? {
        "22": ["Conectando a ane:22 (SSH)...", "Servicio: DEDICACIÓN", "\"Cada puesto ha sumado una capa técnica más.\"", "Banner: OpenSSH_Ane · siempre aprendiendo"],
        "80": ["Conectando a ane:80 (HTTP)...", "Servicio: CURIOSIDAD", "GET / → \"¿Cómo se rompe esto? ¿Y cómo se protege?\"", "200 OK · con ganas de seguir indagando"],
        "443": ["Conectando a ane:443 (HTTPS)...", "Servicio: GANAS-DE-APRENDER", "Certificado emitido por la práctica diaria", "TLS: confianza construida puesto a puesto 🔒"],
        "3389": ["Conectando a ane:3389 (RDP)...", "Puerto CERRADO: pereza", "Connection refused. Aquí no entra la desidia 💪"],
      }
    : {
        "22": ["Connecting to ane:22 (SSH)...", "Service: DEDICATION", "\"Each role added another technical layer.\"", "Banner: OpenSSH_Ane · always learning"],
        "80": ["Connecting to ane:80 (HTTP)...", "Service: CURIOSITY", "GET / → \"How does this break? And how is it protected?\"", "200 OK · eager to keep digging"],
        "443": ["Connecting to ane:443 (HTTPS)...", "Service: EAGERNESS-TO-LEARN", "Certificate issued by daily practice", "TLS: trust built role by role 🔒"],
        "3389": ["Connecting to ane:3389 (RDP)...", "Port CLOSED: laziness", "Connection refused. No room for slacking here 💪"],
      };

  /* ── comandos simples ── */
  const AYUDA = es
    ? ["Comandos disponibles:", "  ls [-a] [dir] lista archivos (-a incluye ocultos)", "  cd <dir>     cambia de carpeta (cd .. para subir)", "  cat <file>   muestra un archivo", "  pwd          carpeta actual", "  whoami       quién soy", "  neofetch     ficha del sistema", "  nmap         escanea mis puertos ;)", "  nc ane <p>   inspecciona un puerto (ej. nc ane 22)", "  hack         intenta hackearme", "  cowsay <t>   una vaca lo dice por ti", "  clear        limpia la pantalla", "", "🎯 Hay una flag escondida en algún sitio. ¿Sabrás encontrarla? 🚩", "Trucos: Tab autocompleta · ↑/↓ historial"]
    : ["Available commands:", "  ls [-a] [dir] list files (-a includes hidden)", "  cd <dir>     change directory (cd .. to go up)", "  cat <file>   print a file", "  pwd          current directory", "  whoami       who I am", "  neofetch     system card", "  nmap         scan my ports ;)", "  nc ane <p>   inspect a port (e.g. nc ane 22)", "  hack         try to hack me", "  cowsay <t>   a cow says it for you", "  clear        clear the screen", "", "🎯 There's a flag hidden somewhere. Can you find it? 🚩", "Tips: Tab autocompletes · ↑/↓ history"];

  const cowsay = (texto) => {
    const t = texto || (es ? "¡Muuu!" : "Moo!");
    const linea = "_".repeat(t.length + 2);
    const linea2 = "-".repeat(t.length + 2);
    return [
      " " + linea,
      "< " + t + " >",
      " " + linea2,
      "        \\   ^__^",
      "         \\  (oo)\\_______",
      "            (__)\\       )\\/\\",
      "                ||----w |",
      "                ||     ||",
    ];
  };

  const NEOFETCH = [
    "        .--.        ane@portfolio",
    "       |o_o |       ---------------",
    "       |:_/ |       OS:      AneOS 1.0 LTS",
    "      //   \\ \\      Rol:     Junior Consultant",
    "     (|     | )     Empresa: Thales",
    "    /'\\_   _/`\\     Shell:   curiosity 24/7",
    "    \\___)=(___/     Uptime:  " + new Date().getFullYear() + (es ? " y subiendo" : " and counting"),
  ];

  const bienvenida = () => es
    ? ["Bienvenido/a a mi terminal 👾", "Escribe 'help' para ver los comandos... y explora un poco 🕵️"]
    : ["Welcome to my terminal 👾", "Type 'help' for commands... and explore a little 🕵️"];

  const [lineas, setLineas] = useState(() => bienvenida().map((t) => ({ tipo: "out", texto: t })));
  const [cwd, setCwd] = useState([]); // ruta relativa a ~ (home)
  const [input, setInput] = useState("");
  const [historial, setHistorial] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    setLineas(bienvenida().map((t) => ({ tipo: "out", texto: t })));
    setCwd([]);
  }, [lang]); // eslint-disable-line

  const rutaTxt = "~" + (cwd.length ? "/" + cwd.join("/") : "");
  const prompt = `${USER}@ane:${rutaTxt}$`;

  const escribirAnimado = (salida) => {
    setOcupado(true);
    salida.forEach((texto, i) => {
      setTimeout(() => {
        setLineas((prev) => [...prev, { tipo: "out", texto }]);
        if (i === salida.length - 1) setOcupado(false);
      }, 300 * (i + 1));
    });
  };

  const salidaEstatica = (arr) => setLineas((prev) => [...prev, ...arr.map((t) => ({ tipo: "out", texto: t }))]);

  const ejecutar = () => {
    if (ocupado) return;
    const raw = input.trim();
    if (!raw) return;
    setHistorial((h) => [...h, raw]);
    setHistIdx(-1);
    setInput("");
    setLineas((prev) => [...prev, { tipo: "cmd", texto: raw, prompt }]);

    const partes = raw.split(/\s+/);
    const cmd = partes[0].toLowerCase();
    const arg = partes.slice(1).join(" ");

    switch (cmd) {
      case "clear":
        setLineas([]);
        return;
      case "help":
        return salidaEstatica(AYUDA);
      case "whoami":
        return salidaEstatica([USER + "  (" + (es ? "pero puedes llamarme Ane 😉" : "but you can call me Ane 😉") + ")"]);
      case "pwd":
        return salidaEstatica(["/home/ane" + (cwd.length ? "/" + cwd.join("/") : "")]);
      case "date":
        return salidaEstatica([new Date().toLocaleString(es ? "es-ES" : "en-GB")]);
      case "history":
        return salidaEstatica(historial.map((h, i) => `  ${i + 1}  ${h}`));
      case "echo":
        return salidaEstatica([arg]);
      case "neofetch":
        return salidaEstatica(NEOFETCH);
      case "cowsay":
        return salidaEstatica(cowsay(arg));
      case "sudo":
        return salidaEstatica(es
          ? ["[sudo] contraseña de visitante: ********", "visitante is not in the sudoers file.", "This incident will be reported. 😏"]
          : ["[sudo] password for visitor: ********", "visitor is not in the sudoers file.", "This incident will be reported. 😏"]);
      case "rm":
        return salidaEstatica(es
          ? ["rm: operación no permitida: el portfolio está protegido 🛡️", "(buen intento)"]
          : ["rm: operation not permitted: portfolio is protected 🛡️", "(nice try)"]);
      case "exit":
        return salidaEstatica(es ? ["No hay escapatoria. Estás en mi portfolio 😄"] : ["There is no escape. You are in my portfolio 😄"]);
      case "nmap":
        return escribirAnimado(NMAP);
      case "hack":
        return escribirAnimado(HACK);
      case "nc":
      case "netcat":
      case "telnet": {
        const m = raw.toLowerCase().match(/^(?:nc|netcat|telnet)\s+ane\s+(\d+)$/);
        if (m) {
          return escribirAnimado(PUERTOS[m[1]] || [
            es ? `No hay servicio en el puerto ${m[1]}. Haz 'nmap' para ver los abiertos.` : `No service on port ${m[1]}. Run 'nmap' to see open ones.`,
          ]);
        }
        return salidaEstatica([es ? "uso: nc ane <puerto>  (ej. nc ane 22)" : "usage: nc ane <port>  (e.g. nc ane 22)"]);
      }
      case "ls": {
        const args = partes.slice(1);
        const mostrarOcultos = args.includes("-a") || args.includes("-la") || args.includes("-al");
        const rutaArg = args.filter((a) => !a.startsWith("-")).join("/");
        const destino = rutaArg ? [...cwd, ...rutaArg.split("/").filter(Boolean)] : cwd;
        const nodo = nodoEn(destino);
        if (!esCarpeta(nodo)) {
          return salidaEstatica([es ? `ls: no existe el directorio: ${rutaArg}` : `ls: no such directory: ${rutaArg}`]);
        }
        const items = Object.keys(nodo)
          .filter((k) => mostrarOcultos || !k.startsWith("."))
          .map((k) => (esCarpeta(nodo[k]) ? k + "/" : k));
        return salidaEstatica([items.length ? items.join("   ") : (es ? "(vacío)" : "(empty)")]);
      }
      case "cd": {
        if (!arg || arg === "~" || arg === "/") { setCwd([]); return; }
        let nueva = [...cwd];
        for (const seg of arg.split("/").filter(Boolean)) {
          if (seg === ".") continue;
          else if (seg === "..") nueva.pop();
          else {
            const test = nodoEn([...nueva, seg]);
            if (esCarpeta(test)) nueva.push(seg);
            else if (test) return salidaEstatica([es ? `cd: no es un directorio: ${seg}` : `cd: not a directory: ${seg}`]);
            else return salidaEstatica([es ? `cd: no existe: ${seg}` : `cd: no such file or directory: ${seg}`]);
          }
        }
        setCwd(nueva);
        return;
      }
      case "cat": {
        if (!arg) return salidaEstatica([es ? "uso: cat <archivo>" : "usage: cat <file>"]);
        const ruta = [...cwd, ...arg.split("/").filter(Boolean)];
        const nodo = nodoEn(ruta);
        if (nodo === undefined) return salidaEstatica([es ? `cat: no existe: ${arg}` : `cat: no such file: ${arg}`]);
        if (esCarpeta(nodo)) return salidaEstatica([es ? `cat: ${arg} es un directorio` : `cat: ${arg} is a directory`]);
        return salidaEstatica(nodo());
      }
      default:
        return salidaEstatica([es ? `comando no encontrado: ${cmd} — prueba 'help'` : `command not found: ${cmd} — try 'help'`]);
    }
  };

  /* autocompletado: comandos + archivos/carpetas de la carpeta actual */
  const COMANDOS = ["help", "ls", "cd", "cat", "pwd", "whoami", "neofetch", "nmap", "nc", "hack", "cowsay", "date", "history", "echo", "clear", "sudo", "exit"];

  const alPulsarTecla = (e) => {
    if (e.key === "Enter") {
      ejecutar();
    } else if (e.key === "Tab") {
      e.preventDefault();
      const partes = input.split(/\s+/);
      if (partes.length <= 1) {
        // completar comando
        const actual = partes[0].toLowerCase();
        if (!actual) return;
        const cand = COMANDOS.filter((c) => c.startsWith(actual));
        aplicarCompletado(actual, cand, "");
      } else {
        // completar archivo/carpeta del directorio actual
        const prefijoCmd = partes.slice(0, -1).join(" ") + " ";
        const ultimo = partes[partes.length - 1];
        const nodo = nodoEn(cwd);
        const opciones = esCarpeta(nodo)
          ? Object.keys(nodo).map((k) => (esCarpeta(nodo[k]) ? k + "/" : k))
          : [];
        const cand = opciones.filter((c) => c.startsWith(ultimo));
        aplicarCompletado(ultimo, cand, prefijoCmd);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!historial.length) return;
      const idx = histIdx === -1 ? historial.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(idx);
      setInput(historial[idx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx === -1) return;
      const idx = histIdx + 1;
      if (idx >= historial.length) { setHistIdx(-1); setInput(""); }
      else { setHistIdx(idx); setInput(historial[idx]); }
    }
  };

  const aplicarCompletado = (actual, candidatos, prefijoCmd) => {
    if (candidatos.length === 1) {
      setInput(prefijoCmd + candidatos[0]);
    } else if (candidatos.length > 1) {
      let prefijo = candidatos[0];
      for (const c of candidatos) while (!c.startsWith(prefijo)) prefijo = prefijo.slice(0, -1);
      if (prefijo.length > actual.length) setInput(prefijoCmd + prefijo);
      setLineas((prev) => [...prev, { tipo: "cmd", texto: input, prompt }, { tipo: "out", texto: candidatos.join("   ") }]);
    }
  };

  return (
    <section className="mt-10">
      <div className={`rounded-xl border overflow-hidden font-mono text-xs sm:text-sm ${dark ? "border-gray-800 bg-black" : "border-gray-300 bg-gray-900"}`}>
        {/* barra de ventana */}
        <div className={`flex items-center gap-1.5 px-3 py-2 ${dark ? "bg-gray-900" : "bg-gray-800"}`}>
          <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
          <span className="ml-2 text-gray-400 text-xs">{USER}@ane: {rutaTxt}</span>
        </div>

        {/* salida */}
        <div
          className="p-4 h-64 overflow-y-auto space-y-0.5 cursor-text"
          onClick={(e) => e.currentTarget.querySelector("input")?.focus()}
          ref={(el) => { if (el) el.scrollTop = el.scrollHeight; }}
        >
          {lineas.map((l, i) =>
            l.tipo === "cmd" ? (
              <p key={i} className="break-all">
                <span className="text-green-400">{l.prompt || prompt}</span>{" "}
                <span className="text-gray-100">{l.texto}</span>
              </p>
            ) : (
              <p key={i} className="text-gray-300 whitespace-pre-wrap break-words">{l.texto}</p>
            )
          )}
          {/* línea de entrada */}
          <div className="flex items-center gap-2">
            <span className="text-green-400 shrink-0">{prompt}</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={alPulsarTecla}
              className="flex-grow bg-transparent outline-none border-none text-gray-100 caret-green-400 font-mono text-xs sm:text-sm p-0"
              spellCheck="false"
              autoComplete="off"
              autoFocus
              aria-label="Terminal"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const SpotifyIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z" />
  </svg>
);



/* Fila de proyecto: al pulsar abre su página de detalle */
const ProjectRow = ({ project, dark, lang, onOpen }) => {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={() => onOpen(project.id)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="block w-full text-left"
      style={{
        transform: hover ? "scale(1.03)" : "scale(1)",
        transformOrigin: "left",
        transition: "transform .2s ease",
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <div>
          <h3 className={`font-medium transition-colors ${hover ? "text-blue-500" : dark ? "text-white" : "text-gray-900"}`}>
            {tx(project.nombre, lang)} <span className={`text-xs ${dark ? "text-gray-600" : "text-gray-300"}`}>›</span>
          </h3>
          <p className={`text-sm ${dark ? "text-gray-400" : "text-gray-600"}`}>{tx(project.desc, lang)}</p>
        </div>
        <div className="flex flex-wrap gap-2 sm:justify-end sm:max-w-[45%]">
          {project.pills.map((p) => (
            <span key={p.name} className="text-xs px-2 py-1 rounded-full text-white whitespace-nowrap" style={{ backgroundColor: p.color }}>
              {p.name}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
};

/* Página de detalle de un proyecto */
const ProjectDetail = ({ project, dark, lang, t, onBack }) => {
  const [zoom, setZoom] = useState(null); // {src, caption} de la imagen ampliada

  // cerrar el visor con la tecla Escape
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e) => { if (e.key === "Escape") setZoom(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  return (
    <div>
      <FadeIn>
        <button
          onClick={onBack}
          className={`text-sm mb-6 transition-colors ${dark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"}`}
        >
          {t.volver}
        </button>
        <h1 className="text-3xl font-bold">{tx(project.nombre, lang)}</h1>
        <div className="flex flex-wrap gap-2 mt-3 mb-6">
          {project.pills.map((p) => (
            <span key={p.name} className="text-xs px-2 py-1 rounded-full text-white" style={{ backgroundColor: p.color }}>
              {p.name}
            </span>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={0.15}>
        <div className="space-y-4">
          {tx(project.contenido, lang).map((parrafo, i) => (
            <p key={i} className="text-sm sm:text-base leading-relaxed">{parrafo}</p>
          ))}
        </div>
      </FadeIn>

      {project.imagenes && project.imagenes.length > 0 && (
        <FadeIn delay={0.3}>
          <h2 className="text-lg font-semibold mt-8 mb-3">{t.galeria}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.imagenes.map((img, i) => (
              <figure key={i}>
                {img.src ? (
                  <button
                    type="button"
                    onClick={() => setZoom({ src: img.src, caption: tx(img.caption, lang) })}
                    className="block w-full group relative cursor-zoom-in"
                    aria-label={t.ampliar}
                  >
                    <img
                      src={img.src}
                      alt={tx(img.caption, lang)}
                      loading="lazy"
                      className={`w-full rounded-xl border transition-opacity group-hover:opacity-90 ${dark ? "border-gray-800" : "border-gray-200"}`}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.parentElement.nextElementSibling.style.display = "flex";
                      }}
                    />
                    {/* icono de lupa al pasar el ratón */}
                    <span className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 rounded-md p-1.5">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="11" cy="11" r="7" />
                        <path strokeLinecap="round" d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
                      </svg>
                    </span>
                  </button>
                ) : null}
                <div
                  style={{ display: img.src ? "none" : "flex" }}
                  className={`w-full aspect-video rounded-xl border items-center justify-center ${
                    dark ? "border-gray-800 bg-gray-900 text-gray-600" : "border-gray-200 bg-gray-50 text-gray-400"
                  }`}
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <circle cx="9" cy="10" r="1.5" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 15l-4.5-4.5L9 18" />
                  </svg>
                </div>
                <figcaption className={`text-xs mt-1.5 ${dark ? "text-gray-500" : "text-gray-400"}`}>
                  {tx(img.caption, lang)}
                </figcaption>
              </figure>
            ))}
          </div>
        </FadeIn>
      )}

      {project.link && (
        <FadeIn delay={0.4}>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 text-sm font-medium px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors"
          >
            GitHub ↗
          </a>
        </FadeIn>
      )}

      {/* visor a pantalla completa (lightbox) */}
      {zoom && (
        <div
          onClick={() => setZoom(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 cursor-zoom-out"
          style={{ background: "rgba(0,0,0,.85)" }}
        >
          <button
            onClick={() => setZoom(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white"
            aria-label={t.cerrar}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <img
            src={zoom.src}
            alt={zoom.caption}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-lg shadow-2xl cursor-default"
          />
          {zoom.caption && (
            <p className="text-white/70 text-sm mt-3 text-center">{zoom.caption}</p>
          )}
        </div>
      )}
    </div>
  );
};

/* ────────────────────────────────────────────────────────────────
   TODOS LOS PROYECTOS (página dedicada)
──────────────────────────────────────────────────────────────── */
const AllProjects = ({ dark, lang, t, goTo }) => (
  <div>
    <FadeIn>
      <button
        onClick={() => goTo("about")}
        className={`text-sm mb-6 transition-colors ${dark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"}`}
      >
        {t.volver}
      </button>
      <h1 className="text-3xl font-bold">{t.proyectos}</h1>
      <p className="text-sm sm:text-base leading-relaxed mb-6 mt-1">{t.proyectosSub}</p>
    </FadeIn>

    <FadeIn delay={0.15}>
      <div className="space-y-5">
        {PROYECTOS.map((p) => (
          <ProjectRow key={p.id} project={p} dark={dark} lang={lang} onOpen={(id) => goTo("project:" + id)} />
        ))}
      </div>
    </FadeIn>
  </div>
);

/* ────────────────────────────────────────────────────────────────
   ABOUT
──────────────────────────────────────────────────────────────── */
const About = ({ dark, lang, t, goTo }) => {
  const [hovered, setHovered] = useState(null);

  const sections = [
    {
      title: t.aboutTitle,
      body: (
        <div className="space-y-3">
          {t.sobreMi.split("\n\n").map((parrafo, i) => (
            <p key={i} className="text-sm leading-relaxed">{parrafo}</p>
          ))}
        </div>
      ),
    },
    {
      title: t.experiencia,
      body: <TimelineList dark={dark} items={EXPERIENCIA_TL} lang={lang} />,
    },
    {
      title: t.educacion,
      body: <TimelineList dark={dark} items={EDUCACION_TL} lang={lang} />,
    },
    {
      title: t.proyectos,
      body: (
        <div className="space-y-5">
          {PROYECTOS.slice(0, 2).map((p) => (
            <ProjectRow key={p.id} project={p} dark={dark} lang={lang} onOpen={(id) => goTo("project:" + id)} />
          ))}
          <button
            onClick={() => goTo("projects")}
            className={`group flex items-center gap-1.5 text-sm font-medium transition-colors ${
              dark ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-500"
            }`}
          >
            {t.verTodos} ({PROYECTOS.length})
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </button>
        </div>
      ),
    },
    {
      title: t.skills,
      body: (
        <div className="space-y-4">
          {SKILLS.map((g) => (
            <div key={tx(g.grupo, lang)}>
              <p className={`text-xs font-medium mb-1.5 ${dark ? "text-gray-500" : "text-gray-400"}`}>{tx(g.grupo, lang)}</p>
              <div className="flex flex-wrap gap-2">
                {g.pills.map((p) => (
                  <span
                    key={tx(p.name, lang)}
                    className="text-xs px-2 py-1 rounded-full text-white"
                    style={{ backgroundColor: p.color }}
                  >
                    {tx(p.name, lang)}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: t.certs,
      body: (
        <div className="space-y-2">
          {CERTIFICACIONES.map((c) => (
            <div key={tx(c.nombre, lang)} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
              <p className="text-sm">
                <span className={dark ? "text-white" : "text-gray-900"}>{tx(c.nombre, lang)}</span>
                <span className={dark ? "text-gray-500" : "text-gray-400"}> · {c.org}</span>
              </p>
              {c.fecha && (
                <span className={`text-xs whitespace-nowrap ${dark ? "text-gray-500" : "text-gray-400"}`}>{c.fecha}</span>
              )}
            </div>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div>
      <FadeIn>
        <h1 className="text-3xl font-bold">{t.aboutTitle}</h1>
        <p className="text-sm sm:text-base leading-relaxed mb-6">{t.aboutSub}</p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="space-y-6">
          {sections.map((section, index) => (
            <section
              key={section.title}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-xl"
              style={{
                opacity: hovered === null || hovered === index ? 1 : 0.5,
                transform: hovered === index ? "scale(1.02)" : "scale(1)",
                transformOrigin: "center left",
                transition: "opacity .3s ease, transform .3s ease",
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-4">
                <h2 className="text-lg font-semibold pt-4">{section.title}</h2>
                <div className="p-4">{section.body}</div>
              </div>
            </section>
          ))}
        </div>
      </FadeIn>
    </div>
  );
};

/* ────────────────────────────────────────────────────────────────
   CONTACT — plataformas + calendario con horas
──────────────────────────────────────────────────────────────── */
const ContactCard = ({ card, dark }) => {
  const [hover, setHover] = useState(false);
  const Tag = card.link ? "a" : "div";
  return (
    <Tag
      href={card.link || undefined}
      target={card.link ? "_blank" : undefined}
      rel={card.link ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`flex items-center gap-3 rounded-xl p-4 border ${dark ? "border-gray-800 bg-gray-900" : "border-gray-200 bg-white"}`}
      style={{
        transform: hover ? "scale(1.02) translateY(-2px)" : "scale(1)",
        transition: "transform .2s ease, box-shadow .2s ease",
        boxShadow: hover ? "0 4px 14px rgba(0,0,0,.10)" : "none",
      }}
    >
      <span className={dark ? "text-gray-300" : "text-gray-600"}>{card.icon}</span>
      <div>
        <h3 className={`font-medium text-sm ${dark ? "text-white" : "text-gray-900"}`}>{card.title}</h3>
        <p className={`text-sm ${dark ? "text-gray-400" : "text-gray-500"}`}>{card.subtitle}</p>
      </div>
    </Tag>
  );
};

/* Calendario + selector de hora (estilo de la captura) */
const Booking = ({ dark, lang, t }) => {
  const hoy = new Date();
  const [mes, setMes] = useState(hoy.getMonth());
  const [anio, setAnio] = useState(hoy.getFullYear());
  const [dia, setDia] = useState(null);
  const [hora, setHora] = useState(null);
  const [h24, setH24] = useState(true);

  const diasEnMes = new Date(anio, mes + 1, 0).getDate();
  // lunes = 0
  const primerDia = (new Date(anio, mes, 1).getDay() + 6) % 7;

  const esPasado = (d) => {
    const f = new Date(anio, mes, d);
    const h0 = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    return f < h0;
  };

  const cambiarMes = (delta) => {
    let m = mes + delta;
    let a = anio;
    if (m < 0) { m = 11; a--; }
    if (m > 11) { m = 0; a++; }
    setMes(m);
    setAnio(a);
    setDia(null);
    setHora(null);
  };

  // franjas de 30 min de 09:00 a 18:00
  const slots = [];
  for (let h = 9; h < 18; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    slots.push(`${String(h).padStart(2, "0")}:30`);
  }
  const fmtHora = (s) => {
    if (h24) return s;
    let [h, m] = s.split(":").map(Number);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${String(m).padStart(2, "0")} ${ampm}`;
  };

  const fechaTxt = dia ? `${dia} ${t.meses[mes]} ${anio}` : "";
  const mailto = dia && hora
    ? `mailto:${PERFIL.email}?subject=${encodeURIComponent(t.emailSubject(fechaTxt, fmtHora(hora)))}&body=${t.emailBody(fechaTxt, fmtHora(hora))}`
    : null;

  const btnBase = `text-sm rounded-lg transition-colors`;
  const celda = (activo, seleccionado) =>
    `${btnBase} py-2.5 font-medium ${
      seleccionado
        ? "bg-blue-600 text-white"
        : activo
          ? dark ? "bg-gray-800 text-white hover:bg-gray-700" : "bg-gray-100 text-gray-900 hover:bg-gray-200"
          : dark ? "text-gray-700 cursor-not-allowed" : "text-gray-300 cursor-not-allowed"
    }`;

  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold mb-1">{t.bookTitle}</h2>
      <p className="text-sm mb-4">{t.bookIntro}</p>

      {/* cabecera del mes */}
      <div className="flex items-center justify-between mb-3">
        <span className={`font-semibold ${dark ? "text-white" : "text-gray-900"}`}>
          {t.meses[mes]} {anio}
        </span>
        <div className="flex gap-1">
          <button onClick={() => cambiarMes(-1)} className={`px-2.5 py-1 rounded-lg ${dark ? "bg-gray-800 text-gray-300 hover:bg-gray-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`} aria-label="Mes anterior">‹</button>
          <button onClick={() => cambiarMes(1)} className={`px-2.5 py-1 rounded-lg ${dark ? "bg-gray-800 text-gray-300 hover:bg-gray-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`} aria-label="Mes siguiente">›</button>
        </div>
      </div>

      {/* días de la semana */}
      <div className={`grid grid-cols-7 gap-2 mb-1 text-center text-xs ${dark ? "text-gray-500" : "text-gray-400"}`}>
        {t.dias.map((d) => (<span key={d}>{d}</span>))}
      </div>

      {/* rejilla de días */}
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: primerDia }).map((_, i) => (<span key={"v" + i} />))}
        {Array.from({ length: diasEnMes }).map((_, i) => {
          const d = i + 1;
          const pasado = esPasado(d);
          return (
            <button
              key={d}
              disabled={pasado}
              onClick={() => { setDia(d); setHora(null); }}
              className={celda(!pasado, dia === d)}
            >
              {d}
            </button>
          );
        })}
      </div>

      {/* horas del día elegido */}
      {dia && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm font-semibold ${dark ? "text-white" : "text-gray-900"}`}>
              {t.meses[mes].slice(0, 3)} <span className={dark ? "text-gray-500" : "text-gray-400"}>{String(dia).padStart(2, "0")}</span>
            </span>
            <div className={`flex text-xs rounded-lg overflow-hidden border ${dark ? "border-gray-800" : "border-gray-200"}`}>
              <button
                onClick={() => setH24(false)}
                className={`px-2 py-1 ${!h24 ? (dark ? "bg-gray-800 text-white" : "bg-gray-200 text-gray-900") : (dark ? "text-gray-500" : "text-gray-400")}`}
              >
                12 h
              </button>
              <button
                onClick={() => setH24(true)}
                className={`px-2 py-1 ${h24 ? (dark ? "bg-gray-800 text-white" : "bg-gray-200 text-gray-900") : (dark ? "text-gray-500" : "text-gray-400")}`}
              >
                24 h
              </button>
            </div>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {slots.map((s) => (
              <button
                key={s}
                onClick={() => setHora(s)}
                className={`w-full text-center text-sm py-2 rounded-lg border transition-colors ${
                  hora === s
                    ? "border-blue-600 bg-blue-600 text-white"
                    : dark
                      ? "border-gray-800 text-gray-300 hover:border-gray-600"
                      : "border-gray-200 text-gray-700 hover:border-gray-400"
                }`}
              >
                {fmtHora(s)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* confirmación */}
      {dia && hora && (
        <div className={`mt-6 rounded-xl p-4 border ${dark ? "border-gray-800 bg-gray-900" : "border-gray-200 bg-white"}`}>
          <p className="text-sm">
            {t.slotElegido}{" "}
            <span className={`font-medium ${dark ? "text-white" : "text-gray-900"}`}>
              {fechaTxt} · {fmtHora(hora)}
            </span>
          </p>
          <a
            href={mailto}
            className="inline-block mt-3 text-sm font-medium px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors"
          >
            {t.solicitar}
          </a>
          <p className={`text-xs mt-2 ${dark ? "text-gray-500" : "text-gray-400"}`}>{t.confirmNota}</p>
        </div>
      )}
    </div>
  );
};

const Contact = ({ dark, lang, t }) => {
  const cards = [
    {
      title: "Email",
      subtitle: PERFIL.email,
      link: `mailto:${PERFIL.email}`,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
          <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
        </svg>
      ),
    },
    {
      title: "Instagram",
      subtitle: PERFIL.instagramLabel,
      link: PERFIL.instagram,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      title: "LinkedIn",
      subtitle: PERFIL.linkedinLabel,
      link: PERFIL.linkedin,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      title: "Discord",
      subtitle: `@${PERFIL.discordUser}`,
      link: null, // solo se muestra el nombre, sin enlace directo
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026 13.83 13.83 0 0 0 1.226-1.963.074.074 0 0 0-.041-.104 13.175 13.175 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z" />
        </svg>
      ),
    },
  ];

  return (
    <div>
      <FadeIn>
        <h1 className="text-3xl font-bold">{t.contactTitle}</h1>
        <p className="text-sm sm:text-base leading-relaxed mb-6">{t.contactSub}</p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <p className="text-sm mb-4">{t.contactIntro}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map((card) => (
            <ContactCard key={card.title} card={card} dark={dark} />
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={0.4}>
        <Booking dark={dark} lang={lang} t={t} />
      </FadeIn>
    </div>
  );
};

/* ────────────────────────────────────────────────────────────────
   FOOTER
──────────────────────────────────────────────────────────────── */
const Footer = ({ dark, t }) => {
  const iconClass = "w-5 h-5";
  const links = [
    PERFIL.github && {
      name: "GitHub",
      url: PERFIL.github,
      icon: (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
      ),
    },
    {
      name: `Discord: @${PERFIL.discordUser}`,
      url: null, // informativo: muestra el usuario al pasar el ratón
      icon: (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026 13.83 13.83 0 0 0 1.226-1.963.074.074 0 0 0-.041-.104 13.175 13.175 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z"/></svg>
      ),
    },
    PERFIL.youtube && {
      name: "YouTube",
      url: PERFIL.youtube,
      icon: (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
      ),
    },
    {
      name: "LinkedIn",
      url: PERFIL.linkedin,
      icon: (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
      ),
    },
    {
      name: "Instagram",
      url: PERFIL.instagram,
      icon: (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
      ),
    },
    PERFIL.spotifyPerfil && {
      name: "Spotify",
      url: PERFIL.spotifyPerfil,
      icon: <SpotifyIcon className={iconClass} />,
    },
    {
      name: "Email",
      url: `mailto:${PERFIL.email}`,
      icon: (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z"/><path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z"/></svg>
      ),
    },
  ].filter(Boolean);

  const linkClass = `transition-colors ${dark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"}`;

  return (
    <footer className="mb-5 mt-10">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 flex flex-col items-center space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-6 px-4">
          {links.map((s) =>
            s.url ? (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className={linkClass}>
                {s.icon}
              </a>
            ) : (
              <span key={s.name} title={s.name} aria-label={s.name} className={`cursor-default ${dark ? "text-gray-400" : "text-gray-600"}`}>
                {s.icon}
              </span>
            )
          )}
        </div>
        <p className={`text-xs text-center px-4 ${dark ? "text-gray-400" : "text-gray-500"}`}>
          © {new Date().getFullYear()} {PERFIL.nombre}. {t.copyright}
        </p>
      </div>
    </footer>
  );
};

/* ────────────────────────────────────────────────────────────────
   APP
──────────────────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("home");
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState("es");
  const [visible, setVisible] = useState(true);
  const [renderPage, setRenderPage] = useState("home");

  const t = T[lang];

  // título de la pestaña del navegador según página e idioma
  useEffect(() => {
    const proyecto = renderPage.startsWith("project:")
      ? PROYECTOS.find((p) => p.id === renderPage.slice(8))
      : null;
    const titles = {
      home: PERFIL.nombre,
      about: `${t.aboutTitle} — ${PERFIL.nombre}`,
      projects: `${t.proyectos} — ${PERFIL.nombre}`,
      contact: `${t.contactTitle} — ${PERFIL.nombre}`,
    };
    document.title = proyecto ? `${tx(proyecto.nombre, lang)} — ${PERFIL.nombre}` : titles[renderPage] || PERFIL.nombre;
  }, [renderPage, lang, t]);

  const goTo = (p) => {
    if (p === page) return;
    setVisible(false);
    setTimeout(() => {
      setRenderPage(p);
      setPage(p);
      setVisible(true);
      window.scrollTo(0, 0);
    }, 250);
  };

  const proyectoActivo = renderPage.startsWith("project:")
    ? PROYECTOS.find((p) => p.id === renderPage.slice(8))
    : null;

  const contenido = proyectoActivo ? (
    <ProjectDetail project={proyectoActivo} dark={dark} lang={lang} t={t} onBack={() => goTo("projects")} />
  ) : (
    {
      home: <Home dark={dark} lang={lang} t={t} />,
      about: <About dark={dark} lang={lang} t={t} goTo={goTo} />,
      projects: <AllProjects dark={dark} lang={lang} t={t} goTo={goTo} />,
      contact: <Contact dark={dark} lang={lang} t={t} />,
    }[renderPage]
  );

  // en la nav, las páginas de proyecto y "todos los proyectos" cuentan como "Sobre mí"
  const navPage = (page.startsWith("project:") || page === "projects") ? "about" : page;

  return (
    <div
      className={`min-h-screen flex flex-col antialiased text-sm ${dark ? "bg-gray-950 text-gray-300" : "bg-white text-gray-600"}`}
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif", transition: "background-color .3s ease" }}
    >
      <Navbar page={navPage} setPage={goTo} dark={dark} setDark={setDark} lang={lang} setLang={setLang} t={t} />
      <main className="flex-grow">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity .25s ease, transform .25s ease",
            }}
            className={dark ? "[&_h1]:text-white [&_h2]:text-white" : "[&_h1]:text-gray-900 [&_h2]:text-gray-900"}
          >
            {contenido}
          </div>
        </div>
      </main>
      <Footer dark={dark} t={t} />
    </div>
  );
}
