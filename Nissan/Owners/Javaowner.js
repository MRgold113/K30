const tabButtons = document.querySelectorAll('.tab-button');
        const vehicleSections = document.querySelectorAll('.vehicle-section');
        const menuToggle = document.getElementById('menu-toggle');
        const closeMenu = document.getElementById('close-menu');
        const mobileMenu = document.getElementById('mobile-menu');
        const categoryMenu = document.querySelector('.category-menu'); // Lấy lại phần category menu nếu bạn muốn ẩn nó trên mobile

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

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;

            tabButtons.forEach(btn => btn.classList.remove('active'));
            vehicleSections.forEach(section => section.classList.remove('active'));

            button.classList.add('active');
            document.getElementById(category).classList.add('active');
        });
    });

    document.addEventListener('DOMContentLoaded', () => {
        // Make sure the first tab is active by default
        const firstTab = document.querySelector('.tab-button');
        const firstSection = document.querySelector('.vehicle-section');
        if (firstTab && firstSection) {
            firstTab.classList.add('active');
            firstSection.classList.add('active');
        }
    });
    