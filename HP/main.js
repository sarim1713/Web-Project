// Search
const searchButton = document.getElementById('search-button'),
      searchClose = document.getElementById('search-close'),
      searchContent = document.getElementById('search-content');

if (searchButton) {
    searchButton.addEventListener('click', () => {
        searchContent.classList.add('show-search');
    });
}

if (searchClose) {
    searchClose.addEventListener('click', () => {
        searchContent.classList.remove('show-search');
    });
}

// Log in
const loginButton = document.getElementById('login-button'),
      loginClose = document.getElementById('login-close'),
      loginContent = document.getElementById('login-content');

if (loginButton) {
    loginButton.addEventListener('click', () => {
        loginContent.classList.add('show-login');
    });
}

if (loginClose) {
    loginClose.addEventListener('click', () => {
        loginContent.classList.remove('show-login');
    });
}

const shadowHeader = () => {
    const header = document.getElementById('header')
    this.scrollY >= 50 ? header.classList.add('shadow-header')
                        : header.classList.remove('shadow-header')

}
window.addEventListener('scroll', shadowHeader);

// Home Swiper
let swiperHome = new Swiper('.home-swiper', {
    loop: true,
    grabCursor: true,
    slidesPerView: 'auto',
    spaceBetween: -24,
    centeredSlides: true,

    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },

    breakpoints: {
        1220: {
            spaceBetween: -32,
        }
    }
    
});

// Featured Swiper
let swiperFeatured = new Swiper('.featured-swiper', {
    loop: true,
    grabCursor: true,
    spaceBetween: 16,
    slidesPerView: 1,       // default for mobile
    centeredSlides: true,
    threshold: 10,
    touchRatio: 1,
    simulateTouch: true,

    breakpoints: {
        768: {
            slidesPerView: 2,
            centeredSlides: false
        },
        1024: {
            slidesPerView: 3,
            centeredSlides: false
        },
        1200: {
            slidesPerView: 4,
            centeredSlides: false
        }
    }
});

const themeButton = document.getElementById('selected-theme')
const darkTheme = 'dark-theme'
const iconTheme = 'ri-sun-line'

const selectedItheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line'

if (selectedItheme) {
    document.body,classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
    themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme)
}

themeButton.addEventListener('click', () => {
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)

    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})

document.querySelector('.read-more-btn').addEventListener('click', function() {
  window.location.href = '../book-detail/index1.html';
});