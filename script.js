// Funcionalidades para ambas páginas

// Navegación suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Formulario de contacto
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Aquí normalmente enviarías los datos a un servidor
        alert('¡Gracias por tu mensaje! Te contactaré pronto.');
        this.reset();
    });
}

// Botón de descarga de carta
const downloadBtn = document.getElementById('downloadBtn');
if(downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        alert('En una implementación real, esto descargaría un archivo PDF de la carta de presentación.');
    });
}

// Efecto de scroll en el header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if(window.scrollY > 100) {
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        header.style.padding = '15px 0';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        header.style.padding = '20px 0';
    }
});

// Detectar la página actual y resaltar enlace activo
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        
        if(currentPage === 'index.html' || currentPage === '') {
            if(linkHref === 'index.html' || linkHref === '#inicio') {
                link.style.color = '#f1c40f';
            }
        } else if(currentPage === 'Proyecto1.html' && linkHref === 'Proyecto1.html') {
            link.style.color = '#f1c40f';
        }
    });
});