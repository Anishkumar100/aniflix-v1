const navTrigger = document.querySelector('.navTrigger');
const mainListDiv = document.getElementById('mainListDiv');

// Toggle the active class for animation and visibility
navTrigger.addEventListener('click', () => {
    console.log('lol'); // Debugging log

 
    if (!mainListDiv.classList.contains('show_list')) {
        mainListDiv.classList.add('show_list'); 
        navTrigger.classList.add('active'); // Toggle animation for hamburger icon
    } else {
        mainListDiv.classList.remove('show_list'); 
        navTrigger.classList.remove('active'); // Toggle animation for hamburger icon
    }

});
