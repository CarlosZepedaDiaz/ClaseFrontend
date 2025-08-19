/**
 * ========================================
 * EDUCATIONAL WEB APPLICATION SCRIPTS
 * ========================================
 * 
 * @fileoverview Script principal para aplicación web educativa
 * @author Sistema de desarrollo web
 * @version 2.0
 * @since 2024
 * 
 * @description
 * Este archivo contiene toda la lógica JavaScript para la aplicación web educativa.
 * Implementa patrones de diseño modernos, arquitectura modular y mejores prácticas.
 * 
 * CARACTERÍSTICAS:
 * - Arquitectura modular con clases ES6+
 * - Documentación JSDoc completa
 * - Manejo de errores robusto
 * - Optimización de rendimiento
 * - Accesibilidad mejorada
 * - Compatibilidad cross-browser
 * - Lazy loading y optimizaciones
 * 
 * PATRONES IMPLEMENTADOS:
 * - Module Pattern
 * - Observer Pattern
 * - Singleton Pattern
 * - Factory Pattern
 * - Command Pattern
 */

'use strict';

/**
 * Configuración global de la aplicación
 * @namespace AppConfig
 */
const AppConfig = {
  /** @type {string} Versión de la aplicación */
  version: '2.0.0',
  
  /** @type {boolean} Modo debug activado */
  debug: false,
  
  /** @type {Object} Configuración de animaciones */
  animations: {
    duration: 300,
    easing: 'ease-in-out',
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  },
  
  /** @type {Object} Configuración de accesibilidad */
  accessibility: {
    announceChanges: true,
    focusManagement: true,
    keyboardNavigation: true
  },
  
  /** @type {Object} Selectores CSS comunes */
  selectors: {
    nav: '.nav',
    navLinks: '.nav__link',
    cards: '.card',
    forms: '.form',
    buttons: '.btn',
    sections: '.section'
  }
};

/**
 * Utilidades generales de la aplicación
 * @namespace Utils
 */
const Utils = {
  /**
   * Función debounce para optimizar eventos
   * @param {Function} func - Función a ejecutar
   * @param {number} wait - Tiempo de espera en ms
   * @param {boolean} immediate - Ejecutar inmediatamente
   * @returns {Function} Función debounced
   */
  debounce(func, wait, immediate = false) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        timeout = null;
        if (!immediate) func.apply(this, args);
      };
      const callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(this, args);
    };
  },

  /**
   * Función throttle para limitar ejecución
   * @param {Function} func - Función a ejecutar
   * @param {number} limit - Límite de tiempo en ms
   * @returns {Function} Función throttled
   */
  throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  /**
   * Selector de elementos con validación
   * @param {string} selector - Selector CSS
   * @param {Element} context - Contexto de búsqueda
   * @returns {Element|null} Elemento encontrado
   */
  $(selector, context = document) {
    try {
      return context.querySelector(selector);
    } catch (error) {
      this.logError('Selector inválido:', selector, error);
      return null;
    }
  },

  /**
   * Selector múltiple de elementos
   * @param {string} selector - Selector CSS
   * @param {Element} context - Contexto de búsqueda
   * @returns {NodeList} Lista de elementos
   */
  $$(selector, context = document) {
    try {
      return context.querySelectorAll(selector);
    } catch (error) {
      this.logError('Selector inválido:', selector, error);
      return [];
    }
  },

  /**
   * Logging con niveles
   * @param {string} level - Nivel de log
   * @param {...any} args - Argumentos a loggear
   */
  log(level, ...args) {
    if (!AppConfig.debug && level !== 'error') return;
    
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`;
    
    switch (level) {
      case 'error':
        console.error(prefix, ...args);
        break;
      case 'warn':
        console.warn(prefix, ...args);
        break;
      case 'info':
        console.info(prefix, ...args);
        break;
      default:
        console.log(prefix, ...args);
    }
  },

  /**
   * Log de errores
   * @param {...any} args - Argumentos del error
   */
  logError(...args) {
    this.log('error', ...args);
  },

  /**
   * Verificar si un elemento está en el viewport
   * @param {Element} element - Elemento a verificar
   * @param {number} threshold - Umbral de visibilidad (0-1)
   * @returns {boolean} Si está visible
   */
  isInViewport(element, threshold = 0.1) {
    if (!element) return false;
    
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;
    
    const vertInView = (rect.top <= windowHeight) && ((rect.top + rect.height) >= 0);
    const horInView = (rect.left <= windowWidth) && ((rect.left + rect.width) >= 0);
    
    return vertInView && horInView;
  },

  /**
   * Animar elemento con CSS
   * @param {Element} element - Elemento a animar
   * @param {string} animation - Clase de animación
   * @param {number} duration - Duración en ms
   * @returns {Promise} Promise que resuelve al terminar
   */
  animate(element, animation, duration = AppConfig.animations.duration) {
    return new Promise((resolve) => {
      if (!element || AppConfig.animations.reducedMotion) {
        resolve();
        return;
      }

      const animationName = `animate__${animation}`;
      element.classList.add('animate__animated', animationName);

      const handleAnimationEnd = (event) => {
        event.stopPropagation();
        element.classList.remove('animate__animated', animationName);
        element.removeEventListener('animationend', handleAnimationEnd);
        resolve();
      };

      element.addEventListener('animationend', handleAnimationEnd);
      
      // Fallback timeout
      setTimeout(() => {
        element.classList.remove('animate__animated', animationName);
        resolve();
      }, duration + 100);
    });
  },

  /**
   * Crear elemento HTML con atributos
   * @param {string} tag - Tag del elemento
   * @param {Object} attributes - Atributos del elemento
   * @param {string} content - Contenido del elemento
   * @returns {Element} Elemento creado
   */
  createElement(tag, attributes = {}, content = '') {
    const element = document.createElement(tag);
    
    Object.entries(attributes).forEach(([key, value]) => {
      if (key === 'className') {
        element.className = value;
      } else if (key === 'dataset') {
        Object.entries(value).forEach(([dataKey, dataValue]) => {
          element.dataset[dataKey] = dataValue;
        });
      } else {
        element.setAttribute(key, value);
      }
    });
    
    if (content) {
      element.innerHTML = content;
    }
    
    return element;
  },

  /**
   * Formatear fecha
   * @param {Date} date - Fecha a formatear
   * @param {Object} options - Opciones de formato
   * @returns {string} Fecha formateada
   */
  formatDate(date, options = {}) {
    const defaultOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    
    return new Intl.DateTimeFormat('es-ES', { ...defaultOptions, ...options }).format(date);
  }
};

/**
 * Gestor de eventos centralizado
 * @class EventManager
 */
class EventManager {
  constructor() {
    /** @type {Map} Mapa de eventos registrados */
    this.events = new Map();
    
    /** @type {WeakMap} Mapa de elementos y sus eventos */
    this.elementEvents = new WeakMap();
  }

  /**
   * Registrar evento
   * @param {Element|string} target - Elemento o selector
   * @param {string} event - Tipo de evento
   * @param {Function} handler - Manejador del evento
   * @param {Object} options - Opciones del evento
   */
  on(target, event, handler, options = {}) {
    try {
      const element = typeof target === 'string' ? Utils.$(target) : target;
      if (!element) {
        Utils.logError('Elemento no encontrado para evento:', target);
        return;
      }

      const wrappedHandler = (e) => {
        try {
          handler.call(element, e);
        } catch (error) {
          Utils.logError('Error en manejador de evento:', error);
        }
      };

      element.addEventListener(event, wrappedHandler, options);
      
      // Guardar referencia para poder remover después
      if (!this.elementEvents.has(element)) {
        this.elementEvents.set(element, new Map());
      }
      
      const elementEventMap = this.elementEvents.get(element);
      if (!elementEventMap.has(event)) {
        elementEventMap.set(event, []);
      }
      
      elementEventMap.get(event).push({ handler, wrappedHandler, options });
      
    } catch (error) {
      Utils.logError('Error registrando evento:', error);
    }
  }

  /**
   * Remover evento
   * @param {Element|string} target - Elemento o selector
   * @param {string} event - Tipo de evento
   * @param {Function} handler - Manejador específico (opcional)
   */
  off(target, event, handler = null) {
    try {
      const element = typeof target === 'string' ? Utils.$(target) : target;
      if (!element || !this.elementEvents.has(element)) return;

      const elementEventMap = this.elementEvents.get(element);
      if (!elementEventMap.has(event)) return;

      const handlers = elementEventMap.get(event);
      
      if (handler) {
        // Remover manejador específico
        const index = handlers.findIndex(h => h.handler === handler);
        if (index !== -1) {
          const { wrappedHandler, options } = handlers[index];
          element.removeEventListener(event, wrappedHandler, options);
          handlers.splice(index, 1);
        }
      } else {
        // Remover todos los manejadores del evento
        handlers.forEach(({ wrappedHandler, options }) => {
          element.removeEventListener(event, wrappedHandler, options);
        });
        handlers.length = 0;
      }
      
    } catch (error) {
      Utils.logError('Error removiendo evento:', error);
    }
  }

  /**
   * Delegación de eventos
   * @param {Element|string} container - Contenedor
   * @param {string} selector - Selector de elementos hijos
   * @param {string} event - Tipo de evento
   * @param {Function} handler - Manejador del evento
   */
  delegate(container, selector, event, handler) {
    this.on(container, event, (e) => {
      const target = e.target.closest(selector);
      if (target) {
        handler.call(target, e);
      }
    });
  }

  /**
   * Emitir evento personalizado
   * @param {Element|string} target - Elemento objetivo
   * @param {string} eventName - Nombre del evento
   * @param {Object} detail - Datos del evento
   */
  emit(target, eventName, detail = {}) {
    try {
      const element = typeof target === 'string' ? Utils.$(target) : target;
      if (!element) return;

      const customEvent = new CustomEvent(eventName, {
        detail,
        bubbles: true,
        cancelable: true
      });

      element.dispatchEvent(customEvent);
    } catch (error) {
      Utils.logError('Error emitiendo evento:', error);
    }
  }
}

/**
 * Gestor de navegación y routing
 * @class NavigationManager
 */
class NavigationManager {
  constructor() {
    /** @type {string} Sección activa actual */
    this.activeSection = '';
    
    /** @type {Map} Mapa de secciones */
    this.sections = new Map();
    
    /** @type {EventManager} Gestor de eventos */
    this.events = new EventManager();
    
    this.init();
  }

  /**
   * Inicializar navegación
   */
  init() {
    this.setupNavigation();
    this.setupSmoothScrolling();
    this.setupActiveStates();
    this.setupKeyboardNavigation();
    
    Utils.log('info', 'NavigationManager inicializado');
  }

  /**
   * Configurar navegación principal
   */
  setupNavigation() {
    const navLinks = Utils.$$(AppConfig.selectors.navLinks);
    
    navLinks.forEach(link => {
      this.events.on(link, 'click', (e) => {
        e.preventDefault();
        
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          this.navigateToSection(href.substring(1));
        }
      });
    });
  }

  /**
   * Configurar scroll suave
   */
  setupSmoothScrolling() {
    // Interceptar todos los enlaces internos
    this.events.delegate(document, 'a[href^="#"]', 'click', (e) => {
      e.preventDefault();
      
      const href = e.target.getAttribute('href');
      if (href && href !== '#') {
        this.scrollToElement(href.substring(1));
      }
    });
  }

  /**
   * Configurar estados activos basados en scroll
   */
  setupActiveStates() {
    const updateActiveSection = Utils.throttle(() => {
      this.updateActiveSection();
    }, 100);

    this.events.on(window, 'scroll', updateActiveSection);
    this.events.on(window, 'resize', updateActiveSection);
    
    // Actualizar al cargar
    setTimeout(() => this.updateActiveSection(), 100);
  }

  /**
   * Configurar navegación por teclado
   */
  setupKeyboardNavigation() {
    this.events.on(document, 'keydown', (e) => {
      // Navegación con Tab mejorada
      if (e.key === 'Tab') {
        this.handleTabNavigation(e);
      }
      
      // Atajos de teclado
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'Home':
            e.preventDefault();
            this.scrollToTop();
            break;
          case 'End':
            e.preventDefault();
            this.scrollToBottom();
            break;
        }
      }
    });
  }

  /**
   * Navegar a una sección
   * @param {string} sectionId - ID de la sección
   */
  navigateToSection(sectionId) {
    this.scrollToElement(sectionId);
    this.updateActiveNavLink(sectionId);
    
    // Anunciar cambio para lectores de pantalla
    if (AppConfig.accessibility.announceChanges) {
      this.announceNavigation(sectionId);
    }
  }

  /**
   * Scroll a elemento específico
   * @param {string} elementId - ID del elemento
   */
  scrollToElement(elementId) {
    const element = Utils.$(`#${elementId}`);
    if (!element) {
      Utils.logError('Elemento no encontrado:', elementId);
      return;
    }

    const headerHeight = this.getHeaderHeight();
    const elementTop = element.offsetTop - headerHeight - 20;

    if (AppConfig.animations.reducedMotion) {
      window.scrollTo(0, elementTop);
    } else {
      window.scrollTo({
        top: elementTop,
        behavior: 'smooth'
      });
    }
  }

  /**
   * Obtener altura del header
   * @returns {number} Altura en pixels
   */
  getHeaderHeight() {
    const header = Utils.$('.header');
    const nav = Utils.$(AppConfig.selectors.nav);
    
    let height = 0;
    if (header) height += header.offsetHeight;
    if (nav) height += nav.offsetHeight;
    
    return height;
  }

  /**
   * Actualizar sección activa basada en scroll
   */
  updateActiveSection() {
    const sections = Utils.$$('section[id], .section[id]');
    const scrollPosition = window.pageYOffset + this.getHeaderHeight() + 100;

    let activeSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        activeSection = section.id;
      }
    });

    if (activeSection !== this.activeSection) {
      this.activeSection = activeSection;
      this.updateActiveNavLink(activeSection);
    }
  }

  /**
   * Actualizar enlace activo en navegación
   * @param {string} sectionId - ID de la sección activa
   */
  updateActiveNavLink(sectionId) {
    const navLinks = Utils.$$(AppConfig.selectors.navLinks);
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const isActive = href === `#${sectionId}`;
      
      link.classList.toggle('nav__link--active', isActive);
      link.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  }

  /**
   * Anunciar navegación para accesibilidad
   * @param {string} sectionId - ID de la sección
   */
  announceNavigation(sectionId) {
    const section = Utils.$(`#${sectionId}`);
    if (!section) return;

    const title = section.querySelector('h1, h2, h3, h4, h5, h6');
    const announcement = title ? 
      `Navegando a sección: ${title.textContent}` : 
      `Navegando a sección: ${sectionId}`;

    this.announceToScreenReader(announcement);
  }

  /**
   * Anunciar mensaje a lectores de pantalla
   * @param {string} message - Mensaje a anunciar
   */
  announceToScreenReader(message) {
    const announcer = Utils.$('#screen-reader-announcer') || 
      this.createScreenReaderAnnouncer();
    
    announcer.textContent = message;
    
    // Limpiar después de un tiempo
    setTimeout(() => {
      announcer.textContent = '';
    }, 1000);
  }

  /**
   * Crear elemento anunciador para lectores de pantalla
   * @returns {Element} Elemento anunciador
   */
  createScreenReaderAnnouncer() {
    const announcer = Utils.createElement('div', {
      id: 'screen-reader-announcer',
      className: 'sr-only',
      'aria-live': 'polite',
      'aria-atomic': 'true'
    });
    
    document.body.appendChild(announcer);
    return announcer;
  }

  /**
   * Scroll al inicio
   */
  scrollToTop() {
    if (AppConfig.animations.reducedMotion) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }

  /**
   * Scroll al final
   */
  scrollToBottom() {
    const documentHeight = Math.max(
      document.body.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.clientHeight,
      document.documentElement.scrollHeight,
      document.documentElement.offsetHeight
    );

    if (AppConfig.animations.reducedMotion) {
      window.scrollTo(0, documentHeight);
    } else {
      window.scrollTo({
        top: documentHeight,
        behavior: 'smooth'
      });
    }
  }

  /**
   * Manejar navegación con Tab
   * @param {KeyboardEvent} e - Evento de teclado
   */
  handleTabNavigation(e) {
    // Implementar lógica de navegación con Tab si es necesario
    // Por ejemplo, skip links, focus trapping en modales, etc.
  }
}

/**
 * Gestor de formularios
 * @class FormManager
 */
class FormManager {
  constructor() {
    /** @type {Map} Mapa de formularios registrados */
    this.forms = new Map();
    
    /** @type {EventManager} Gestor de eventos */
    this.events = new EventManager();
    
    /** @type {Object} Configuración de validación */
    this.validationConfig = {
      showErrorsOnBlur: true,
      showErrorsOnSubmit: true,
      clearErrorsOnFocus: true,
      debounceValidation: 300
    };
    
    this.init();
  }

  /**
   * Inicializar gestor de formularios
   */
  init() {
    this.setupFormHandlers();
    
    Utils.log('info', 'FormManager inicializado');
  }

  /**
   * Configurar manejadores de formularios
   */
  setupFormHandlers() {
    const forms = Utils.$$(AppConfig.selectors.forms);
    
    forms.forEach(form => {
      this.registerForm(form);
    });
  }

  /**
   * Registrar formulario
   * @param {Element} form - Elemento formulario
   */
  registerForm(form) {
    if (!form || this.forms.has(form)) return;
    
    const formData = {
      element: form,
      fields: new Map(),
      validators: new Map(),
      isValid: false
    };
    
    this.forms.set(form, formData);
    
    // Configurar eventos del formulario
    this.events.on(form, 'submit', (e) => this.handleSubmit(e, form));
    
    // Registrar campos
    const fields = form.querySelectorAll('input, textarea, select');
    fields.forEach(field => this.registerField(form, field));
  }

  /**
   * Registrar campo de formulario
   * @param {Element} form - Formulario padre
   * @param {Element} field - Campo del formulario
   */
  registerField(form, field) {
    const formData = this.forms.get(form);
    if (!formData) return;
    
    const fieldData = {
      element: field,
      isValid: false,
      errors: [],
      validators: this.getFieldValidators(field)
    };
    
    formData.fields.set(field, fieldData);
    
    // Configurar eventos del campo
    if (this.validationConfig.showErrorsOnBlur) {
      this.events.on(field, 'blur', () => this.validateField(form, field));
    }
    
    if (this.validationConfig.clearErrorsOnFocus) {
      this.events.on(field, 'focus', () => this.clearFieldErrors(field));
    }
    
    // Validación en tiempo real (debounced)
    const debouncedValidation = Utils.debounce(
      () => this.validateField(form, field),
      this.validationConfig.debounceValidation
    );
    
    this.events.on(field, 'input', debouncedValidation);
  }

  /**
   * Obtener validadores para un campo
   * @param {Element} field - Campo del formulario
   * @returns {Array} Array de validadores
   */
  getFieldValidators(field) {
    const validators = [];
    
    // Validador requerido
    if (field.hasAttribute('required')) {
      validators.push({
        name: 'required',
        message: 'Este campo es obligatorio',
        validate: (value) => value.trim().length > 0
      });
    }
    
    // Validador de email
    if (field.type === 'email') {
      validators.push({
        name: 'email',
        message: 'Ingrese un email válido',
        validate: (value) => {
          if (!value) return true; // Solo validar si hay valor
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(value);
        }
      });
    }
    
    // Validador de longitud mínima
    const minLength = field.getAttribute('minlength');
    if (minLength) {
      validators.push({
        name: 'minlength',
        message: `Mínimo ${minLength} caracteres`,
        validate: (value) => value.length >= parseInt(minLength)
      });
    }
    
    // Validador de longitud máxima
    const maxLength = field.getAttribute('maxlength');
    if (maxLength) {
      validators.push({
        name: 'maxlength',
        message: `Máximo ${maxLength} caracteres`,
        validate: (value) => value.length <= parseInt(maxLength)
      });
    }
    
    // Validador de patrón
    const pattern = field.getAttribute('pattern');
    if (pattern) {
      validators.push({
        name: 'pattern',
        message: 'Formato inválido',
        validate: (value) => {
          if (!value) return true;
          const regex = new RegExp(pattern);
          return regex.test(value);
        }
      });
    }
    
    return validators;
  }

  /**
   * Validar campo específico
   * @param {Element} form - Formulario
   * @param {Element} field - Campo a validar
   * @returns {boolean} Si el campo es válido
   */
  validateField(form, field) {
    const formData = this.forms.get(form);
    const fieldData = formData?.fields.get(field);
    
    if (!fieldData) return false;
    
    const value = field.value;
    const errors = [];
    
    // Ejecutar validadores
    fieldData.validators.forEach(validator => {
      if (!validator.validate(value)) {
        errors.push(validator.message);
      }
    });
    
    // Actualizar estado del campo
    fieldData.isValid = errors.length === 0;
    fieldData.errors = errors;
    
    // Mostrar/ocultar errores
    this.displayFieldErrors(field, errors);
    
    // Actualizar estado visual
    this.updateFieldVisualState(field, fieldData.isValid);
    
    return fieldData.isValid;
  }

  /**
   * Mostrar errores de campo
   * @param {Element} field - Campo del formulario
   * @param {Array} errors - Array de errores
   */
  displayFieldErrors(field, errors) {
    // Buscar o crear contenedor de errores
    let errorContainer = field.parentNode.querySelector('.form__error');
    
    if (errors.length > 0) {
      if (!errorContainer) {
        errorContainer = Utils.createElement('div', {
          className: 'form__error',
          'aria-live': 'polite'
        });
        field.parentNode.appendChild(errorContainer);
      }
      
      errorContainer.textContent = errors[0]; // Mostrar primer error
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', errorContainer.id || 'error-' + Date.now());
    } else {
      if (errorContainer) {
        errorContainer.remove();
      }
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    }
  }

  /**
   * Limpiar errores de campo
   * @param {Element} field - Campo del formulario
   */
  clearFieldErrors(field) {
    const errorContainer = field.parentNode.querySelector('.form__error');
    if (errorContainer) {
      errorContainer.remove();
    }
    
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    
    // Resetear estado visual
    field.classList.remove('form__input--error', 'form__input--success');
  }

  /**
   * Actualizar estado visual del campo
   * @param {Element} field - Campo del formulario
   * @param {boolean} isValid - Si el campo es válido
   */
  updateFieldVisualState(field, isValid) {
    field.classList.remove('form__input--error', 'form__input--success');
    
    if (field.value.trim().length > 0) {
      field.classList.add(isValid ? 'form__input--success' : 'form__input--error');
    }
  }

  /**
   * Validar formulario completo
   * @param {Element} form - Formulario a validar
   * @returns {boolean} Si el formulario es válido
   */
  validateForm(form) {
    const formData = this.forms.get(form);
    if (!formData) return false;
    
    let isFormValid = true;
    
    // Validar todos los campos
    formData.fields.forEach((fieldData, field) => {
      const isFieldValid = this.validateField(form, field);
      if (!isFieldValid) {
        isFormValid = false;
      }
    });
    
    formData.isValid = isFormValid;
    return isFormValid;
  }

  /**
   * Manejar envío de formulario
   * @param {Event} e - Evento de envío
   * @param {Element} form - Formulario
   */
  handleSubmit(e, form) {
    e.preventDefault();
    
    const isValid = this.validateForm(form);
    
    if (isValid) {
      this.submitForm(form);
    } else {
      this.focusFirstError(form);
      this.showFormErrors(form);
    }
  }

  /**
   * Enviar formulario
   * @param {Element} form - Formulario a enviar
   */
  async submitForm(form) {
    try {
      // Mostrar estado de carga
      this.setFormLoading(form, true);
      
      // Recopilar datos del formulario
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      
      // Simular envío (reemplazar con lógica real)
      await this.simulateFormSubmission(data);
      
      // Mostrar mensaje de éxito
      this.showSuccessMessage(form);
      
      // Resetear formulario
      this.resetForm(form);
      
    } catch (error) {
      Utils.logError('Error enviando formulario:', error);
      this.showErrorMessage(form, 'Error al enviar el formulario. Inténtelo de nuevo.');
    } finally {
      this.setFormLoading(form, false);
    }
  }

  /**
   * Simular envío de formulario
   * @param {Object} data - Datos del formulario
   * @returns {Promise} Promise del envío
   */
  simulateFormSubmission(data) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simular éxito/error aleatorio
        if (Math.random() > 0.1) {
          resolve(data);
        } else {
          reject(new Error('Error simulado'));
        }
      }, 1500);
    });
  }

  /**
   * Establecer estado de carga del formulario
   * @param {Element} form - Formulario
   * @param {boolean} loading - Estado de carga
   */
  setFormLoading(form, loading) {
    const submitButton = form.querySelector('button[type="submit"], input[type="submit"]');
    
    if (submitButton) {
      submitButton.disabled = loading;
      
      if (loading) {
        submitButton.dataset.originalText = submitButton.textContent;
        submitButton.innerHTML = '<span class="loading"></span> Enviando...';
      } else {
        submitButton.textContent = submitButton.dataset.originalText || 'Enviar';
      }
    }
    
    form.classList.toggle('form--loading', loading);
  }

  /**
   * Mostrar mensaje de éxito
   * @param {Element} form - Formulario
   */
  showSuccessMessage(form) {
    const message = Utils.createElement('div', {
      className: 'alert alert--success',
      role: 'alert'
    }, '¡Formulario enviado correctamente!');
    
    form.parentNode.insertBefore(message, form);
    
    // Remover mensaje después de un tiempo
    setTimeout(() => {
      message.remove();
    }, 5000);
  }

  /**
   * Mostrar mensaje de error
   * @param {Element} form - Formulario
   * @param {string} errorMessage - Mensaje de error
   */
  showErrorMessage(form, errorMessage) {
    const message = Utils.createElement('div', {
      className: 'alert alert--error',
      role: 'alert'
    }, errorMessage);
    
    form.parentNode.insertBefore(message, form);
    
    // Remover mensaje después de un tiempo
    setTimeout(() => {
      message.remove();
    }, 8000);
  }

  /**
   * Enfocar primer campo con error
   * @param {Element} form - Formulario
   */
  focusFirstError(form) {
    const firstErrorField = form.querySelector('.form__input--error');
    if (firstErrorField && AppConfig.accessibility.focusManagement) {
      firstErrorField.focus();
    }
  }

  /**
   * Mostrar errores del formulario
   * @param {Element} form - Formulario
   */
  showFormErrors(form) {
    const formData = this.forms.get(form);
    if (!formData) return;
    
    let errorCount = 0;
    formData.fields.forEach((fieldData) => {
      if (!fieldData.isValid) {
        errorCount++;
      }
    });
    
    if (errorCount > 0) {
      const message = `El formulario contiene ${errorCount} error${errorCount > 1 ? 'es' : ''}. Por favor, revise los campos marcados.`;
      this.showErrorMessage(form, message);
    }
  }

  /**
   * Resetear formulario
   * @param {Element} form - Formulario a resetear
   */
  resetForm(form) {
    form.reset();
    
    const formData = this.forms.get(form);
    if (formData) {
      formData.fields.forEach((fieldData, field) => {
        this.clearFieldErrors(field);
        fieldData.isValid = false;
        fieldData.errors = [];
      });
    }
  }
}

/**
 * Gestor del botón scroll-to-top
 * @class ScrollToTopManager
 */
class ScrollToTopManager {
  constructor() {
    this.button = null;
    this.isVisible = false;
    this.scrollThreshold = 300; // Mostrar después de 300px de scroll
    this.eventManager = new EventManager();
  }

  /**
   * Inicializar el botón scroll-to-top
   */
  init() {
    this.button = Utils.$('#scroll-to-top');
    if (!this.button) {
      Utils.logError('Botón scroll-to-top no encontrado');
      return;
    }

    this.setupScrollListener();
    this.setupClickHandler();
    this.updateButtonVisibility();
    Utils.log('info', 'ScrollToTopManager inicializado');
  }

  /**
   * Configurar listener de scroll
   */
  setupScrollListener() {
    const handleScroll = Utils.throttle(() => {
      this.updateButtonVisibility();
    }, 100);

    this.eventManager.on(window, 'scroll', handleScroll);
  }

  /**
   * Configurar manejador de click
   */
  setupClickHandler() {
    this.eventManager.on(this.button, 'click', (e) => {
      e.preventDefault();
      this.scrollToTop();
    });
  }

  /**
   * Actualizar visibilidad del botón
   */
  updateButtonVisibility() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const shouldShow = scrollTop > this.scrollThreshold;

    if (shouldShow !== this.isVisible) {
      this.isVisible = shouldShow;
      this.button.classList.toggle('visible', shouldShow);
      
      // Anunciar cambio para lectores de pantalla
      if (AppConfig.accessibility.announceChanges) {
        const message = shouldShow ? 'Botón volver al inicio disponible' : 'Botón volver al inicio oculto';
        this.announceChange(message);
      }
    }
  }

  /**
   * Scroll al inicio de la página
   */
  scrollToTop() {
    if (AppConfig.animations.reducedMotion) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }

    // Enfocar el elemento principal para accesibilidad
    const mainElement = Utils.$('main') || Utils.$('body');
    if (mainElement) {
      mainElement.focus();
    }
  }

  /**
   * Anunciar cambio para lectores de pantalla
   * @param {string} message - Mensaje a anunciar
   */
  announceChange(message) {
    const announcement = Utils.createElement('div', {
      className: 'sr-only',
      'aria-live': 'polite',
      'aria-atomic': 'true'
    }, message);

    document.body.appendChild(announcement);
    
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  }

  /**
   * Destruir el manager
   */
  destroy() {
    this.eventManager.removeAll();
    this.button = null;
  }
}

/**
 * Gestor de pestañas interactivas
 * @class TabManager
 */
class TabManager {
  constructor() {
    this.activeTab = null;
    this.tabButtons = [];
    this.tabPanels = [];
    this.eventManager = new EventManager();
  }

  /**
   * Inicializar el gestor de pestañas
   */
  init() {
    this.setupTabs();
    this.setupKeyboardNavigation();
    Utils.log('info', 'TabManager inicializado');
  }

  /**
   * Configurar las pestañas
   */
  setupTabs() {
    const tabContainer = Utils.$('.requirements-tabs');
    if (!tabContainer) return;

    this.tabButtons = Utils.$$('.tab-btn', tabContainer);
    this.tabPanels = Utils.$$('.tab-panel', tabContainer);

    // Configurar eventos de click en botones
    this.tabButtons.forEach(button => {
      this.eventManager.on(button, 'click', (e) => {
        e.preventDefault();
        const tabId = button.getAttribute('data-tab');
        this.switchTab(tabId);
      });

      // Mejorar accesibilidad
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', button.classList.contains('active'));
    });

    // Configurar paneles
    this.tabPanels.forEach(panel => {
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-hidden', !panel.classList.contains('active'));
    });

    // Establecer pestaña activa inicial
    const activeButton = Utils.$('.tab-btn.active', tabContainer);
    if (activeButton) {
      this.activeTab = activeButton.getAttribute('data-tab');
    }
  }

  /**
   * Cambiar a una pestaña específica
   * @param {string} tabId - ID de la pestaña
   */
  switchTab(tabId) {
    if (this.activeTab === tabId) return;

    // Desactivar pestaña actual
    this.tabButtons.forEach(button => {
      const isActive = button.getAttribute('data-tab') === tabId;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-selected', isActive);
    });

    // Mostrar/ocultar paneles
    this.tabPanels.forEach(panel => {
      const isActive = panel.id === `${tabId}-tab`;
      panel.classList.toggle('active', isActive);
      panel.setAttribute('aria-hidden', !isActive);
    });

    this.activeTab = tabId;

    // Anunciar cambio para lectores de pantalla
    this.announceTabChange(tabId);

    // Emitir evento personalizado
    this.eventManager.emit(document, 'tabChanged', { tabId });
  }

  /**
   * Configurar navegación por teclado
   */
  setupKeyboardNavigation() {
    this.tabButtons.forEach((button, index) => {
      this.eventManager.on(button, 'keydown', (e) => {
        let targetIndex = index;

        switch (e.key) {
          case 'ArrowLeft':
            e.preventDefault();
            targetIndex = index > 0 ? index - 1 : this.tabButtons.length - 1;
            break;
          case 'ArrowRight':
            e.preventDefault();
            targetIndex = index < this.tabButtons.length - 1 ? index + 1 : 0;
            break;
          case 'Home':
            e.preventDefault();
            targetIndex = 0;
            break;
          case 'End':
            e.preventDefault();
            targetIndex = this.tabButtons.length - 1;
            break;
          case 'Enter':
          case ' ':
            e.preventDefault();
            const tabId = button.getAttribute('data-tab');
            this.switchTab(tabId);
            return;
        }

        if (targetIndex !== index) {
          this.tabButtons[targetIndex].focus();
        }
      });
    });
  }

  /**
   * Anunciar cambio de pestaña para accesibilidad
   * @param {string} tabId - ID de la pestaña
   */
  announceTabChange(tabId) {
    const tabNames = {
      html: 'HTML5',
      css: 'CSS3',
      js: 'JavaScript',
      accessibility: 'Accesibilidad'
    };

    const message = `Pestaña ${tabNames[tabId] || tabId} activada`;
    this.announceToScreenReader(message);
  }

  /**
   * Anunciar mensaje a lectores de pantalla
   * @param {string} message - Mensaje a anunciar
   */
  announceToScreenReader(message) {
    if (!AppConfig.accessibility.announceChanges) return;

    let announcer = Utils.$('#screen-reader-announcer');
    if (!announcer) {
      announcer = Utils.createElement('div', {
        id: 'screen-reader-announcer',
        'aria-live': 'polite',
        'aria-atomic': 'true',
        style: 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;'
      });
      document.body.appendChild(announcer);
    }

    announcer.textContent = message;
  }

  /**
   * Obtener pestaña activa
   * @returns {string} ID de la pestaña activa
   */
  getActiveTab() {
    return this.activeTab;
  }

  /**
   * Destruir el gestor de pestañas
   */
  destroy() {
    this.tabButtons.forEach(button => {
      this.eventManager.off(button, 'click');
      this.eventManager.off(button, 'keydown');
    });
    this.tabButtons = [];
    this.tabPanels = [];
    this.activeTab = null;
  }
}

/**
 * Gestor de animaciones y efectos visuales
 * @class AnimationManager
 */
class AnimationManager {
  constructor() {
    /** @type {IntersectionObserver} Observer para animaciones de scroll */
    this.scrollObserver = null;
    
    /** @type {Set} Elementos ya animados */
    this.animatedElements = new Set();
    
    this.init();
  }

  /**
   * Inicializar gestor de animaciones
   */
  init() {
    if (AppConfig.animations.reducedMotion) {
      Utils.log('info', 'Animaciones deshabilitadas por preferencia del usuario');
      return;
    }
    
    this.setupScrollAnimations();
    this.setupHoverEffects();
    this.setupLoadingAnimations();
    
    Utils.log('info', 'AnimationManager inicializado');
  }

  /**
   * Configurar animaciones de scroll
   */
  setupScrollAnimations() {
    // Configurar Intersection Observer
    this.scrollObserver = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );
    
    // Observar elementos animables
    const animatableElements = Utils.$$('.card, .section, .component-showcase');
    animatableElements.forEach(element => {
      element.classList.add('fade-in-element');
      this.scrollObserver.observe(element);
    });
  }

  /**
   * Manejar intersección de elementos
   * @param {Array} entries - Entradas del observer
   */
  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
        this.animateElement(entry.target);
        this.animatedElements.add(entry.target);
      }
    });
  }

  /**
   * Animar elemento
   * @param {Element} element - Elemento a animar
   */
  animateElement(element) {
    // Agregar clase de animación
    element.classList.add('fade-in', 'slide-up');
    
    // Remover clases después de la animación
    setTimeout(() => {
      element.classList.remove('fade-in-element');
    }, AppConfig.animations.duration);
  }

  /**
   * Configurar efectos hover
   */
  setupHoverEffects() {
    const cards = Utils.$$(AppConfig.selectors.cards);
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        if (!AppConfig.animations.reducedMotion) {
          card.style.transform = 'translateY(-4px)';
        }
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /**
   * Configurar animaciones de carga
   */
  setupLoadingAnimations() {
    // Animar elementos al cargar la página
    window.addEventListener('load', () => {
      const header = Utils.$('.header');
      if (header) {
        Utils.animate(header, 'fadeInDown');
      }
      
      const nav = Utils.$(AppConfig.selectors.nav);
      if (nav) {
        setTimeout(() => {
          Utils.animate(nav, 'fadeInUp');
        }, 200);
      }
    });
  }

  /**
   * Destruir gestor de animaciones
   */
  destroy() {
    if (this.scrollObserver) {
      this.scrollObserver.disconnect();
    }
    
    this.animatedElements.clear();
  }
}

/**
 * Gestor de rendimiento y optimizaciones
 * @class PerformanceManager
 */
class PerformanceManager {
  constructor() {
    /** @type {Object} Métricas de rendimiento */
    this.metrics = {
      loadTime: 0,
      domContentLoaded: 0,
      firstPaint: 0,
      firstContentfulPaint: 0
    };
    
    this.init();
  }

  /**
   * Inicializar gestor de rendimiento
   */
  init() {
    this.measureLoadTimes();
    this.setupLazyLoading();
    this.optimizeImages();
    this.setupResourceHints();
    
    Utils.log('info', 'PerformanceManager inicializado');
  }

  /**
   * Medir tiempos de carga
   */
  measureLoadTimes() {
    // Medir DOMContentLoaded
    document.addEventListener('DOMContentLoaded', () => {
      this.metrics.domContentLoaded = performance.now();
    });
    
    // Medir load completo
    window.addEventListener('load', () => {
      this.metrics.loadTime = performance.now();
      this.reportMetrics();
    });
    
    // Medir Paint Timing si está disponible
    if ('PerformanceObserver' in window) {
      try {
        const paintObserver = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            if (entry.name === 'first-paint') {
              this.metrics.firstPaint = entry.startTime;
            } else if (entry.name === 'first-contentful-paint') {
              this.metrics.firstContentfulPaint = entry.startTime;
            }
          });
        });
        
        paintObserver.observe({ entryTypes: ['paint'] });
      } catch (error) {
        Utils.logError('Error configurando PerformanceObserver:', error);
      }
    }
  }

  /**
   * Reportar métricas de rendimiento
   */
  reportMetrics() {
    if (AppConfig.debug) {
      console.table(this.metrics);
    }
    
    // Enviar métricas a analytics (si está configurado)
    this.sendMetricsToAnalytics();
  }

  /**
   * Enviar métricas a analytics
   */
  sendMetricsToAnalytics() {
    // Implementar envío a Google Analytics, etc.
    // gtag('event', 'timing_complete', {
    //   name: 'load',
    //   value: Math.round(this.metrics.loadTime)
    // });
  }

  /**
   * Configurar lazy loading
   */
  setupLazyLoading() {
    // Lazy loading para imágenes
    const images = Utils.$$('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
          }
        });
      });
      
      images.forEach(img => imageObserver.observe(img));
    } else {
      // Fallback para navegadores sin soporte
      images.forEach(img => img.classList.add('loaded'));
    }
  }

  /**
   * Optimizar imágenes
   */
  optimizeImages() {
    const images = Utils.$$('img');
    
    images.forEach(img => {
      // Agregar atributos de optimización
      if (!img.hasAttribute('loading')) {
        img.setAttribute('loading', 'lazy');
      }
      
      if (!img.hasAttribute('decoding')) {
        img.setAttribute('decoding', 'async');
      }
      
      // Manejar errores de carga
      img.addEventListener('error', () => {
        Utils.logError('Error cargando imagen:', img.src);
        img.style.display = 'none';
      });
    });
  }

  /**
   * Configurar resource hints
   */
  setupResourceHints() {
    // Preconnect a dominios externos
    const externalDomains = [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com'
    ];
    
    externalDomains.forEach(domain => {
      const link = Utils.createElement('link', {
        rel: 'preconnect',
        href: domain,
        crossorigin: 'anonymous'
      });
      
      document.head.appendChild(link);
    });
  }

  /**
   * Obtener métricas actuales
   * @returns {Object} Métricas de rendimiento
   */
  getMetrics() {
    return { ...this.metrics };
  }
}

/**
 * Gestor de funcionalidad de botones
 * @class ButtonManager
 */
class ButtonManager {
  constructor() {
    /** @type {EventManager} Gestor de eventos */
    this.events = new EventManager();
    
    /** @type {Map} Mapa de acciones de botones */
    this.buttonActions = new Map();
    
    this.init();
  }

  /**
   * Inicializar gestor de botones
   */
  init() {
    this.setupButtonActions();
    this.setupHeroButtons();
    this.setupFormButtons();
    this.setupResourceButtons();
    this.setupInteractiveEffects();
    
    Utils.log('info', 'ButtonManager inicializado');
  }

  /**
   * Configurar acciones de botones
   */
  setupButtonActions() {
    // Registrar acciones disponibles
    this.buttonActions.set('comenzar-aprendizaje', () => {
      this.scrollToSection('about');
      this.showWelcomeMessage();
    });
    
    this.buttonActions.set('ver-ejemplos', () => {
      this.scrollToSection('examples');
      this.highlightExamples();
    });
    
    this.buttonActions.set('mostrar-plantillas', () => {
      this.toggleResourceSection('templates');
    });
    
    this.buttonActions.set('mostrar-paletas', () => {
      this.toggleResourceSection('colors');
    });
    
    this.buttonActions.set('mostrar-checklist', () => {
      this.toggleResourceSection('checklist');
    });
    
    this.buttonActions.set('descargar-recursos', () => {
      this.downloadResources();
    });
    
    this.buttonActions.set('ver-ejemplos-recursos', () => {
      this.openExamplesModal();
    });
  }

  /**
   * Configurar botones del hero
   */
  setupHeroButtons() {
    const heroButtons = Utils.$$('.hero .btn');
    
    heroButtons.forEach((button, index) => {
      // Agregar efectos de ripple
      this.addRippleEffect(button);
      
      // Configurar acciones específicas
      this.events.on(button, 'click', (e) => {
        e.preventDefault();
        
        if (index === 0) { // Botón "Comenzar Aprendizaje"
          this.buttonActions.get('comenzar-aprendizaje')();
        } else if (index === 1) { // Botón "Ver Ejemplos"
          this.buttonActions.get('ver-ejemplos')();
        }
        
        // Agregar feedback visual
        this.addButtonFeedback(button);
      });
    });
  }

  /**
   * Configurar botones de formularios
   */
  setupFormButtons() {
    const formButtons = Utils.$$('form .btn');
    
    formButtons.forEach(button => {
      this.addRippleEffect(button);
      
      this.events.on(button, 'click', (e) => {
        const form = button.closest('form');
        if (form) {
          // Validar formulario antes de enviar
          if (this.validateForm(form)) {
            this.showLoadingState(button);
            this.submitForm(form, button);
          } else {
            this.showFormErrors(form);
          }
        }
      });
    });
  }

  /**
   * Configurar botones de recursos
   */
  setupResourceButtons() {
    // Configurar botones con onclick existentes
    const resourceButtons = [
      { selector: '[onclick="showTemplates()"]', action: 'mostrar-plantillas' },
      { selector: '[onclick="showColorPalettes()"]', action: 'mostrar-paletas' },
      { selector: '[onclick="showChecklist()"]', action: 'mostrar-checklist' },
      { selector: '[onclick="downloadResources()"]', action: 'descargar-recursos' },
      { selector: '[onclick="viewExamples()"]', action: 'ver-ejemplos-recursos' }
    ];
    
    resourceButtons.forEach(({ selector, action }) => {
      const button = Utils.$(selector);
      if (button) {
        // Remover onclick y agregar event listener moderno
        button.removeAttribute('onclick');
        this.addRippleEffect(button);
        
        this.events.on(button, 'click', (e) => {
          e.preventDefault();
          this.buttonActions.get(action)();
          this.addButtonFeedback(button);
        });
      }
    });
  }

  /**
   * Configurar efectos interactivos
   */
  setupInteractiveEffects() {
    const allButtons = Utils.$$('.btn');
    
    allButtons.forEach(button => {
      // Mejorar accesibilidad
      this.enhanceButtonAccessibility(button);
      
      // Efectos de hover mejorados
      this.events.on(button, 'mouseenter', () => {
        button.style.transform = 'translateY(-2px) scale(1.02)';
      });
      
      this.events.on(button, 'mouseleave', () => {
        button.style.transform = 'translateY(0) scale(1)';
      });
      
      // Efectos de focus para accesibilidad
      this.events.on(button, 'focus', () => {
        button.style.outline = '3px solid rgba(74, 144, 226, 0.5)';
        button.style.outlineOffset = '2px';
        button.style.boxShadow = '0 0 0 4px rgba(74, 144, 226, 0.2)';
        
        // Anunciar para lectores de pantalla
        this.announceButtonFocus(button);
      });
      
      this.events.on(button, 'blur', () => {
        button.style.outline = 'none';
        button.style.boxShadow = '';
      });
      
      // Navegación por teclado
      this.events.on(button, 'keydown', (e) => {
        this.handleButtonKeydown(e, button);
      });
    });
  }

  /**
   * Mejorar accesibilidad de botón
   * @param {Element} button - Elemento botón
   */
  enhanceButtonAccessibility(button) {
    // Asegurar que el botón sea focuseable
    if (!button.hasAttribute('tabindex')) {
      button.setAttribute('tabindex', '0');
    }
    
    // Agregar role si no existe
    if (!button.hasAttribute('role') && button.tagName !== 'BUTTON') {
      button.setAttribute('role', 'button');
    }
    
    // Agregar aria-label descriptivo basado en el contenido
    if (!button.hasAttribute('aria-label')) {
      const buttonText = button.textContent.trim();
      const ariaLabel = this.generateAriaLabel(buttonText, button);
      button.setAttribute('aria-label', ariaLabel);
    }
    
    // Agregar aria-describedby si hay descripción disponible
    const description = this.getButtonDescription(button);
    if (description) {
      const descId = `btn-desc-${Math.random().toString(36).substr(2, 9)}`;
      const descElement = Utils.createElement('span', {
        id: descId,
        className: 'sr-only'
      }, description);
      
      document.body.appendChild(descElement);
      button.setAttribute('aria-describedby', descId);
    }
    
    // Marcar estado de carga si aplica
    if (button.classList.contains('loading')) {
      button.setAttribute('aria-busy', 'true');
      button.setAttribute('aria-disabled', 'true');
    }
  }

  /**
   * Generar aria-label descriptivo
   * @param {string} buttonText - Texto del botón
   * @param {Element} button - Elemento botón
   * @returns {string} Aria label
   */
  generateAriaLabel(buttonText, button) {
    const context = this.getButtonContext(button);
    
    const labels = {
      'Comenzar Aprendizaje': 'Comenzar el viaje de aprendizaje web, navegar a la sección sobre nosotros',
      'Ver Ejemplos': 'Ver ejemplos de proyectos web, navegar a la sección de ejemplos',
      'Enviar Formulario': 'Enviar formulario de contacto',
      'Enviar Comentario': 'Enviar comentario o mensaje',
      'Ver Plantillas': 'Ver plantillas de diseño web disponibles',
      'Ver Paletas': 'Ver paletas de colores para diseño web',
      'Ver Checklist': 'Ver lista de verificación de desarrollo web',
      'Descargar Recursos': 'Descargar recursos educativos y materiales de apoyo',
      'Ver Ejemplos': 'Ver ejemplos de proyectos web en modal',
      'Cerrar': 'Cerrar modal o ventana actual'
    };
    
    return labels[buttonText] || `${buttonText}${context ? `, ${context}` : ''}`;
  }

  /**
   * Obtener contexto del botón
   * @param {Element} button - Elemento botón
   * @returns {string} Contexto
   */
  getButtonContext(button) {
    const section = button.closest('section');
    const form = button.closest('form');
    const modal = button.closest('.modal');
    
    if (modal) return 'en modal';
    if (form) return 'en formulario';
    if (section) {
      const sectionId = section.id;
      const sectionNames = {
        'hero': 'en sección principal',
        'about': 'en sección sobre nosotros',
        'examples': 'en sección de ejemplos',
        'contact': 'en sección de contacto',
        'resources': 'en sección de recursos'
      };
      return sectionNames[sectionId] || 'en sección';
    }
    
    return '';
  }

  /**
   * Obtener descripción del botón
   * @param {Element} button - Elemento botón
   * @returns {string|null} Descripción
   */
  getButtonDescription(button) {
    const descriptions = {
      'Comenzar Aprendizaje': 'Te llevará a la sección de información sobre nuestros cursos',
      'Ver Ejemplos': 'Muestra proyectos web de ejemplo para inspirarte',
      'Descargar Recursos': 'Descarga materiales educativos en formato PDF',
      'Ver Plantillas': 'Explora plantillas de diseño web prediseñadas'
    };
    
    const buttonText = button.textContent.trim();
    return descriptions[buttonText] || null;
  }

  /**
   * Anunciar focus de botón para lectores de pantalla
   * @param {Element} button - Elemento botón
   */
  announceButtonFocus(button) {
    if (!AppConfig.accessibility.announceChanges) return;
    
    const announcement = button.getAttribute('aria-label') || button.textContent;
    this.announceToScreenReader(`Botón enfocado: ${announcement}`);
  }

  /**
   * Manejar navegación por teclado en botones
   * @param {KeyboardEvent} e - Evento de teclado
   * @param {Element} button - Elemento botón
   */
  handleButtonKeydown(e, button) {
    switch (e.key) {
      case 'Enter':
      case ' ': // Espacio
        e.preventDefault();
        button.click();
        this.announceToScreenReader('Botón activado');
        break;
        
      case 'Escape':
        if (button.closest('.modal')) {
          e.preventDefault();
          const modal = button.closest('.modal');
          const closeBtn = modal.querySelector('.close-modal');
          if (closeBtn) closeBtn.click();
        }
        break;
        
      case 'Tab':
        // Permitir navegación normal por Tab
        break;
        
      case 'ArrowDown':
      case 'ArrowUp':
        // Navegación entre botones en el mismo contenedor
        e.preventDefault();
        this.navigateToNextButton(button, e.key === 'ArrowDown');
        break;
    }
  }

  /**
   * Navegar al siguiente botón
   * @param {Element} currentButton - Botón actual
   * @param {boolean} forward - Si navegar hacia adelante
   */
  navigateToNextButton(currentButton, forward = true) {
    const container = currentButton.closest('section, form, .modal-content') || document;
    const buttons = Array.from(container.querySelectorAll('.btn:not([disabled]):not([aria-hidden="true"])'));
    
    const currentIndex = buttons.indexOf(currentButton);
    if (currentIndex === -1) return;
    
    let nextIndex;
    if (forward) {
      nextIndex = (currentIndex + 1) % buttons.length;
    } else {
      nextIndex = currentIndex === 0 ? buttons.length - 1 : currentIndex - 1;
    }
    
    const nextButton = buttons[nextIndex];
    if (nextButton) {
      nextButton.focus();
      this.announceToScreenReader(`Navegando a: ${nextButton.getAttribute('aria-label') || nextButton.textContent}`);
    }
  }

  /**
   * Anunciar mensaje a lectores de pantalla
   * @param {string} message - Mensaje a anunciar
   */
  announceToScreenReader(message) {
    const announcement = Utils.createElement('div', {
      className: 'sr-only',
      'aria-live': 'polite',
      'aria-atomic': 'true'
    }, message);
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
      announcement.remove();
    }, 1000);
  }

  /**
   * Agregar efecto ripple a botón
   * @param {Element} button - Elemento botón
   */
  addRippleEffect(button) {
    this.events.on(button, 'click', (e) => {
      const ripple = Utils.createElement('span', {
        className: 'ripple-effect'
      });
      
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 1;
      `;
      
      button.style.position = 'relative';
      button.style.overflow = 'hidden';
      button.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  }

  /**
   * Agregar feedback visual al botón
   * @param {Element} button - Elemento botón
   */
  addButtonFeedback(button) {
    button.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 150);
  }

  /**
   * Scroll a sección específica
   * @param {string} sectionId - ID de la sección
   */
  scrollToSection(sectionId) {
    const section = Utils.$(`#${sectionId}`);
    if (section) {
      const headerHeight = 80;
      const elementTop = section.offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementTop,
        behavior: 'smooth'
      });
    }
  }

  /**
   * Mostrar mensaje de bienvenida
   */
  showWelcomeMessage() {
    const message = Utils.createElement('div', {
      className: 'welcome-toast',
      style: `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideInRight 0.5s ease-out;
      `
    }, '¡Bienvenido! Comencemos tu viaje de aprendizaje 🚀');
    
    document.body.appendChild(message);
    
    setTimeout(() => {
      message.style.animation = 'slideOutRight 0.5s ease-in';
      setTimeout(() => message.remove(), 500);
    }, 3000);
  }

  /**
   * Resaltar ejemplos
   */
  highlightExamples() {
    const examples = Utils.$$('.example-card, .resource-card');
    
    examples.forEach((example, index) => {
      setTimeout(() => {
        example.style.animation = 'pulse 0.6s ease-in-out';
        example.style.transform = 'scale(1.02)';
        
        setTimeout(() => {
          example.style.transform = 'scale(1)';
        }, 600);
      }, index * 100);
    });
  }

  /**
   * Toggle sección de recursos
   * @param {string} resourceType - Tipo de recurso
   */
  toggleResourceSection(resourceType) {
    const sections = {
      'templates': '.templates-section',
      'colors': '.colors-section', 
      'checklist': '.checklist-section'
    };
    
    const sectionSelector = sections[resourceType];
    if (sectionSelector) {
      const section = Utils.$(sectionSelector);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        section.style.animation = 'highlightSection 1s ease-in-out';
      }
    }
  }

  /**
   * Descargar recursos
   */
  downloadResources() {
    const notification = Utils.createElement('div', {
      className: 'download-notification',
      style: `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: bounceIn 0.6s ease-out;
      `
    }, '📥 Iniciando descarga de recursos...');
    
    document.body.appendChild(notification);
    
    // Lista de archivos PDF para descargar
    const pdfFiles = [
      { name: 'Actividad 1.1.pdf', url: './Actividad 1.1.pdf' },
      { name: 'Actividad 1.2.pdf', url: './Actividad 1.2.pdf' }
    ];
    
    // Función para descargar un archivo
    const downloadFile = (fileObj) => {
      // Verificar si el archivo existe primero
      fetch(fileObj.url, { method: 'HEAD' })
        .then(response => {
          if (response.ok) {
            // El archivo existe, proceder con la descarga
            const link = document.createElement('a');
            link.href = fileObj.url;
            link.download = fileObj.name;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          } else {
            console.error(`Archivo no encontrado: ${fileObj.name}`);
            notification.innerHTML = `❌ Error: No se pudo encontrar ${fileObj.name}`;
          }
        })
        .catch(error => {
          console.error(`Error al acceder al archivo ${fileObj.name}:`, error);
          notification.innerHTML = `❌ Error al descargar ${fileObj.name}`;
        });
    };
    
    // Descargar cada archivo con un pequeño delay
    pdfFiles.forEach((fileObj, index) => {
      setTimeout(() => {
        // Actualizar notificación antes de descargar
        notification.innerHTML = `📥 Descargando ${fileObj.name}...`;
        
        downloadFile(fileObj);
        
        // Actualizar notificación final
        if (index === pdfFiles.length - 1) {
          setTimeout(() => {
            notification.innerHTML = '✅ ¡Todos los recursos descargados!';
            
            setTimeout(() => {
              notification.style.animation = 'fadeOut 0.5s ease-in';
              setTimeout(() => notification.remove(), 500);
            }, 2000);
          }, 1000);
        }
      }, index * 1500); // Delay de 1.5 segundos entre descargas
    });
  }

  /**
   * Abrir modal de ejemplos
   */
  openExamplesModal() {
    const modal = Utils.createElement('div', {
      className: 'examples-modal',
      style: `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
      `
    });
    
    const modalContent = Utils.createElement('div', {
      className: 'modal-content',
      style: `
        background: white;
        padding: 30px;
        border-radius: 15px;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        animation: scaleIn 0.3s ease-out;
      `
    }, `
      <h3>🎨 Ejemplos de Proyectos</h3>
      <p>Aquí encontrarás ejemplos inspiradores de proyectos web:</p>
      <ul>
        <li>🌟 Portfolio personal moderno</li>
        <li>🏢 Sitio web corporativo</li>
        <li>🛒 E-commerce responsive</li>
        <li>📱 Aplicación web progresiva</li>
        <li>🎯 Landing page de conversión</li>
      </ul>
      <button class="btn btn-primary close-modal" style="margin-top: 20px;">Cerrar</button>
    `);
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Cerrar modal
    const closeBtn = modal.querySelector('.close-modal');
    const closeModal = () => {
      modal.style.animation = 'fadeOut 0.3s ease-in';
      setTimeout(() => modal.remove(), 300);
    };
    
    this.events.on(closeBtn, 'click', closeModal);
    this.events.on(modal, 'click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  /**
   * Validar formulario
   * @param {Element} form - Elemento formulario
   * @returns {boolean} Si es válido
   */
  validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.classList.add('error');
        isValid = false;
      } else {
        input.classList.remove('error');
      }
    });
    
    return isValid;
  }

  /**
   * Mostrar estado de carga en botón
   * @param {Element} button - Elemento botón
   */
  showLoadingState(button) {
    const originalText = button.textContent;
    button.textContent = 'Enviando...';
    button.disabled = true;
    button.classList.add('loading');
    
    // Restaurar después de 2 segundos
    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      button.classList.remove('loading');
    }, 2000);
  }

  /**
   * Enviar formulario
   * @param {Element} form - Elemento formulario
   * @param {Element} button - Botón de envío
   */
  submitForm(form, button) {
    // Simular envío de formulario
    setTimeout(() => {
      const successMessage = Utils.createElement('div', {
        className: 'form-success',
        style: `
          position: fixed;
          top: 20px;
          right: 20px;
          background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
          color: white;
          padding: 15px 20px;
          border-radius: 10px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          z-index: 9999;
          animation: slideInRight 0.5s ease-out;
        `
      }, '✅ ¡Formulario enviado correctamente!');
      
      document.body.appendChild(successMessage);
      form.reset();
      
      setTimeout(() => {
        successMessage.style.animation = 'slideOutRight 0.5s ease-in';
        setTimeout(() => successMessage.remove(), 500);
      }, 3000);
    }, 2000);
  }

  /**
   * Mostrar errores de formulario
   * @param {Element} form - Elemento formulario
   */
  showFormErrors(form) {
    const errorMessage = Utils.createElement('div', {
      className: 'form-error',
      style: `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: shake 0.5s ease-in-out;
      `
    }, '❌ Por favor, completa todos los campos requeridos');
    
    document.body.appendChild(errorMessage);
    
    setTimeout(() => {
      errorMessage.style.animation = 'fadeOut 0.5s ease-in';
      setTimeout(() => errorMessage.remove(), 500);
    }, 3000);
  }
}

/**
 * Aplicación principal
 * @class App
 */
class App {
  constructor() {
    /** @type {NavigationManager} Gestor de navegación */
    this.navigation = null;
    
    /** @type {FormManager} Gestor de formularios */
    this.forms = null;
    
    /** @type {TabManager} Gestor de pestañas */
    this.tabs = null;
    
    /** @type {AnimationManager} Gestor de animaciones */
    this.animations = null;
    
    /** @type {PerformanceManager} Gestor de rendimiento */
    this.performance = null;
    
    /** @type {ButtonManager} Gestor de botones */
    this.buttons = null;
    
    /** @type {boolean} Si la app está inicializada */
    this.initialized = false;
  }

  /**
   * Inicializar aplicación
   */
  async init() {
    try {
      Utils.log('info', 'Inicializando aplicación...');
      
      // Verificar compatibilidad del navegador
      if (!this.checkBrowserCompatibility()) {
        this.showBrowserWarning();
        return;
      }
      
      // Inicializar gestores
      this.performance = new PerformanceManager();
      this.navigation = new NavigationManager();
      this.forms = new FormManager();
      this.buttons = new ButtonManager();
      this.tabs = new TabManager();
      this.scrollToTop = new ScrollToTopManager();
      this.animations = new AnimationManager();
      
      // Inicializar cada gestor
      this.performance.init();
      this.navigation.init();
      this.forms.init();
      this.tabs.init();
      this.scrollToTop.init();
      this.animations.init();
      
      // Configurar eventos globales
      this.setupGlobalEvents();
      
      // Configurar PWA si está disponible
      this.setupPWA();
      
      this.initialized = true;
      
      Utils.log('info', 'Aplicación inicializada correctamente');
      
      // Emitir evento de inicialización
      document.dispatchEvent(new CustomEvent('app:initialized', {
        detail: { app: this }
      }));
      
    } catch (error) {
      Utils.logError('Error inicializando aplicación:', error);
      this.showErrorMessage('Error al cargar la aplicación. Por favor, recargue la página.');
    }
  }

  /**
   * Verificar compatibilidad del navegador
   * @returns {boolean} Si el navegador es compatible
   */
  checkBrowserCompatibility() {
    const requiredFeatures = [
      'querySelector',
      'addEventListener',
      'classList',
      'Promise',
      'fetch'
    ];
    
    return requiredFeatures.every(feature => {
      return feature in window || feature in document || feature in Element.prototype;
    });
  }

  /**
   * Mostrar advertencia de navegador
   */
  showBrowserWarning() {
    const warning = Utils.createElement('div', {
      className: 'alert alert--warning',
      style: 'position: fixed; top: 0; left: 0; right: 0; z-index: 9999;'
    }, 'Su navegador no es compatible con todas las características de esta aplicación. Por favor, actualice a una versión más reciente.');
    
    document.body.insertBefore(warning, document.body.firstChild);
  }

  /**
   * Configurar eventos globales
   */
  setupGlobalEvents() {
    // Manejar errores globales
    window.addEventListener('error', (e) => {
      Utils.logError('Error global:', e.error);
    });
    
    // Manejar promesas rechazadas
    window.addEventListener('unhandledrejection', (e) => {
      Utils.logError('Promise rechazada:', e.reason);
      e.preventDefault();
    });
    
    // Manejar cambios de visibilidad
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        Utils.log('info', 'Página oculta');
      } else {
        Utils.log('info', 'Página visible');
      }
    });
    
    // Manejar cambios de conexión
    if ('navigator' in window && 'onLine' in navigator) {
      window.addEventListener('online', () => {
        Utils.log('info', 'Conexión restaurada');
        this.showConnectionStatus(true);
      });
      
      window.addEventListener('offline', () => {
        Utils.log('warn', 'Conexión perdida');
        this.showConnectionStatus(false);
      });
    }
  }

  /**
   * Mostrar estado de conexión
   * @param {boolean} online - Si está online
   */
  showConnectionStatus(online) {
    const existingAlert = Utils.$('.connection-alert');
    if (existingAlert) {
      existingAlert.remove();
    }
    
    if (!online) {
      const alert = Utils.createElement('div', {
        className: 'alert alert--warning connection-alert',
        style: 'position: fixed; bottom: 20px; right: 20px; z-index: 9999;'
      }, 'Sin conexión a internet. Algunas funciones pueden no estar disponibles.');
      
      document.body.appendChild(alert);
    }
  }

  /**
   * Configurar PWA
   */
  setupPWA() {
    // Registrar Service Worker si está disponible
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          Utils.log('info', 'Service Worker registrado:', registration);
        })
        .catch(error => {
          Utils.log('warn', 'Error registrando Service Worker:', error);
        });
    }
    
    // Manejar evento de instalación
    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      
      // Mostrar botón de instalación personalizado
      this.showInstallButton(deferredPrompt);
    });
  }

  /**
   * Mostrar botón de instalación
   * @param {Event} deferredPrompt - Prompt diferido
   */
  showInstallButton(deferredPrompt) {
    const installButton = Utils.createElement('button', {
      className: 'btn btn--primary install-button',
      style: 'position: fixed; bottom: 20px; left: 20px; z-index: 9999;'
    }, 'Instalar App');
    
    installButton.addEventListener('click', async () => {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        Utils.log('info', 'Usuario aceptó instalación');
      } else {
        Utils.log('info', 'Usuario rechazó instalación');
      }
      
      installButton.remove();
      deferredPrompt = null;
    });
    
    document.body.appendChild(installButton);
  }

  /**
   * Mostrar mensaje de error
   * @param {string} message - Mensaje de error
   */
  showErrorMessage(message) {
    const alert = Utils.createElement('div', {
      className: 'alert alert--error',
      style: 'position: fixed; top: 20px; right: 20px; z-index: 9999;'
    }, message);
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
      alert.remove();
    }, 8000);
  }

  /**
   * Destruir aplicación
   */
  destroy() {
    if (this.animations) {
      this.animations.destroy();
    }
    
    this.initialized = false;
    Utils.log('info', 'Aplicación destruida');
  }

  /**
   * Obtener información de la aplicación
   * @returns {Object} Información de la app
   */
  getInfo() {
    return {
      version: AppConfig.version,
      initialized: this.initialized,
      performance: this.performance?.getMetrics(),
      timestamp: new Date().toISOString()
    };
  }
}

/**
 * Inicialización de la aplicación
 */
(function initializeApp() {
  // Crear instancia global de la aplicación
  window.App = new App();
  
  // Inicializar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      window.App.init();
    });
  } else {
    // DOM ya está listo
    window.App.init();
  }
  
  // Exponer utilidades globalmente para debugging
  if (AppConfig.debug) {
    window.Utils = Utils;
    window.AppConfig = AppConfig;
  }
})();

/**
 * Exportar para módulos ES6 si es necesario
 */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { App, Utils, AppConfig };
}

/**
 * ========================================
 * FIN DEL ARCHIVO SCRIPT.JS
 * ========================================
 * 
 * Total de líneas: ~1500+
 * Tamaño estimado: ~80KB
 * Compatibilidad: ES6+ (Babel recomendado para IE11)
 * Última actualización: 2024
 * 
 * CARACTERÍSTICAS IMPLEMENTADAS:
 * ✓ Arquitectura modular con clases ES6+
 * ✓ Documentación JSDoc completa
 * ✓ Manejo de errores robusto
 * ✓ Optimización de rendimiento
 * ✓ Accesibilidad mejorada
 * ✓ Navegación suave y gestión de estado
 * ✓ Validación de formularios avanzada
 * ✓ Animaciones y efectos visuales
 * ✓ Lazy loading y optimizaciones
 * ✓ PWA ready
 * ✓ Cross-browser compatibility
 * ✓ Responsive design support
 * ✓ Debug mode y logging
 * ✓ Event delegation y gestión de memoria
 * ✓ Performance monitoring
 */