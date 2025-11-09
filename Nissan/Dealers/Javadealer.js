const menuToggle = document.getElementById('menu-toggle');
const closeMenu = document.getElementById('close-menu');
const mobileMenu = document.getElementById('mobile-menu');
const searchInput = document.getElementById("searchInput");
const dealerCards = document.querySelectorAll(".dealer-card");

document.querySelectorAll('a[href="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
    e.preventDefault(); // Ngăn cuộn lên đầu
    });
    });
    

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.add('open');
      // Nếu bạn không có biến 'categoryMenu', dòng này là dư thừa
      // categoryMenu.classList.add('hidden');
    });
  }
  
  if (closeMenu && mobileMenu) {
    closeMenu.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      // Nếu bạn không có biến 'categoryMenu', dòng này là dư thừa
      // categoryMenu.classList.remove('hidden');
    });
  }

searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase();

    dealerCards.forEach(card => {
        const location = card.dataset.location.toLowerCase();
        const state = card.dataset.state ? card.dataset.state.toLowerCase() : ""; // Kiểm tra nếu có data-state

        // Lọc nếu từ khóa xuất hiện trong vị trí HOẶC tiểu bang
        const isVisible = location.includes(keyword) || state.includes(keyword);

        card.style.display = isVisible ? "block" : "none";
    });
});