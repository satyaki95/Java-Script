const nameGate = document.querySelector("#nameGate");
const celebration = document.querySelector("#celebration");
const nameForm = document.querySelector("#nameForm");
const guestNameInput = document.querySelector("#guestName");
const nameError = document.querySelector("#nameError");
const guestNameDisplay = document.querySelector("#guestNameDisplay");
const celebrationMessage = document.querySelector("#celebrationMessage");
const celebrationDate = document.querySelector("#celebrationDate");

const countdownElements = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};

const now = new Date();
const currentNewYear = new Date(now.getFullYear(), 0, 1, 0, 0, 0);
const target =
  now.getMonth() === 0 && now.getDate() === 1
    ? currentNewYear
    : now < currentNewYear
      ? currentNewYear
      : new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
let countdownTimer;
let fireworksTimer;
let fireworkStarted = false;

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = guestNameInput.value.trim();

  if (!name) {
    nameError.classList.remove("d-none");
    guestNameInput.focus();
    return;
  }

  nameError.classList.add("d-none");
  guestNameDisplay.textContent = name;
  nameGate.classList.add("d-none");
  celebration.classList.remove("d-none");
  startCountdown();
});

guestNameInput.addEventListener("input", () => {
  if (guestNameInput.value.trim()) {
    nameError.classList.add("d-none");
  }
});

function startCountdown() {
  updateCountdown();
  countdownTimer = window.setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const remaining = Math.max(0, target.getTime() - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  if (remaining > 0) celebrationDate.textContent = "31 December";

  countdownElements.days.textContent = String(
    Math.floor(totalSeconds / 86400),
  ).padStart(2, "0");
  countdownElements.hours.textContent = String(
    Math.floor((totalSeconds % 86400) / 3600),
  ).padStart(2, "0");
  countdownElements.minutes.textContent = String(
    Math.floor((totalSeconds % 3600) / 60),
  ).padStart(2, "0");
  countdownElements.seconds.textContent = String(totalSeconds % 60).padStart(
    2,
    "0",
  );

  if (remaining <= 0) {
    clearInterval(countdownTimer);
    celebrationDate.textContent = "1 January";
    celebrationMessage.textContent = "Happy New Year!";
    startFireworks();
  }
}

const canvas = document.querySelector("#confetti");
const context = canvas.getContext("2d");
let snowflakes = [];
let animationFrame;
let fireworkParticles = [];
let rockets = [];

function resizeCanvas() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * scale;
  canvas.height = window.innerHeight * scale;
  context.setTransform(scale, 0, 0, scale, 0, 0);
}

function createSnow(count = 150) {
  snowflakes = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: 1.5 + Math.random() * 3.8,
    speed: 0.35 + Math.random() * 1.35,
    drift: -0.45 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.45 + Math.random() * 0.55,
  }));
}

function drawSnow() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  snowflakes.forEach((flake) => {
    flake.y += flake.speed;
    flake.x += flake.drift + Math.sin(flake.phase) * 0.18;
    flake.phase += 0.012;

    if (flake.y > window.innerHeight + flake.radius) {
      flake.y = -flake.radius;
      flake.x = Math.random() * window.innerWidth;
    }
    if (flake.x > window.innerWidth + 10) flake.x = -10;
    if (flake.x < -10) flake.x = window.innerWidth + 10;

    context.beginPath();
    context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
    context.fill();
  });

  drawFireworks();
  animationFrame = window.requestAnimationFrame(drawSnow);
}

function startSnow() {
  resizeCanvas();
  createSnow();
  cancelAnimationFrame(animationFrame);
  drawSnow();
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createSnow(snowflakes.length || 150);
});

guestNameInput.focus();
startSnow();

function burstFirework(originX, originY) {
  const palettes = [
    ["#ff375f", "#ffd76a", "#ffffff"],
    ["#42d9ff", "#7a5cff", "#ff5ea8"],
    ["#55ff7a", "#00d4ff", "#fff45c"],
    ["#ff7a00", "#ff2e88", "#8d72ff"],
  ];
  const colors = palettes[Math.floor(Math.random() * palettes.length)];

  for (let index = 0; index < 76; index += 1) {
    const angle = (Math.PI * 2 * index) / 76 + (Math.random() - 0.5) * 0.08;
    const speed = 2.2 + Math.random() * 5.2;
    fireworkParticles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 72 + Math.random() * 38,
      maxLife: 110,
      color: colors[index % colors.length],
      radius: 1.5 + Math.random() * 2.6,
    });
  }
}

function launchRocket() {
  const targetX = window.innerWidth * (0.12 + Math.random() * 0.76);
  const targetY = window.innerHeight * (0.12 + Math.random() * 0.38);
  rockets.push({
    x: targetX + (Math.random() - 0.5) * 70,
    y: window.innerHeight + 10,
    targetX,
    targetY,
    speed: 7.5 + Math.random() * 3,
    color: ["#ff375f", "#42d9ff", "#55ff7a", "#ffd76a"][
      Math.floor(Math.random() * 4)
    ],
  });
}

function drawRockets() {
  rockets = rockets.filter((rocket) => {
    const dx = rocket.targetX - rocket.x;
    const dy = rocket.targetY - rocket.y;
    const distance = Math.hypot(dx, dy);

    rocket.x += (dx / Math.max(distance, 1)) * rocket.speed;
    rocket.y += (dy / Math.max(distance, 1)) * rocket.speed;

    const direction = Math.atan2(dy, dx) + Math.PI / 2;
    context.save();
    context.translate(rocket.x, rocket.y);
    context.rotate(direction);

    context.strokeStyle = rocket.color;
    context.lineWidth = 2;
    context.shadowColor = rocket.color;
    context.shadowBlur = 10;
    context.beginPath();
    context.moveTo(-2, 9);
    context.lineTo(-5, 30 + Math.random() * 12);
    context.moveTo(2, 9);
    context.lineTo(5, 27 + Math.random() * 12);
    context.stroke();

    context.fillStyle = "#f4f1e8";
    context.strokeStyle = "#26334d";
    context.lineWidth = 1;
    context.beginPath();
    context.roundRect(-4.5, -7, 9, 17, 3);
    context.fill();
    context.stroke();

    context.fillStyle = rocket.color;
    context.beginPath();
    context.moveTo(-4.5, -7);
    context.lineTo(0, -14);
    context.lineTo(4.5, -7);
    context.closePath();
    context.fill();

    context.beginPath();
    context.moveTo(-4.5, 7);
    context.lineTo(-9, 13);
    context.lineTo(-4, 11);
    context.moveTo(4.5, 7);
    context.lineTo(9, 13);
    context.lineTo(4, 11);
    context.closePath();
    context.fill();

    context.fillStyle = "#fff";
    context.beginPath();
    context.arc(0, 12, 2.5 + Math.random(), 0, Math.PI * 2);
    context.fill();
    context.restore();

    if (distance < rocket.speed + 8) {
      burstFirework(rocket.targetX, rocket.targetY);
      return false;
    }
    return true;
  });
}

function drawFireworks() {
  drawRockets();
  fireworkParticles = fireworkParticles.filter((particle) => particle.life > 0);

  fireworkParticles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.035;
    particle.vx *= 0.992;
    particle.life -= 1;

    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.shadowColor = particle.color;
    context.shadowBlur = 9;
    context.fillStyle = particle.color;
    context.globalAlpha = Math.max(0, particle.life / particle.maxLife);
    context.fill();
    context.globalAlpha = 1;
    context.shadowBlur = 0;
  });
}

function startFireworks() {
  if (fireworkStarted) return;
  fireworkStarted = true;
  launchRocket();
  launchRocket();
  fireworksTimer = window.setInterval(() => {
    launchRocket();
    if (Math.random() > 0.25) launchRocket();
  }, 480);
}

function stopFireworks() {
  clearInterval(fireworksTimer);
  fireworkParticles = [];
  rockets = [];
  fireworkStarted = false;
}
