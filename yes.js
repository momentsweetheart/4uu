alert


const heartsContainer = document.querySelector(".hearts");

for (let i = 0; i < 100; i++) {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";

  // สุ่มตำแหน่ง
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = Math.random() * 100 + "vh";

  // สุ่มขนาด
  const size = Math.random() * 20 + 15;
  heart.style.fontSize = size + "px";

  // สุ่มความเร็ว
  const duration = Math.random() * 10 + 5;
  heart.style.animationDuration = duration + "s";

  heartsContainer.appendChild(heart);
}
if (scale <= 0.2) {
  noBtn.style.display = "none";
}
