// Typing Effect Class
class TypingEffect {
    constructor() {
        this.texts = ['Backend Developer', 'API Architect', 'Cloud Specialist'];
        this.element = document.querySelector('.typed-text');
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        if (this.element) this.type();
    }

    type() {
        const current = this.texts[this.textIndex];
        const display = this.isDeleting 
            ? current.substring(0, this.charIndex--) 
            : current.substring(0, this.charIndex++);
            
        this.element.textContent = display;

        let speed = this.isDeleting ? 50 : 100;
        if (!this.isDeleting && this.charIndex === current.length + 1) {
            speed = 2000;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            speed = 500;
        }
        setTimeout(() => this.type(), speed);
    }
}

// Counter Animation
const animateStats = () => {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        const update = () => {
            const current = +stat.innerText;
            const inc = target / 50;
            if (current < target) {
                stat.innerText = Math.ceil(current + inc);
                setTimeout(update, 30);
            } else {
                stat.innerText = target + '+';
            }
        };
        update();
    });
};

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    new TypingEffect();
    animateStats();
    
    // Theme Toggle Logic
    const darkToggle = document.getElementById('darkToggle');
    if (darkToggle) {
        darkToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const icon = darkToggle.querySelector('i');
            icon.classList.toggle('fa-moon');
            icon.classList.toggle('fa-sun');
        });
    }
});