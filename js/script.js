let searchForm = document.querySelector('.search-form');
let cartContainer = document.querySelector('.cart-items-container');
let navbar = document.querySelector('.navbar');

document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    cartContainer.classList.remove('active');
    navbar.classList.remove('active');
};

document.querySelector('#cart-btn').onclick = () => {
    cartContainer.classList.toggle('active');
    searchForm.classList.remove('active');
    navbar.classList.remove('active');
};

document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
    cartContainer.classList.remove('active');
};


