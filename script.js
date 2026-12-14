// Highlight the selected navigation item. No canvas or network animation.
const links = [...document.querySelectorAll('nav a')];
function updateNav() {
    const hash = location.hash;
    links.forEach(link => {
        const active = link.hash === hash;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}
window.addEventListener('hashchange', updateNav);
updateNav();


// About Me character animation
const character = document.getElementById('aboutCharacter');
const frameDurations = [1800, 600, 900, 3000, 1500, 4000];

if (character && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const frames = frameDurations.map((duration, index) => {
        const image = new Image();
        image.src = `images/character-frames/frame-${index + 1}.png`;
        return { image, duration };
    });

    Promise.all(frames.map(({ image }) => image.decode()))
        .then(() => {
            let currentFrame = 0;

            function animateCharacter() {
                const frame = frames[currentFrame];
                character.src = frame.image.src;
                currentFrame = (currentFrame + 1) % frames.length;
                setTimeout(animateCharacter, frame.duration);
            }

            animateCharacter();
        })
        .catch(() => {
            // Keep the initial frame if an image fails to load.
        });
}
