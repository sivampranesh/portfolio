document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-scroll').forEach(element => {
        observer.observe(element);
    });

    // Typewriter effect
    const textToType = "Biomedical Fresher";
    const titleElement = document.getElementById('typewriter');
    let index = 0;

    // Add cursor
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    titleElement.parentElement.appendChild(cursor);

    function typeWriter() {
        if (index < textToType.length) {
            titleElement.innerHTML += textToType.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    }

    // Start typing after a short delay
    setTimeout(typeWriter, 500);

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Blood drop click effect
    document.addEventListener('click', (e) => {
        const drop = document.createElement('div');
        drop.className = 'blood-drop';
        drop.innerHTML = '🩸';
        drop.style.left = e.clientX + 'px';
        drop.style.top = e.clientY + 'px';
        document.body.appendChild(drop);

        // Remove the drop after the animation completes
        setTimeout(() => {
            if (drop.parentElement) {
                drop.remove();
            }
        }, 800);
    });
});
