lucide.createIcons();

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

const cursorGlow = document.getElementById('cursor-glow');
if (cursorGlow) {
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursorGlow, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.5,
            ease: "power2.out"
        });
    });
}

const navbar = document.getElementById('navbar');
if(navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-white/80', 'backdrop-blur-md', 'shadow-sm');
            navbar.querySelector('.glass-card').classList.remove('glass-card');
        } else {
            navbar.classList.remove('bg-white/80', 'backdrop-blur-md', 'shadow-sm');
            navbar.querySelector('div.max-w-7xl').classList.add('glass-card');
        }
    });
}

gsap.utils.toArray('.fade-up').forEach((el) => {
    let delay = 0;
    if(el.classList.contains('delay-100')) delay = 0.1;
    if(el.classList.contains('delay-200')) delay = 0.2;
    if(el.classList.contains('delay-300')) delay = 0.3;
    
    gsap.fromTo(el, 
        { y: 30, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: delay,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
            }
        }
    );
});

gsap.utils.toArray('.feature-card, .gallery-item').forEach((el) => {
    gsap.fromTo(el,
        { y: 50, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
            }
        }
    );
});

gsap.to('.hero-parallax', {
    yPercent: 20,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero-parallax",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});
gsap.to('.parallax-bg', {
    yPercent: 30,
    ease: "none",
    scrollTrigger: {
        trigger: "#impact",
        start: "top bottom",
        end: "bottom top",
        scrub: true
    }
});


const counters = document.querySelectorAll('.counter');
if(counters.length > 0) {
    ScrollTrigger.create({
        trigger: '#counter-trigger',
        start: 'top 80%',
        onEnter: () => {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2; 
                let obj = { val: 0 };
                gsap.to(obj, {
                    val: target,
                    duration: duration,
                    ease: "power2.out",
                    onUpdate: function() {
                        counter.innerText = Math.floor(obj.val).toLocaleString();
                    }
                });
            });
        },
        once: true
    });
}

const canvas = document.getElementById('particles-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray =[];
    const numberOfParticles = 50;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.color = `rgba(105, 168, 131, ${Math.random() * 0.3})`;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        particlesArray =[];
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animate);
    }

    init();
    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });
}
