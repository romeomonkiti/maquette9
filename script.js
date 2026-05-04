const headerBtnMenu = document.getElementById("header_menu_btn");
if (headerBtnMenu) {
headerBtnMenu.addEventListener("click", (e) => {
    e.preventDefault();
    const headerMenu = document.getElementById("header_menu");
    if (headerMenu) {
    if (headerMenu.classList.contains("active")) {
        headerMenu.classList.remove("active");
    } else {
        headerMenu.classList.add("active");
    }
    }
});
}
