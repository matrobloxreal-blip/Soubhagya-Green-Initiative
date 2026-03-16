lucide.createIcons();

const treeAnimation = lottie.loadAnimation({
    container: document.getElementById('tree-animation'),
    renderer: 'svg',
    loop: false,
    autoplay: true,
    path: 'https://assets5.lottiefiles.com/packages/lf20_tcoq6985.json' 
});

treeAnimation.addEventListener('DOMLoaded', () => {
    treeAnimation.setSpeed(0.8);
});

setTimeout(() => {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors:['#478c64', '#99c7ac', '#2b593f']
    });
}, 1000);

gsap.to('#ty-title', { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: "power2.out" });
gsap.to('#ty-desc', { opacity: 1, y: 0, duration: 0.8, delay: 0.7, ease: "power2.out" });
gsap.to('#ty-btn', { opacity: 1, y: 0, duration: 0.8, delay: 0.9, ease: "power2.out" });
