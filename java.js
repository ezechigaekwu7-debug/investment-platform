const logo = document.querySelector('.logo');
const body = document.querySelector('body');


logo.addEventListener('click', ()=>{
    body.classList.toggle('bodychange');
})