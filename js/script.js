// Neural Network Background Node Animation
const canvas = document.getElementById('neural-canvas');
const ctx = canvas.getContext('2d');

let previousScrollPosition = window.scrollY;

function updateNavigationVisibility() {
    const currentScrollPosition = window.scrollY;
    const scrollingDown = currentScrollPosition > previousScrollPosition;

    if (currentScrollPosition <= 20 || !scrollingDown) {
        document.body.classList.remove('nav-hidden');
    } else {
        document.body.classList.add('nav-hidden');
    }

    previousScrollPosition = currentScrollPosition;
}

window.addEventListener('scroll', updateNavigationVisibility, { passive: true });
updateNavigationVisibility();

let width, height;
let particles = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.2;
        this.vy = (Math.random() - 0.5) * 1.2;
        this.radius = Math.random() * 2 + 1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#00f2fe';
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const count = Math.floor((width * height) / 12000);
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

initParticles();

function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 130) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(0, 242, 254, ${1 - dist / 130})`;
                ctx.lineWidth = 0.6;
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animate);
}

animate();

const nepaliDateElement = document.getElementById('nepali-date');
const nepalTimeElement = document.getElementById('nepal-time');

if (nepaliDateElement && nepalTimeElement) {
    const nepalDateFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kathmandu',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric'
    });
    const nepalTimeFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kathmandu',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });

    function updateNepaliDate() {
        const dateParts = Object.fromEntries(
            nepalDateFormatter.formatToParts(new Date())
                .filter(part => part.type !== 'literal')
                .map(part => [part.type, Number(part.value)])
        );
        const nepalLocalDate = new Date(dateParts.year, dateParts.month - 1, dateParts.day, 12);

        nepaliDateElement.textContent = new NepaliDate(nepalLocalDate).format('DD ddd YYYY', 'np').trim();
        nepalTimeElement.textContent = nepalTimeFormatter.format(new Date());
    }

    updateNepaliDate();
    window.setInterval(updateNepaliDate, 1000);
}