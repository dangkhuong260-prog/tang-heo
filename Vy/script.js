const TARGET_NAME = "Vy";
const MESSAGE =
  "Gửi Vy yêu dấu! Chúc em một ngày Valentine thật ý nghĩa và tràn đầy niềm vui. Cảm ơn em đã luôn ở bên cạnh và chia sẻ mọi khoảnh khắc cùng anh. Yêu Vy - con heo mập của anh rất nhiều! ❤️";

// Hiệu ứng sao rơi nền galaxy
const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = Array.from({ length: 120 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 1.5,
  v: Math.random() * 0.4 + 0.1,
}));

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  stars.forEach((s) => {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
    s.y += s.v;
    if (s.y > canvas.height) s.y = 0;
  });
  requestAnimationFrame(draw);
}
draw();

// Xử lý khi nhấn nút mở quà
function checkName() {
  const input = document.getElementById("nameInp").value.trim().toLowerCase();
  if (input === TARGET_NAME.toLowerCase()) {
    // Phát nhạc
    const audio = document.getElementById("music");
    audio
      .play()
      .catch(() => console.log("Trình duyệt chặn nhạc, cần tương tác trước"));

    document.getElementById("login-screen").style.display = "none";
    const main = document.getElementById("main-content");
    main.style.display = "flex";

    // Bắn pháo hoa giấy chúc mừng
    confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } });

    setTimeout(() => {
      main.style.opacity = "1";
      let i = 0;
      const msgEl = document.getElementById("message");
      function typeWriter() {
        if (i < MESSAGE.length) {
          msgEl.innerHTML += MESSAGE.charAt(i);
          i++;
          setTimeout(typeWriter, 50);
        }
      }
      typeWriter();
    }, 800);
  } else {
    document.getElementById("error").style.display = "block";
  }
}
