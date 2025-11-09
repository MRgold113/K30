const slider = document.getElementById('slider');
const slides = document.querySelectorAll('.slide');
let index = 0;

document.getElementById('nextBtn').addEventListener('click', () => {
  if (index < slides.length - 1) index++;
  else index = 0;
  slider.style.transform = `translateX(-${index * 500}px)`;
});

document.getElementById('prevBtn').addEventListener('click', () => {
  if (index > 0) index--;
  else index = slides.length - 1;
  slider.style.transform = `translateX(-${index * 500}px)`;
});
