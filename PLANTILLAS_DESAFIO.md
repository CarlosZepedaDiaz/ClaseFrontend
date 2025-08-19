# 📝 PLANTILLAS Y EJEMPLOS PARA EL DESAFÍO

## 🏗️ Estructura HTML Base Recomendada

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Departamento de [Nombre] - Universidad">
    <title>Departamento de [Nombre] | Universidad</title>
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Estilos -->
    <link rel="stylesheet" href="styles/main.css">
    <link rel="stylesheet" href="styles/responsive.css">
</head>
<body>
    <!-- Header -->
    <header class="header">
        <nav class="nav">
            <div class="nav__container">
                <div class="nav__brand">
                    <img src="assets/images/logo.png" alt="Logo Universidad" class="nav__logo">
                    <span class="nav__title">Departamento de [Nombre]</span>
                </div>
                
                <ul class="nav__menu" id="nav-menu">
                    <li class="nav__item">
                        <a href="#inicio" class="nav__link nav__link--active">Inicio</a>
                    </li>
                    <li class="nav__item">
                        <a href="#programas" class="nav__link">Programas</a>
                    </li>
                    <li class="nav__item">
                        <a href="#facultad" class="nav__link">Facultad</a>
                    </li>
                    <li class="nav__item">
                        <a href="#investigacion" class="nav__link">Investigación</a>
                    </li>
                    <li class="nav__item">
                        <a href="#contacto" class="nav__link">Contacto</a>
                    </li>
                </ul>
                
                <button class="nav__toggle" id="nav-toggle" aria-label="Abrir menú">
                    <span class="nav__toggle-line"></span>
                    <span class="nav__toggle-line"></span>
                    <span class="nav__toggle-line"></span>
                </button>
            </div>
        </nav>
    </header>

    <!-- Main Content -->
    <main class="main">
        <!-- Hero Section -->
        <section class="hero" id="inicio">
            <div class="hero__container">
                <div class="hero__content">
                    <h1 class="hero__title">Departamento de [Nombre]</h1>
                    <p class="hero__description">
                        Formando profesionales de excelencia con visión innovadora
                        y compromiso social para el futuro.
                    </p>
                    <div class="hero__actions">
                        <a href="#programas" class="btn btn--primary">Conocer Programas</a>
                        <a href="#contacto" class="btn btn--secondary">Contactar</a>
                    </div>
                </div>
                <div class="hero__image">
                    <img src="assets/images/hero-image.jpg" alt="Estudiantes del departamento">
                </div>
            </div>
        </section>

        <!-- Programs Section -->
        <section class="programs" id="programas">
            <div class="container">
                <header class="section__header">
                    <h2 class="section__title">Nuestros Programas</h2>
                    <p class="section__description">
                        Ofrecemos programas académicos de alta calidad que preparan
                        a nuestros estudiantes para los desafíos del futuro.
                    </p>
                </header>
                
                <div class="programs__grid">
                    <article class="program-card">
                        <div class="program-card__image">
                            <img src="assets/images/program1.jpg" alt="Programa 1">
                        </div>
                        <div class="program-card__content">
                            <h3 class="program-card__title">Licenciatura en [Área]</h3>
                            <p class="program-card__description">
                                Descripción del programa académico y sus objetivos principales.
                            </p>
                            <div class="program-card__details">
                                <span class="program-card__duration">4 años</span>
                                <span class="program-card__modality">Presencial</span>
                            </div>
                            <a href="#" class="program-card__link">Más información</a>
                        </div>
                    </article>
                    
                    <!-- Repetir para más programas -->
                </div>
            </div>
        </section>

        <!-- Faculty Section -->
        <section class="faculty" id="facultad">
            <div class="container">
                <header class="section__header">
                    <h2 class="section__title">Nuestro Equipo</h2>
                    <p class="section__description">
                        Profesores e investigadores comprometidos con la excelencia académica.
                    </p>
                </header>
                
                <div class="faculty__grid">
                    <article class="faculty-card">
                        <div class="faculty-card__image">
                            <img src="assets/images/professor1.jpg" alt="Dr. [Nombre]">
                        </div>
                        <div class="faculty-card__content">
                            <h3 class="faculty-card__name">Dr. [Nombre Completo]</h3>
                            <p class="faculty-card__title">Director del Departamento</p>
                            <p class="faculty-card__specialization">Especialización en [Área]</p>
                            <div class="faculty-card__contact">
                                <a href="mailto:email@universidad.edu" class="faculty-card__email">
                                    email@universidad.edu
                                </a>
                            </div>
                        </div>
                    </article>
                    
                    <!-- Repetir para más profesores -->
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section class="contact" id="contacto">
            <div class="container">
                <header class="section__header">
                    <h2 class="section__title">Contacto</h2>
                    <p class="section__description">
                        ¿Tienes preguntas? Estamos aquí para ayudarte.
                    </p>
                </header>
                
                <div class="contact__content">
                    <div class="contact__info">
                        <div class="contact__item">
                            <h3 class="contact__item-title">Ubicación</h3>
                            <p class="contact__item-text">
                                Edificio [Nombre], Piso [X]<br>
                                Universidad [Nombre]<br>
                                Ciudad, País
                            </p>
                        </div>
                        
                        <div class="contact__item">
                            <h3 class="contact__item-title">Teléfono</h3>
                            <p class="contact__item-text">
                                +XX (XXX) XXX-XXXX
                            </p>
                        </div>
                        
                        <div class="contact__item">
                            <h3 class="contact__item-title">Email</h3>
                            <p class="contact__item-text">
                                info@departamento.universidad.edu
                            </p>
                        </div>
                    </div>
                    
                    <form class="contact__form" id="contact-form">
                        <div class="form__group">
                            <label for="name" class="form__label">Nombre completo</label>
                            <input type="text" id="name" name="name" class="form__input" required>
                            <span class="form__error" id="name-error"></span>
                        </div>
                        
                        <div class="form__group">
                            <label for="email" class="form__label">Correo electrónico</label>
                            <input type="email" id="email" name="email" class="form__input" required>
                            <span class="form__error" id="email-error"></span>
                        </div>
                        
                        <div class="form__group">
                            <label for="subject" class="form__label">Asunto</label>
                            <select id="subject" name="subject" class="form__select" required>
                                <option value="">Selecciona un asunto</option>
                                <option value="admisiones">Admisiones</option>
                                <option value="programas">Información de programas</option>
                                <option value="investigacion">Investigación</option>
                                <option value="otro">Otro</option>
                            </select>
                            <span class="form__error" id="subject-error"></span>
                        </div>
                        
                        <div class="form__group">
                            <label for="message" class="form__label">Mensaje</label>
                            <textarea id="message" name="message" class="form__textarea" rows="5" required></textarea>
                            <span class="form__error" id="message-error"></span>
                        </div>
                        
                        <button type="submit" class="btn btn--primary btn--full-width">
                            Enviar mensaje
                        </button>
                    </form>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer__content">
                <div class="footer__section">
                    <h3 class="footer__title">Departamento de [Nombre]</h3>
                    <p class="footer__text">
                        Formando profesionales de excelencia desde [Año].
                    </p>
                </div>
                
                <div class="footer__section">
                    <h3 class="footer__title">Enlaces rápidos</h3>
                    <ul class="footer__links">
                        <li><a href="#programas" class="footer__link">Programas</a></li>
                        <li><a href="#facultad" class="footer__link">Facultad</a></li>
                        <li><a href="#investigacion" class="footer__link">Investigación</a></li>
                        <li><a href="#contacto" class="footer__link">Contacto</a></li>
                    </ul>
                </div>
                
                <div class="footer__section">
                    <h3 class="footer__title">Síguenos</h3>
                    <div class="footer__social">
                        <a href="#" class="footer__social-link" aria-label="Facebook">
                            <i class="fab fa-facebook-f"></i>
                        </a>
                        <a href="#" class="footer__social-link" aria-label="Twitter">
                            <i class="fab fa-twitter"></i>
                        </a>
                        <a href="#" class="footer__social-link" aria-label="LinkedIn">
                            <i class="fab fa-linkedin-in"></i>
                        </a>
                    </div>
                </div>
            </div>
            
            <div class="footer__bottom">
                <p class="footer__copyright">
                    © 2024 Universidad [Nombre]. Todos los derechos reservados.
                </p>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="scripts/main.js"></script>
</body>
</html>
```

---

## 🎨 Variables CSS Base

```css
/* styles/main.css */
:root {
  /* Colores principales */
  --primary-color: #2563eb;
  --primary-light: #3b82f6;
  --primary-dark: #1d4ed8;
  
  --secondary-color: #7c3aed;
  --secondary-light: #8b5cf6;
  --secondary-dark: #6d28d9;
  
  --accent-color: #10b981;
  --accent-light: #34d399;
  --accent-dark: #059669;
  
  /* Colores neutros */
  --white: #ffffff;
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  --gray-200: #e5e7eb;
  --gray-300: #d1d5db;
  --gray-400: #9ca3af;
  --gray-500: #6b7280;
  --gray-600: #4b5563;
  --gray-700: #374151;
  --gray-800: #1f2937;
  --gray-900: #111827;
  --black: #000000;
  
  /* Tipografías */
  --font-primary: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-secondary: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  
  /* Tamaños de fuente */
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 1.875rem;  /* 30px */
  --text-4xl: 2.25rem;   /* 36px */
  --text-5xl: 3rem;      /* 48px */
  
  /* Pesos de fuente */
  --font-light: 300;
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
  
  /* Espaciados */
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  
  /* Bordes */
  --border-radius-sm: 0.25rem;
  --border-radius: 0.5rem;
  --border-radius-lg: 0.75rem;
  --border-radius-xl: 1rem;
  --border-radius-full: 9999px;
  
  /* Sombras */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  
  /* Transiciones */
  --transition-fast: 150ms ease-in-out;
  --transition-normal: 300ms ease-in-out;
  --transition-slow: 500ms ease-in-out;
  
  /* Breakpoints (para usar en JavaScript) */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}
```

---

## ⚡ JavaScript Base Structure

```javascript
// scripts/main.js

/**
 * Clase principal para manejar la funcionalidad del sitio
 */
class DepartmentWebsite {
    constructor() {
        this.init();
    }
    
    /**
     * Inicializa todas las funcionalidades
     */
    init() {
        this.initNavigation();
        this.initSmoothScroll();
        this.initFormValidation();
        this.initAnimations();
        
        // Event listeners
        this.addEventListeners();
        
        console.log('🚀 Sitio web del departamento inicializado');
    }
    
    /**
     * Inicializa la navegación responsiva
     */
    initNavigation() {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('nav__menu--active');
                navToggle.classList.toggle('nav__toggle--active');
                
                // Actualizar aria-expanded
                const isExpanded = navMenu.classList.contains('nav__menu--active');
                navToggle.setAttribute('aria-expanded', isExpanded);
            });
            
            // Cerrar menú al hacer click en un enlace
            const navLinks = navMenu.querySelectorAll('.nav__link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('nav__menu--active');
                    navToggle.classList.remove('nav__toggle--active');
                    navToggle.setAttribute('aria-expanded', 'false');
                });
            });
        }
    }
    
    /**
     * Inicializa el scroll suave
     */
    initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80; // Ajuste para header fijo
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    /**
     * Inicializa la validación de formularios
     */
    initFormValidation() {
        const contactForm = document.getElementById('contact-form');
        
        if (contactForm) {
            const validator = new FormValidator(contactForm);
            validator.init();
        }
    }
    
    /**
     * Inicializa las animaciones
     */
    initAnimations() {
        // Intersection Observer para animaciones al hacer scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        // Observar elementos que se deben animar
        const animatedElements = document.querySelectorAll(
            '.program-card, .faculty-card, .section__header'
        );
        
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
    
    /**
     * Agrega event listeners globales
     */
    addEventListeners() {
        // Actualizar navegación activa al hacer scroll
        window.addEventListener('scroll', this.updateActiveNavigation.bind(this));
        
        // Manejar redimensionamiento de ventana
        window.addEventListener('resize', this.handleResize.bind(this));
    }
    
    /**
     * Actualiza la navegación activa basada en la posición del scroll
     */
    updateActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav__link');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && 
                window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('nav__link--active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('nav__link--active');
            }
        });
    }
    
    /**
     * Maneja el redimensionamiento de la ventana
     */
    handleResize() {
        // Cerrar menú móvil si se redimensiona a desktop
        if (window.innerWidth >= 768) {
            const navMenu = document.getElementById('nav-menu');
            const navToggle = document.getElementById('nav-toggle');
            
            if (navMenu && navToggle) {
                navMenu.classList.remove('nav__menu--active');
                navToggle.classList.remove('nav__toggle--active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        }
    }
}

/**
 * Clase para validación de formularios
 */
class FormValidator {
    constructor(form) {
        this.form = form;
        this.errors = {};
    }
    
    init() {
        this.form.addEventListener('submit', this.handleSubmit.bind(this));
        
        // Validación en tiempo real
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    }
    
    handleSubmit(e) {
        e.preventDefault();
        
        if (this.validateForm()) {
            this.submitForm();
        }
    }
    
    validateForm() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';
        
        // Validación requerida
        if (field.hasAttribute('required') && !value) {
            errorMessage = 'Este campo es requerido';
            isValid = false;
        }
        
        // Validación específica por tipo
        if (value && field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                errorMessage = 'Ingresa un email válido';
                isValid = false;
            }
        }
        
        if (value && fieldName === 'name' && value.length < 2) {
            errorMessage = 'El nombre debe tener al menos 2 caracteres';
            isValid = false;
        }
        
        if (value && fieldName === 'message' && value.length < 10) {
            errorMessage = 'El mensaje debe tener al menos 10 caracteres';
            isValid = false;
        }
        
        this.showError(field, errorMessage);
        return isValid;
    }
    
    showError(field, message) {
        const errorElement = document.getElementById(`${field.name}-error`);
        
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = message ? 'block' : 'none';
        }
        
        field.classList.toggle('form__input--error', !!message);
    }
    
    clearError(field) {
        this.showError(field, '');
    }
    
    async submitForm() {
        const formData = new FormData(this.form);
        const submitButton = this.form.querySelector('button[type="submit"]');
        
        // Mostrar estado de carga
        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';
        
        try {
            // Simular envío (reemplazar con endpoint real)
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Mostrar mensaje de éxito
            this.showSuccessMessage();
            this.form.reset();
            
        } catch (error) {
            console.error('Error al enviar formulario:', error);
            this.showErrorMessage();
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'Enviar mensaje';
        }
    }
    
    showSuccessMessage() {
        // Implementar notificación de éxito
        alert('¡Mensaje enviado correctamente! Te contactaremos pronto.');
    }
    
    showErrorMessage() {
        // Implementar notificación de error
        alert('Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.');
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new DepartmentWebsite();
});
```

---

## 📱 CSS Responsivo Base

```css
/* styles/responsive.css */

/* Mobile First Approach */

/* Estilos base (móvil) */
.container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 var(--space-4);
}

/* Navegación responsiva */
.nav__menu {
    position: fixed;
    top: 0;
    right: -100%;
    width: 100%;
    height: 100vh;
    background: var(--white);
    flex-direction: column;
    justify-content: center;
    align-items: center;
    transition: right var(--transition-normal);
    z-index: 1000;
}

.nav__menu--active {
    right: 0;
}

.nav__toggle {
    display: flex;
    flex-direction: column;
    width: 24px;
    height: 24px;
    background: none;
    border: none;
    cursor: pointer;
    z-index: 1001;
}

.nav__toggle-line {
    width: 100%;
    height: 2px;
    background: var(--gray-800);
    margin: 2px 0;
    transition: var(--transition-fast);
}

.nav__toggle--active .nav__toggle-line:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
}

.nav__toggle--active .nav__toggle-line:nth-child(2) {
    opacity: 0;
}

.nav__toggle--active .nav__toggle-line:nth-child(3) {
    transform: rotate(-45deg) translate(7px, -6px);
}

/* Hero responsivo */
.hero__container {
    flex-direction: column;
    text-align: center;
}

.hero__content {
    order: 2;
    margin-top: var(--space-8);
}

.hero__image {
    order: 1;
}

/* Grids responsivos */
.programs__grid,
.faculty__grid {
    display: grid;
    gap: var(--space-6);
    grid-template-columns: 1fr;
}

/* Formulario responsivo */
.contact__content {
    flex-direction: column;
    gap: var(--space-8);
}

/* Tablet (768px y arriba) */
@media (min-width: 768px) {
    .container {
        padding: 0 var(--space-6);
    }
    
    .nav__menu {
        position: static;
        width: auto;
        height: auto;
        background: transparent;
        flex-direction: row;
        justify-content: flex-end;
        right: 0;
    }
    
    .nav__toggle {
        display: none;
    }
    
    .hero__container {
        flex-direction: row;
        align-items: center;
        text-align: left;
    }
    
    .hero__content {
        order: 1;
        flex: 1;
        margin-top: 0;
        margin-right: var(--space-8);
    }
    
    .hero__image {
        order: 2;
        flex: 1;
    }
    
    .programs__grid {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .faculty__grid {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .contact__content {
        flex-direction: row;
    }
    
    .contact__info {
        flex: 1;
    }
    
    .contact__form {
        flex: 1;
    }
}

/* Desktop (1024px y arriba) */
@media (min-width: 1024px) {
    .container {
        padding: 0 var(--space-8);
    }
    
    .programs__grid {
        grid-template-columns: repeat(3, 1fr);
    }
    
    .faculty__grid {
        grid-template-columns: repeat(3, 1fr);
    }
    
    .hero__title {
        font-size: var(--text-5xl);
    }
    
    .section__title {
        font-size: var(--text-4xl);
    }
}

/* Desktop grande (1280px y arriba) */
@media (min-width: 1280px) {
    .programs__grid {
        grid-template-columns: repeat(4, 1fr);
    }
    
    .faculty__grid {
        grid-template-columns: repeat(4, 1fr);
    }
}

/* Animaciones */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-in {
    animation: fadeInUp 0.6s ease-out forwards;
}

/* Utilidades responsivas */
.hidden-mobile {
    display: none;
}

@media (min-width: 768px) {
    .hidden-mobile {
        display: block;
    }
    
    .hidden-desktop {
        display: none;
    }
}
```

---

## 🎯 Checklist de Implementación

### ✅ Fase 1: Estructura Base
- [ ] Crear estructura de carpetas
- [ ] Implementar HTML semántico
- [ ] Configurar variables CSS
- [ ] Establecer tipografías (Google Fonts)
- [ ] Crear sistema de colores

### ✅ Fase 2: Estilos y Layout
- [ ] Implementar navegación responsiva
- [ ] Crear sección hero
- [ ] Diseñar cards de programas
- [ ] Estilizar sección de facultad
- [ ] Implementar formulario de contacto
- [ ] Crear footer

### ✅ Fase 3: Interactividad
- [ ] Navegación móvil funcional
- [ ] Scroll suave entre secciones
- [ ] Validación de formularios
- [ ] Animaciones al hacer scroll
- [ ] Navegación activa dinámica

### ✅ Fase 4: Optimización
- [ ] Testing en diferentes dispositivos
- [ ] Validación de accesibilidad
- [ ] Optimización de rendimiento
- [ ] Documentación del código
- [ ] Testing de formularios

---

## 🚀 Consejos de Implementación

1. **Empiecen con mobile-first**: Diseñen primero para móvil y luego escalen
2. **Usen las variables CSS**: Mantengan consistencia en colores y espaciados
3. **Comenten su código**: Expliquen decisiones importantes
4. **Testen frecuentemente**: Prueben en diferentes navegadores y dispositivos
5. **Mantengan simplicidad**: No sobrecarguen con efectos innecesarios

¡Buena suerte con el proyecto! 🎉