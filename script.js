// ==================== NAVEGACIÓN ==================== //

/**
 * Actualiza el estado activo del navbar al hacer scroll
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        const top = section.offsetTop - 100;
        const bottom = top + section.offsetHeight;
        const scroll = window.scrollY;

        if (scroll >= top && scroll <= bottom) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(
                `.nav-link[href="#${section.id}"]`
            );
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

/**
 * Desplaza suavemente hacia la sección de productos
 */
function scrollToProductos() {
    const productosSection = document.getElementById('productos');
    if (productosSection) {
        productosSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================== ANIMACIONES AL SCROLL (AOS) ==================== //

/**
 * Sistema simple de animaciones al scroll
 * Detecta elementos con data-aos y los anima cuando entran en viewport
 */
class SimpleAOS {
    constructor() {
        this.elements = document.querySelectorAll('[data-aos]');
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        this.init();
    }

    init() {
        // Usar Intersection Observer API para mejor rendimiento
        if ('IntersectionObserver' in window) {
            this.observer = new IntersectionObserver(
                (entries) => this.handleIntersection(entries),
                this.observerOptions
            );

            this.elements.forEach(element => {
                this.observer.observe(element);
            });
        } else {
            // Fallback para navegadores antiguos
            this.elements.forEach((element, index) => {
                setTimeout(() => {
                    element.classList.add('aos-animate');
                }, index * 100);
            });
        }
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.aosDelay || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);

                // Dejar de observar después de animar
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// ==================== EFECTOS INTERACTIVOS ==================== //

/**
 * Agregar efectos al pasar el ratón sobre las tarjetas de productos
 */
function initializeProductCards() {
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.background = 'linear-gradient(135deg, #f8f9fa, #ffffff)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.background = '';
        });
    });
}

/**
 * Funcionalidad del botón agregar al carrito
 */
function initializeCartButtons() {
    const cartButtons = document.querySelectorAll('.btn-add-cart');

    cartButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            // Cambiar icono temporalmente
            const originalText = this.textContent;
            this.textContent = '✓';
            this.style.backgroundColor = '#229954';

            // Crear efecto de confirmación
            this.style.transform = 'scale(1.2)';

            // Restaurar después de 500ms
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
                this.style.transform = '';
            }, 500);

            // Mostrar notificación (opcional)
            const productName = this.closest('.product-card')
                .querySelector('.product-name').textContent;
            console.log(`✓ ${productName} agregado al carrito`);
        });
    });
}

/**
 * Efecto de scroll parallax en el hero
 */
function initializeParallax() {
    const hero = document.querySelector('.hero');

    if (hero) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY;
            hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
        });
    }
}

// ==================== VALIDACIÓN DE CONTACTO ==================== //

/**
 * Validar email básicamente
 */
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ==================== INICIALIZACIÓN ==================== //

/**
 * Ejecutar todas las funciones cuando el DOM esté listo
 */
document.addEventListener('DOMContentLoaded', function () {
    // Inicializar animaciones AOS
    new SimpleAOS();

    // Inicializar componentes interactivos
    initializeProductCards();
    initializeCartButtons();
    initializeParallax();

    // Actualizar navbar activo al cargar y hacer scroll
    updateActiveNavLink();
    window.addEventListener('scroll', updateActiveNavLink);

    console.log('✓ SportStyle sitio web cargado correctamente');
});

/**
 * Agregar efecto de carga suave
 */
window.addEventListener('load', function () {
    document.body.style.opacity = '1';
});

// Estilos iniciales para transición de carga
document.addEventListener('DOMContentLoaded', function () {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});