const menuToggle = document.getElementById('header_menu_btn');
const headerMenu = document.getElementById('header_menu');

if (menuToggle && headerMenu) {
    menuToggle.addEventListener('click', () => {
        headerMenu.classList.toggle('open');
    });

    headerMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            headerMenu.classList.remove('open');
        });
    });
}
