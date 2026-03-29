tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        midnight: '#0A1128', // Azul Meia-noite Profundo
                        gold: {
                            light: '#D4AF37',
                            DEFAULT: '#B89146', // Dourado Fosco
                            dark: '#967332',
                        },
                        ice: '#F8FAFC', // Branco Gelo
                    },
                    fontFamily: {
                        serif: ['Playfair Display', 'serif'],
                        sans: ['Inter', 'sans-serif'],
                    }
                }
            }
        }


        // Inicializar Ícones
        lucide.createIcons();

        // Menu Mobile Toggle
        const menuBtn = document.getElementById('menu-btn');
        const closeMenu = document.getElementById('close-menu');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuOverlay = document.getElementById('menu-overlay');

        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('hidden');
            menuOverlay.classList.remove('hidden');
        });

        closeMenu.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuOverlay.classList.add('hidden');
        });

        menuOverlay.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuOverlay.classList.add('hidden');
        });

        // Fechar menu ao clicar em links
        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('translate-x-full');
            });
        });

        // Navbar Scroll Effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('glass-header', 'py-4');
                navbar.classList.remove('py-6');
            } else {
                navbar.classList.remove('glass-header', 'py-4');
                navbar.classList.add('py-6');
            }
        });

        // Adicionar classe ao rolar a página
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Scroll Reveal Animation
        const revealElements = document.querySelectorAll('.reveal');
        const reveal = () => {
            revealElements.forEach(el => {
                const windowHeight = window.innerHeight;
                const elementTop = el.getBoundingClientRect().top;
                const elementVisible = 150;
                if (elementTop < windowHeight - elementVisible) {
                    el.classList.add('active');
                }
            });
        }
        window.addEventListener('scroll', reveal);
        window.addEventListener('load', reveal);

        // Simulação de Envio de Formulário
        document.getElementById('contactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Enviando...";
            btn.disabled = true;

            setTimeout(() => {
                alert('Mensagem enviada com sucesso! Nossa equipe entrará em contato em breve.');
                btn.innerText = originalText;
                btn.disabled = false;
                e.target.reset();
            }, 1500);
        });
