const menuToggle = document.getElementById('menu-toggle');
const closeMenu = document.getElementById('close-menu');
const mobileMenu = document.getElementById('mobile-menu');
const chooseNav = document.getElementById('choose-nav');
const mobileChooseDropdown = document.getElementById('mobile-choose-dropdown');

document.querySelectorAll('a[href="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
  e.preventDefault(); // Ngăn cuộn lên đầu
  });
  });
  

// Xử lý menu di động (nút bars và nút close)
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

// Xử lý sticky navigation
if (chooseNav) {
  const initialOffsetTop = chooseNav.offsetTop;
  let lastScrollY = window.scrollY;

  function stickNav() {
    const currentScrollY = window.scrollY;
    const rect = chooseNav.getBoundingClientRect();

    const isScrollingDown = currentScrollY > lastScrollY;

    if (isScrollingDown) {
      if (rect.top <= 0) {
        chooseNav.classList.add('fixed');
      }
    } else {
      if (currentScrollY <= initialOffsetTop) {
        chooseNav.classList.remove('fixed');
      }
    }

    lastScrollY = currentScrollY;
  }

  window.addEventListener('scroll', stickNav);

  window.addEventListener('resize', () => {
    initialOffsetTop = chooseNav.offsetTop;
  });
}

// Xử lý dropdown chọn danh mục trên mobile
if (mobileChooseDropdown) {
  mobileChooseDropdown.addEventListener('change', function() {
    const targetId = this.value;
    if (targetId) {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - (document.getElementById('choose-nav')?.offsetHeight || 0) - 10,
          behavior: 'smooth'
        });
      }
    }
  });
}