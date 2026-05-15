document.addEventListener('DOMContentLoaded', () => {
    // 1. Typing effect for hero title
    const typingText = document.querySelector('.typing-text');
    const textToType = "Ingeniera en Desarrollo de Software y Gestión";
    let typeIndex = 0;

    function type() {
        if (typeIndex < textToType.length) {
            typingText.innerHTML += textToType.charAt(typeIndex);
            typeIndex++;
            setTimeout(type, 80); // Typing speed
        }
    }
    
    // Start typing after a short delay
    setTimeout(type, 500);

    // 2. Custom Cursor (Elegant)
    const cursor = document.querySelector('.glow-cursor');
    
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            // Smooth cursor movement
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Hover effects on interactables
        const interactables = document.querySelectorAll('a, .skill-card, .profile-placeholder');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '50px';
                cursor.style.height = '50px';
                cursor.style.background = 'transparent';
                cursor.style.border = '1px solid var(--primary-color)';
                cursor.style.boxShadow = 'none';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '20px';
                cursor.style.height = '20px';
                cursor.style.background = 'var(--secondary-color)';
                cursor.style.border = 'none';
                cursor.style.boxShadow = '0 0 20px var(--primary-color), 0 0 40px var(--primary-color)';
            });
        });
    }

    // 3. Intersection Observer for smooth reveal animations
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Initial reveal for hero elements (bypass observer for immediate view)
    setTimeout(() => {
        document.querySelectorAll('.hero .reveal-element').forEach(el => {
            el.classList.add('active');
        });
    }, 100);

    // 4. Parallax Effect for shapes and cards on mousemove
    document.addEventListener('mousemove', parallax);

    function parallax(e) {
        if (window.innerWidth <= 768) return; // Disable on mobile
        
        document.querySelectorAll('.parallax').forEach(layer => {
            const speed = layer.getAttribute('data-speed');
            const x = (window.innerWidth - e.pageX * speed) / 100;
            const y = (window.innerHeight - e.pageY * speed) / 100;

            layer.style.transform = `translateX(${x}px) translateY(${y}px)`;
        });
    }

    // 5. Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 6. Interactive Particle System (Aesthetic pink dots)
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        let mouse = { x: null, y: null };

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles(); // Re-init on resize to distribute correctly
        }
        window.addEventListener('resize', resizeCanvas);

        document.addEventListener('mousemove', (event) => {
            mouse.x = event.x;
            mouse.y = event.y;
        });
        
        document.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1; // 1px to 3px
                this.baseX = this.x;
                this.baseY = this.y;
                this.density = (Math.random() * 30) + 5;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
            }
            update() {
                // Float around slowly
                this.x += this.speedX;
                this.y += this.speedY;

                // Bounce off edges
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

                // Mouse interaction: attract particles softly
                if (mouse.x && mouse.y) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 200) {
                        const forceDirectionX = dx / distance;
                        const forceDirectionY = dy / distance;
                        const force = (200 - distance) / 200; // 0 to 1
                        
                        this.x += forceDirectionX * force * 2;
                        this.y += forceDirectionY * force * 2;
                    }
                }
            }
            draw() {
                ctx.fillStyle = 'rgba(255, 107, 158, 0.6)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.closePath();
                ctx.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            let numberOfParticles = (canvas.width * canvas.height) / 10000;
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            requestAnimationFrame(animateParticles);
        }

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
        animateParticles();
    }

    // 7. Translation Logic
    const translations = {
        es: {
            title: "CV | Ingeniera en Desarrollo de Software y Gestión",
            typeText: "Ingeniera en Desarrollo de Software y Gestión",
            subtitle: "Especialista en desarrollo, hardware, redes y soluciones tecnológicas integrales.",
            discover: "Descubre Más",
            aboutTitle: "Sobre <span class='highlight'>Mí</span>",
            aboutText: `<p>Soy <strong>Ingeniera en Desarrollo de Software y Gestión</strong> y <strong>Técnico Superior Universitario</strong>, contando con dos títulos que respaldan mi formación. Orgullosamente egresada de la <strong>Universidad Tecnológica de Puebla</strong>, aporto <strong>más de 1 año y medio de experiencia</strong> profesional en el sector.</p>
                        <p style="margin-top: 15px;">Me apasiona la tecnología en todas sus capas: desde el <strong>diseño y desarrollo de aplicaciones</strong> hasta la implementación de infraestructuras de red y hardware. Combino la lógica estructurada del código con la precisión técnica para ofrecer soluciones integrales, estéticas y 100% funcionales.</p>
                        <p style="margin-top: 15px;">Te invito a explorar mi código y conocer más sobre mi trabajo visitando mi <strong>portafolio en GitHub</strong> (el enlace se encuentra en la parte superior, en la sección de inicio).</p>
                        <blockquote class="personal-quote">"Siempre hay algo nuevo que aprender en nuestra área que enriquezca nuestra carrera o sume a nuestra experiencia; uno nunca sabe el día que ocupemos lo aprendido."</blockquote>`,
            skillsTitle: "Áreas de <span class='highlight'>Experiencia</span>",
            s1Title: "Frontend & Móvil",
            s1Desc: "Diseño de interfaces <strong>aesthetic</strong>, intuitivas y de alto rendimiento utilizando <strong>Flutter</strong> y <strong>React Native</strong>.",
            s2Title: "Bases de Datos",
            s2Desc: "Gestión eficiente, despliegue y control de la información estructurada dominando motores como <strong>MySQL</strong> y entornos <strong>XAMPP</strong>.",
            s3Title: "Cableado UTP & Ponchado",
            s3Desc: "Instalación de cableado estructurado UTP y ponchado de cables asegurando conexiones y transmisiones óptimas en la red.",
            s4Title: "Cámaras de Seguridad",
            s4Desc: "Diseño de redes de vigilancia, conexiones de cámaras CCTV e IP, y configuración de sistemas de monitoreo continuo.",
            s5Title: "Mantenimiento de PC",
            s5Desc: "Mantenimiento preventivo y correctivo de computadoras. Diagnóstico de hardware, limpieza y optimización de rendimiento general.",
            s6Title: "Trabajo en Equipo",
            s6Desc: "Facilidad para colaborar en grupos multidisciplinarios, con excelente actitud para el aprendizaje continuo. Conocimientos de inglés básico técnico y conversacional.",
            contactTitle: "Ponte en <span class='highlight'>Contacto</span>",
            talkTitle: "Hablemos",
            talkDesc: "¿Tienes un proyecto en mente, buscas asesoría técnica o quieres colaborar? Envíame un correo y nos pondremos en contacto.",
            downloadDesc: "O si prefieres, puedes guardar una copia de mi currículum completo:",
            downloadBtn: "Descargar CV en PDF",
            footer: "&copy; 2026 - Ingeniera en Desarrollo de Software y Gestión.",
            footerSub: "Diseñado con elegancia e innovación."
        },
        en: {
            title: "CV | Software Dev & Management Engineer",
            typeText: "Software Dev & Management Engineer",
            subtitle: "Specialist in development, hardware, networks, and comprehensive tech solutions.",
            discover: "Discover More",
            aboutTitle: "About <span class='highlight'>Me</span>",
            aboutText: `<p>I am a <strong>Software Development and Management Engineer</strong> and a <strong>University Higher Technician</strong>, with two degrees backing my education. Proudly graduated from the <strong>Universidad Tecnológica de Puebla</strong>, I bring <strong>over 1.5 years of professional experience</strong> in the tech sector.</p>
                        <p style="margin-top: 15px;">I am passionate about technology in all its layers: from <strong>application design and development</strong> to the implementation of network infrastructures and hardware. I combine the structured logic of code with technical precision to deliver comprehensive, aesthetic, and 100% functional solutions.</p>
                        <p style="margin-top: 15px;">I invite you to explore my code and learn more about my work by visiting my <strong>GitHub portfolio</strong> (link found at the top, in the start section).</p>
                        <blockquote class="personal-quote">"There is always something new to learn in our field that enriches our career or adds to our experience; you never know the day we might need what we have learned."</blockquote>`,
            skillsTitle: "Areas of <span class='highlight'>Expertise</span>",
            s1Title: "Frontend & Mobile",
            s1Desc: "Design of <strong>aesthetic</strong>, intuitive, and high-performance interfaces using <strong>Flutter</strong> and <strong>React Native</strong>.",
            s2Title: "Databases",
            s2Desc: "Efficient management, deployment, and control of structured data mastering engines like <strong>MySQL</strong> and <strong>XAMPP</strong> environments.",
            s3Title: "UTP Cabling & Punching",
            s3Desc: "Installation of structured UTP cabling and cable punching ensuring optimal network connections and transmissions.",
            s4Title: "Security Cameras",
            s4Desc: "Design of surveillance networks, CCTV and IP camera connections, and configuration of continuous monitoring systems.",
            s5Title: "PC Maintenance",
            s5Desc: "Preventive and corrective maintenance of computers. Hardware diagnostics, cleaning, and overall performance optimization.",
            s6Title: "Teamwork",
            s6Desc: "Ability to collaborate in multidisciplinary groups, with an excellent attitude for continuous learning. Basic technical and conversational English skills.",
            contactTitle: "Get in <span class='highlight'>Touch</span>",
            talkTitle: "Let's Talk",
            talkDesc: "Do you have a project in mind, are looking for technical advice, or want to collaborate? Send me an email and we will get in touch.",
            downloadDesc: "Or if you prefer, you can save a copy of my full resume:",
            downloadBtn: "Download CV as PDF",
            footer: "&copy; 2026 - Software Dev & Management Engineer.",
            footerSub: "Designed with elegance and innovation."
        }
    };

    const langEsBtn = document.getElementById('lang-es');
    const langEnBtn = document.getElementById('lang-en');
    
    function setLanguage(lang) {
        const t = translations[lang];
        
        document.title = t.title;
        document.querySelector('.typing-text').innerHTML = t.typeText;
        document.querySelector('.hero-content p').innerHTML = t.subtitle;
        document.querySelector('.scroll-down span').innerHTML = t.discover;
        
        document.querySelector('#about h2').innerHTML = t.aboutTitle;
        document.querySelector('.about-card').innerHTML = t.aboutText;
        
        document.querySelector('#skills h2').innerHTML = t.skillsTitle;
        
        const cards = document.querySelectorAll('.skill-card');
        if (cards.length >= 6) {
            cards[0].querySelector('h3').innerHTML = t.s1Title;
            cards[0].querySelector('p').innerHTML = t.s1Desc;
            cards[1].querySelector('h3').innerHTML = t.s2Title;
            cards[1].querySelector('p').innerHTML = t.s2Desc;
            cards[2].querySelector('h3').innerHTML = t.s3Title;
            cards[2].querySelector('p').innerHTML = t.s3Desc;
            cards[3].querySelector('h3').innerHTML = t.s4Title;
            cards[3].querySelector('p').innerHTML = t.s4Desc;
            cards[4].querySelector('h3').innerHTML = t.s5Title;
            cards[4].querySelector('p').innerHTML = t.s5Desc;
            cards[5].querySelector('h3').innerHTML = t.s6Title;
            cards[5].querySelector('p').innerHTML = t.s6Desc;
        }
        
        document.querySelector('#contact h2').innerHTML = t.contactTitle;
        document.querySelector('.contact-card h3').innerHTML = t.talkTitle;
        document.querySelector('.contact-card p').innerHTML = t.talkDesc;
        
        document.querySelector('.download-desc').innerHTML = t.downloadDesc;
        document.querySelector('.download-text').innerHTML = t.downloadBtn;
        
        document.querySelector('.footer-content p:first-child').innerHTML = t.footer;
        document.querySelector('.footer-sub').innerHTML = t.footerSub;
        
        if(lang === 'es') {
            langEsBtn.classList.add('active');
            langEnBtn.classList.remove('active');
        } else {
            langEnBtn.classList.add('active');
            langEsBtn.classList.remove('active');
        }
    }

    if(langEsBtn && langEnBtn) {
        langEsBtn.addEventListener('click', () => setLanguage('es'));
        langEnBtn.addEventListener('click', () => setLanguage('en'));
    }

    // 8. Generate PDF from HTML (Using Native Print for Vector Text & Perfect Layout)
    const downloadBtn = document.getElementById('download-btn-action');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            // Trigger the browser's native print dialog
            // The @media print CSS rules will format it perfectly as a white-background professional CV
            window.print();
        });
    }
});
