const phrases = [
  "“Una madre es el amor que nunca se rinde.”",
  "“Tu amor, mamá, es el regalo más bonito de nuestra vida.”",
  "“Gracias por ser guía, fuerza y ternura todos los días.”",
  "“Mamá, tu corazón es nuestro lugar favorito.”",
  "“No hay abrazo más sincero que el de una madre.”"
];

let index = 0;

function changePhrase() {
  index = (index + 1) % phrases.length;
  document.getElementById("phrase").textContent = phrases[index];

  createHeart();
}

function createHeart() {
  const heart = document.createElement("div");
  heart.textContent = "💖";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "0";
  heart.style.fontSize = "28px";
  heart.style.animation = "rise 2s ease forwards";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 2000);
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes rise {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-180px);
    opacity: 0;
  }
}
`;
document.head.appendChild(style);