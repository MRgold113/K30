const slider = document.getElementById('sliderTrack');
const content = document.getElementById('heroContent');
const dotsContainer = document.getElementById('dots');
const categorySpans = document.querySelectorAll('.category-menu span');
const categoryMenu = document.querySelector('.category-menu');
const menuToggle = document.getElementById('menu-toggle');
const closeMenu = document.getElementById('close-menu');
const mobileMenu = document.getElementById('mobile-menu');

document.querySelectorAll('a[href="#"]').forEach(anchor => {
anchor.addEventListener('click', function(e) {
e.preventDefault(); // Ngăn cuộn lên đầu
});
});


let currentCategory = "suv"; // Default category
let index = 0;

const slideData = {
suv: [
{
  title: "Rogue®",
  text: "Get the 2025 Rogue you want free from new tariffs. New lower MSRP starting at $28,590",
  image: "/images/car/2025-nissan-rogue-profile-outdoors.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
},
{
  title: "Kicks®",
  text: "Get the Nissan you want free from new tariffs. 2025 Kicks starting at $21,830",
  image: "/images/car/2025-nissan-kicks-profile-outdoors-v3.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
},
{
  title: "Pathfinder®",
  text: "Get the 2025 Pathfinder you want free from new tariffs. New lower MSRP starting at $36,400",
  image: "/images/car/nissan-pathfinder-rock-creek-edition-v2.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
},
{
  title: "ARIYA",
  text: "Get the Nissan you want free from new tariffs. 2025 ARIYA starting at $39,770",
  image: "/images/car/2025-nissan-ariya-profile-outdoors.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
},
{
  title: "Murano®",
  text: "Get the Nissan you want free from new tariffs. 2025 Murano starting at $40,470",
  image: "/images/car/2025-nissan-murano-profile-outdoors-thumbnail-v2.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
},
{
  title: "Armada",
  text: "Get the Nissan you want free from new tariffs. 2025 Armada starting at $57,520",
  image: "/images/car/2024-nissan-armada-profile-outdoors-V2.jpg",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
}
],
cars: [
{
  title: "Altima®",
  text: "Get the Nissan you want free from new tariffs. 2025 Altima starting at $27,000",
  image: "/images/car/cars/2025-nissan-altima-profile-outdoors.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
  
},
{
  title: "Sentra®",
  text: "Get the Nissan you want free from new tariffs. 2025 Sentra starting at $21,590",
  image: "/images/car/cars/2024-nissan-sentra-profile-outdoors-v3.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
  
},
{
  title: "Versa®",
  text: "Get the Nissan you want free from new tariffs. 2025 Versa starting at $17,190",
  image: "/images/car/cars/2025-nissan-versa-profile-outdoors.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
  
},
{
  title: "Leaf®",
  text: "Get the Nissan you want free from new tariffs. 2025 Nissan LEAF starting at $28,140",
  image: "/images/car/cars/2024-nissan-leaf-profile-outdoors.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
  
}
],
trucks: [
{
  title: "Frontier®",
  text: "Get the Nissan you want free from new tariffs. 2025 Frontier starting at $32,050",
  image: "/images/car/truck/2025-nissan-frontier-in-profile-outdoors-V2.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
  
},
],
sports: [
{
  title: "Nissan Z®",
  text: "Get the Nissan you want free from new tariffs. 2025 Nissan Z Limited Availability. Starting at $42,970",
  image: "/images/car/SportCars/2025-nissan-z-profile-outdoors.jpg",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
 
},
{
  title: "GT-R®",
  text: "Get the Nissan you want free from new tariffs. 2024 GT-R Limited Availability. Starting at $121,090",
  image: "/images/car/SportCars/2024-nissan-gt-r-profile-outdoors-xl.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
  
}
],
electric: [
{
  title: "Leaf®",
  text: "Get the Nissan you want free from new tariffs. 2025 Nissan LEAF starting at $28,140",
  image: "/images/car/ElectricCars/2024-nissan-leaf-profile-outdoors-XL.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
  
},
{
  title: "Ariya",
  text: "Get the Nissan you want free from new tariffs. 2025 ARIYA starting at $39,770 ",
  image: "/images/car/ElectricCars/2025-nissan-ariya-profile-outdoors-XL.avif",
  buttons: [{ text: "Search Inventory", link: "#" }, { text: "Explore →", link: "#" }]
  
}
]
};

function renderSlides() {
const slides = slideData[currentCategory];
slider.innerHTML = '';
dotsContainer.innerHTML = '';

slides.forEach((item, i) => {
const slide = document.createElement('div');
slide.className = 'slide';
slide.style.backgroundImage = `url('${item.image}')`;
slider.appendChild(slide);

const dot = document.createElement('div');
dot.classList.add('dot');
if (i === index) dot.classList.add('active');
dot.addEventListener('click', () => {
  index = i;
  updateSlide();
});
dotsContainer.appendChild(dot);
});

slider.style.width = `${slides.length * 20}%`;


}

function updateSlide() {
const slides = slideData[currentCategory];
slider.style.transform = `translateX(-${index * 100}%)`;


const current = slides[index];
content.innerHTML = `
<h1>${current.title}</h1>
<p>${current.text}</p>
<div class="hero-buttons">
${current.buttons.map(btn => {
  let link = btn.link;
  if (btn.text === "Search Inventory") {
      link = "/Nissan/inventory/inventory.html"; // Đường dẫn đến trang inventory
  }
  return `<a href="${link}">${btn.text}</a>`;
}).join("")}
</div>
`;

document.querySelectorAll('.dot').forEach((dot, i) => {
dot.classList.toggle('active', i === index);
});
}

function nextSlide() {
const slides = slideData[currentCategory];
index = (index + 1) % slides.length;
updateSlide();
}

function prevSlide() {
const slides = slideData[currentCategory];
index = (index - 1 + slides.length) % slides.length;
updateSlide();
}

// Gắn sự kiện click cho từng danh mục
categorySpans.forEach(span => {
span.addEventListener('click', () => {
const cat = span.dataset.category;
if (slideData[cat] && slideData[cat].length > 0) {
  currentCategory = cat;
  index = 0;
  renderSlides();
  updateSlide();
} else {
  alert("Chưa có xe trong danh mục này.");
  slider.innerHTML = "";
  content.innerHTML = "<h1>Coming Soon</h1>";
  dotsContainer.innerHTML = "";
}
});
});

// Add touch event handling for mobile swipe
let touchStartX = 0;
let touchEndX = 0;

slider.addEventListener('touchstart', (e) => {
touchStartX = e.changedTouches[0].screenX;
}, false);

slider.addEventListener('touchend', (e) => {
touchEndX = e.changedTouches[0].screenX;
handleSwipe();
}, false);

function handleSwipe() {
if (touchEndX < touchStartX - 50) {
nextSlide(); // Swipe left
}
if (touchEndX > touchStartX + 50) {
prevSlide(); // Swipe right
}
}

menuToggle.addEventListener('click', () => {
mobileMenu.classList.add('open');
categoryMenu.classList.add('hidden'); // Thêm lại dòng này
});

closeMenu.addEventListener('click', () => {
mobileMenu.classList.remove('open');
categoryMenu.classList.remove('hidden'); // Thêm lại dòng này
});



renderSlides();
updateSlide();
