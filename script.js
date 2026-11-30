const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

surpriseBtn.addEventListener("click", function () {

    surprise.classList.remove("hidden");

    surpriseBtn.innerText = "Surprise Opened! 💖";

    createConfetti();

});

function createConfetti() {

    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    for (let i = 0; i < 200; i++) {

        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 8 + 3,
            speed: Math.random() * 4 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 60%)`
        });

    }

    function animate() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {

            ctx.fillStyle = particle.color;

            ctx.fillRect(
                particle.x,
                particle.y,
                particle.size,
                particle.size
            );

            particle.y += particle.speed;

        });

        particles = particles.filter(
            particle => particle.y < canvas.height
        );

        if (particles.length > 0) {
            requestAnimationFrame(animate);
        }

    }

    animate();

}
