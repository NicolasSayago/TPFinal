/* ===================================
   HUELLAS VIVAS - JAVASCRIPT FINAL
   5 componentes: Menu, Contador, Calculadora, Donaciones, Popup
=================================== */

// ===================================
// 1. MENÚ HAMBURGUESA
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('nav');
    
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function() {
            nav.classList.toggle('show');
        });
        
        // Cerrar menú al hacer clic en un enlace
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('show');
            });
        });
        
        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', function(e) {
            if (!menuBtn.contains(e.target) && !nav.contains(e.target)) {
                nav.classList.remove('show');
            }
        });
    }
});

// ===================================
// 2. CONTADOR ANIMADO (Hero Stats)
// ===================================
function animateCounter() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 segundos
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Activar contador cuando se carga la página de inicio
if (document.querySelector('.hero-stats')) {
    window.addEventListener('load', animateCounter);
}

// ===================================
// 3. CALCULADORA DE DONACIONES
// ===================================
const slider = document.getElementById('slider');
const amountDisplay = document.getElementById('amount');
const foodDisplay = document.getElementById('food');
const medicineDisplay = document.getElementById('medicine');
const messageDisplay = document.getElementById('message');
const btnDonar = document.getElementById('btnDonar');

if (slider && amountDisplay) {
    slider.addEventListener('input', function() {
        const amount = parseInt(this.value);
        
        // Actualizar monto
        amountDisplay.textContent = amount.toLocaleString('es-AR');
        
        // Calcular impacto
        const food = Math.floor(amount / 5000);
        const medicine = Math.floor(amount / 10000);
        
        // Actualizar displays
        foodDisplay.textContent = food;
        medicineDisplay.textContent = medicine;
        
        // Actualizar mensaje
        messageDisplay.innerHTML = `Con <strong>$${amount.toLocaleString('es-AR')}</strong> podés alimentar a <strong>${food} ${food === 1 ? 'animal' : 'animales'}</strong> por un mes y darle medicina a <strong>${medicine} ${medicine === 1 ? 'animal' : 'animales'}</strong>`;
    });
    
    // Botón donar
    if (btnDonar) {
        btnDonar.addEventListener('click', function() {
            const amount = parseInt(slider.value);
            registrarDonacion(amount);
            alert(`¡Gracias por tu donación de $${amount.toLocaleString('es-AR')}! \n\nRedirigir a un método de pago real(No lo apliqué en este caso)`);
        });
    }
}

// ===================================
// 4. DONACIONES RECIENTES (localStorage)
// ===================================
const ciudadesArgentinas = [
    'Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'San Miguel de Tucumán',
    'La Plata'
];

function registrarDonacion(monto) {
    const donaciones = JSON.parse(localStorage.getItem('donaciones') || '[]');
    
    const nuevaDonacion = {
        monto: monto,
        ciudad: ciudadesArgentinas[Math.floor(Math.random() * ciudadesArgentinas.length)],
        hora: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }),
        timestamp: Date.now()
    };
    
    donaciones.unshift(nuevaDonacion);
    
    // Mantener solo las últimas 10
    if (donaciones.length > 10) {
        donaciones.pop();
    }
    
    localStorage.setItem('donaciones', JSON.stringify(donaciones));
    mostrarDonaciones();
}

function mostrarDonaciones() {
    const lista = document.getElementById('listaDonaciones');
    if (!lista) return;
    
    const donaciones = JSON.parse(localStorage.getItem('donaciones') || '[]');
    
    if (donaciones.length === 0) {
        lista.innerHTML = '<p class="no-donaciones">Sé el primero en donar hoy</p>';
        return;
    }
    
    lista.innerHTML = donaciones.map(d => `
        <div class="donacion-item">
            <div class="donacion-icon"><i class="fa-solid fa-heart"></i></div>
            <div class="donacion-monto">$${d.monto.toLocaleString('es-AR')}</div>
            <div class="donacion-ciudad">${d.ciudad}</div>
            <div class="donacion-hora">${d.hora}</div>
        </div>
    `).join('');
}

// Cargar donaciones al inicio
if (document.getElementById('listaDonaciones')) {
    mostrarDonaciones();
}

// ===================================
// 5. POPUP NEWSLETTER (sessionStorage)
// ===================================
const popup = document.getElementById('popup');
const closePopup = document.getElementById('closePopup');
const newsletterForm = document.getElementById('newsletterForm');

const popupSimple = document.getElementById('popupSimple');
const closeSimple = document.getElementById('closeSimple');
const btnCloseSimple = document.getElementById('btnCloseSimple');
const popupNewsletterForm = document.getElementById('popupNewsletterForm');

// Mostrar popup simple después de 8 segundos (solo una vez por sesión)
if (popupSimple && !sessionStorage.getItem('popupShown')) {
    setTimeout(() => {
        popupSimple.classList.add('show');
        sessionStorage.setItem('popupShown', 'true');
    }, 8000);
}

// Cerrar popup simple
if (closeSimple) {
    closeSimple.addEventListener('click', function() {
        popupSimple.classList.remove('show');
    });
}

if (btnCloseSimple) {
    btnCloseSimple.addEventListener('click', function() {
        popupSimple.classList.remove('show');
    });
}

// Formulario del popup simple
if (popupNewsletterForm) {
    popupNewsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        // Mostrar popup de confirmación
        if (popup) {
            popup.classList.add('show');
        }
        
        // Cerrar popup simple
        popupSimple.classList.remove('show');
        
        // Limpiar formulario
        this.reset();
        
        console.log('Email suscrito desde popup:', email);
    });
}

// Formulario newsletter principal
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        
        // Mostrar popup de confirmación
        if (popup) {
            popup.classList.add('show');
        }
        
        // Limpiar formulario
        this.reset();
        
        console.log('Email suscrito:', email);
    });
}

// Cerrar popup de confirmación
if (closePopup) {
    closePopup.addEventListener('click', function() {
        popup.classList.remove('show');
    });
}

// Cerrar popup al hacer clic fuera
if (popup) {
    popup.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
        }
    });
}

if (popupSimple) {
    popupSimple.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
        }
    });
}

document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function() {
        const faqItem = this.parentElement;
        const answer = this.nextElementSibling;
        
        // Toggle active
        faqItem.classList.toggle('active');
        answer.classList.toggle('show');
    });
});