"use strict";

// Global State
let moviesData = null;
let currentSlide = 0;
let totalSlides = 0;
let autoSlideInterval;

// Navbar HTML template
const navbarHTML = `
 <nav id="main-nav"
        class="fixed top-0 left-0 w-full z-[100] px-2 py-8 transition-all duration-700 pointer-events-none">
        <div class="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">

            <div class="flex items-center group cursor-pointer">
                <div class="relative flex items-center gap-2">
                    <div
                        class="w-2 h-8 bg-red-600 rounded-full group-hover:h-10 transition-all duration-500 shadow-[0_0_15px_rgba(220,38,38,0.5)]">
                    </div>
                    <span class="text-3xl font-black text-white tracking-tighter italic">
                        <span class="text-red-600 not-italic">Q</span>uick<span class="text-red-600">S.</span>
                    </span>
                </div>
            </div>

            <div class="hidden md:block relative">
                <div
                    class="relative bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[30px] p-1.5 shadow-2xl">
                    <div id="nav-slider"
                        class="absolute top-1.5 left-1.5 h-[calc(100%-12px)] bg-gradient-to-r from-red-600 to-red-500 rounded-[25px] transition-all duration-[600ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] z-0 shadow-lg shadow-red-600/30">
                        <div class="absolute top-0 left-0 w-full h-[1px] bg-white/20 rounded-full"></div>
                    </div>
                    <ul class="relative z-10 flex items-center list-none m-0 p-0">
                        <li><a href="index.html"
                                class="nav-link px-8 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] inline-block">Home</a>
                        </li>
                        <li><a href="movies.html"
                                class="nav-link px-8 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] inline-block">Movies</a>
                        </li>
                        <li><a href="theaters.html"
                                class="nav-link px-8 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] inline-block">Theaters</a>
                        </li>
                        <li><a href="releases.html"
                                class="nav-link px-8 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] inline-block">Releases</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="flex items-center gap-3">
                <div class="flex items-center bg-black/40 border border-white/5 rounded-2xl p-1 backdrop-blur-xl">
                    <div id="search-box" class="flex items-center overflow-hidden transition-all duration-500 w-10">
                        <button onclick="toggleSearch()"
                            class="w-10 h-10 flex-shrink-0 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                            <i class="ri-search-line text-lg"></i>
                        </button>
                        <input type="text" id="search-input" placeholder="Search..."
                            class="bg-transparent border-none outline-none text-white text-[12px] w-full px-2 opacity-0 transition-opacity">
                    </div>
                    <div class="w-[1px] h-4 bg-white/10 mx-1"></div>
                    <a href="watch later.html">
                         <button title="Watch Later"
                        class="relative w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 transition-all">
                        <i class="ri-time-line text-lg"></i>
                        <span
                            class="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-600 rounded-full shadow-[0_0_5px_#dc2626]"></span>
                    </button>
                    </a>
                   
                </div>
                <a href="vip.html">
                    <button
                    class="group relative flex items-center gap-2 px-6 py-3.5 rounded-2xl transition-all duration-500 hover:scale-110 active:scale-95 overflow-hidden shadow-[0_0_50px_rgba(251,191,36,0.15)]">
                    <div
                        class="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_30%,#fbbf24,transparent_60%,#fbbf24)] animate-spin-slow group-hover:animate-spin-fast">
                    </div>
                    <div class="absolute inset-[1.5px] bg-[#080808] rounded-[15px] z-10"></div>
                    <div class="relative z-20 flex items-center gap-2.5">
                        <i class="ri-vip-crown-fill text-amber-500 text-base"></i>
                        <span
                            class="text-[10px] font-black uppercase tracking-[0.2em] bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent">Get
                            VIP</span>
                    </div>
                    <div
                        class="absolute top-0 -inset-full h-full w-[200%] z-30 block transform -skew-x-[30deg] bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:animate-laser-swipe">
                    </div>
                </button>
                </a>
                
                <a href="login.html">
                    <button
                    class="group relative px-7 py-3.5 bg-white rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95">
                    <span
                        class="relative z-10 text-[10px] font-black uppercase tracking-[0.2em] text-black group-hover:text-white transition-colors duration-500">Login</span>
                    <div
                        class="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    </div>
                </button>
                </a>
                
            </div>
        </div>
    </nav>
`;

// Load data from JSON file
async function loadMoviesData() {
    try {
        const response = await fetch('movies.json');
        if (!response.ok) {
            throw new Error('Failed to load movies data');
        }
        moviesData = await response.json();
        totalSlides = moviesData.heroSlides.length;

        // Hide loading state
        const loadingState = document.getElementById('loading-state');
        loadingState.style.display = 'none';

        // Initialize all sections
        createHeroSlides();
        initializeSlider();
        initializeMovieCards();
        initializeTrendingSeries();
        initializeAnimeSeries();
        initializeHollywoodMovies();
        initializeAnimationMovies();
    } catch (error) {
        console.error('Error loading movies data:', error);
        showLoadingError();
    }
}

// Show loading error
function showLoadingError() {
    const loadingState = document.getElementById('loading-state');
    loadingState.innerHTML = `
    <div class="text-center">
      <svg class="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h2 class="text-2xl font-bold text-red-500 mb-4">Error Loading Data</h2>
      <p class="text-gray-400 mb-2">Please make sure movies.json file exists.</p>
      <p class="text-gray-500 text-sm">Use Live Server or local web server to run this project.</p>
    </div>
  `;
}

// Create hero slides dynamically
function createHeroSlides() {
    if (!moviesData) return;
    const container = document.getElementById('slides-container');
    container.innerHTML = '';

    moviesData.heroSlides.forEach((movie, index) => {
        const slide = document.createElement('div');
        slide.id = `slide-${index}`;
        slide.className = `slide absolute inset-0 slide-transition ${index === 0 ? 'opacity-100' : 'opacity-0'}`;
        slide.style.backgroundImage = `linear-gradient(to right, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2)), url('${movie.poster}')`;
        slide.style.backgroundSize = 'cover';
        slide.style.backgroundPosition = 'center';

        const gradientClass = movie.gradient || 'from-red-600 to-red-500';
        slide.innerHTML = `
      ${navbarHTML}
      <div class="relative z-10 px-8 md:px-16 lg:px-28 mt-44 max-w-4xl">
        <h1 class="text-4xl md:text-7xl font-black mb-6 leading-tight">
          ${movie.title.replace(' ', '<br>')}
        </h1>
        <div class="flex text-sm flex-wrap items-center gap-4 text-gray-300 mb-6">
          <span class="font-medium">${movie.genre}</span>
          <span class="flex items-center space-x-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>${movie.year}</span>
          </span>
          <span class="flex items-center space-x-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>${movie.duration}</span>
          </span>
        </div>
        <p class="text-gray-300 text-lg mb-8 leading-relaxed max-w-2xl">
          ${movie.description}
        </p>
        <button class="group flex items-center space-x-3 px-8 py-4 bg-gradient-to-r ${gradientClass}  rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-lg">
          <span>Explore Movies</span>
          <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
      `;
        container.appendChild(slide);
    });
}

// Initialize hero slider
function initializeSlider() {
    createIndicators();
    updateSlide();
    startAutoSlide();

    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');

    prevBtn.addEventListener('click', () => previousSlide());
    nextBtn.addEventListener('click', () => nextSlide());

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') previousSlide();
        else if (e.key === 'ArrowRight') nextSlide();
    });
}

// Create slide indicators
function createIndicators() {
    const slideIndicators = document.getElementById('slideIndicators');
    slideIndicators.innerHTML = '';

    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = i === currentSlide
            ? 'w-3 h-3 rounded-full bg-red-500 transition-all duration-300 w-8'
            : 'w-3 h-3 rounded-full bg-white/50 hover:bg-white/80 transition-all duration-300';
        dot.setAttribute('data-slide', i.toString());
        dot.addEventListener('click', (e) => {
            const target = e.currentTarget;
            const slideIndex = parseInt(target.getAttribute('data-slide'));
            goToSlide(slideIndex);
        });
        slideIndicators.appendChild(dot);
    }
}

// Update slide display
function updateSlide() {
    for (let i = 0; i < totalSlides; i++) {
        const slide = document.getElementById(`slide-${i}`);
        if (slide) {
            slide.classList.remove('opacity-100');
            slide.classList.add('opacity-0');
        }
    }
    const currentSlideElement = document.getElementById(`slide-${currentSlide}`);
    if (currentSlideElement) {
        currentSlideElement.classList.remove('opacity-0');
        currentSlideElement.classList.add('opacity-100');
    }
    updateIndicators();
}

// Update indicator dots
function updateIndicators() {
    const slideIndicators = document.getElementById('slideIndicators');
    const dots = slideIndicators.querySelectorAll('button');
    dots.forEach((dot, i) => {
        if (i === currentSlide) {
            dot.className = 'w-3 h-3 rounded-full bg-red-500 transition-all duration-300 w-8';
        } else {
            dot.className = 'w-3 h-3 rounded-full bg-white/50 hover:bg-white/80 transition-all duration-300';
        }
    });
}

// Navigation functions
function goToSlide(index) {
    currentSlide = index;
    updateSlide();
    resetAutoSlide();
}

function previousSlide() {
    currentSlide = currentSlide === 0 ? totalSlides - 1 : currentSlide - 1;
    updateSlide();
    resetAutoSlide();
}

function nextSlide() {
    currentSlide = currentSlide === totalSlides - 1 ? 0 : currentSlide + 1;
    updateSlide();
}

function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        nextSlide();
    }, 5000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// Initialize movie cards section
function initializeMovieCards() {
    const slider = document.getElementById('slider');
    if (!moviesData) return;

    const cardsLoading = document.getElementById('cards-loading');
    if (cardsLoading) cardsLoading.remove();

    moviesData.movieCards.forEach((movie) => {
        const card = createMovieCard(movie);
        slider.appendChild(card);
    });

    initializeCarousel();
}

// Create movie card element
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card shine-effect shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] aspect-2/3 relative rounded-2xl overflow-hidden group/card bg-gray-900 border border-white/5 shadow-2xl transition-all duration-500 hover:border-red-600/50';
    card.innerHTML = `
    <img src="${movie.poster}" alt="${movie.title} Poster" class="w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110 group-hover/card:blur-[2px]">
    <div class="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-0 group-hover/card:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
      <div class="title-anim opacity-0 mb-2">
        <span class="text-red-600 text-[10px] font-bold uppercase tracking-widest">${movie.subtitle || ''}</span>
        <h3 class="text-white text-2xl font-black uppercase italic leading-none">${movie.title}</h3>
      </div>
      <div class="genre-anim opacity-0 mb-4 text-xs font-medium text-gray-400">
        ${movie.genre} • ${movie.duration || ''}
      </div>
      <div class="desc-anim opacity-0 mb-6">
        <p class="text-gray-400 text-xs leading-relaxed line-clamp-2">${movie.description}</p>
      </div>
      <div class="space-y-3">
        <button onclick="addToWatchLater(${movie.id}, '${movie.title.replace(/'/g, "\\'")}', '${movie.poster}', '${movie.videoSrc}', '${movie.genre}', '${movie.description.replace(/'/g, "\\'")}', '${movie.year || ''}', '${movie.duration || ''}', '${movie.trailerSrc || ''}')" 
                class="btn-anim-1 opacity-0 w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 active:scale-95 glow-red">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          Watch Later
        </button>
        
        <button onclick="playMovie('${movie.id}', '${movie.title.replace(/'/g, "\\'")}', '${movie.description.replace(/'/g, "\\'")}', '${movie.poster}', '${movie.genre}', '${movie.year || ''}', '${movie.duration || ''}', '${movie.videoSrc || ''}', '${movie.trailerSrc || ''}')" 
                class="btn-anim-2 opacity-0 w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 backdrop-blur-md">
          🎬 Watch Now
        </button>
      </div>
    </div>
  `;
    return card;
}


// Initialize carousel functionality
function initializeCarousel() {
    const slider = document.getElementById('slider');
    const dotsContainer = document.getElementById('dots');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');

    let currentIndex = 0;
    const cards = slider.children;

    function getVisibleCount() {
        if (window.innerWidth >= 1024) return 4;
        if (window.innerWidth >= 640) return 2;
        return 1;
    }

    function createDots() {
        dotsContainer.innerHTML = '';
        const visibleCards = getVisibleCount();
        const totalPages = Math.max(1, Math.ceil(cards.length - visibleCards + 1));

        for (let i = 0; i < totalPages; i++) {
            const dot = document.createElement('button');
            dot.className = `h-1.5 transition-all duration-300 rounded-full ${i === currentIndex ? 'w-8 bg-red-600' : 'w-2 bg-gray-700 hover:bg-gray-500'}`;
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateSlider();
            });
            dotsContainer.appendChild(dot);
        }
    }

    function updateSlider() {
        const visibleCards = getVisibleCount();
        const moveDistance = currentIndex * (100 / visibleCards);
        slider.style.transform = `translateX(-${moveDistance}%)`;

        const dots = dotsContainer.children;
        Array.from(dots).forEach((dot, i) => {
            if (i === currentIndex) {
                dot.classList.add('w-8', 'bg-red-600');
                dot.classList.remove('w-2', 'bg-gray-700');
            } else {
                dot.classList.remove('w-8', 'bg-red-600');
                dot.classList.add('w-2', 'bg-gray-700');
            }
        });
    }

    nextBtn.addEventListener('click', () => {
        const visibleCards = getVisibleCount();
        const totalPages = Math.max(1, Math.ceil(cards.length - visibleCards + 1));
        currentIndex = (currentIndex + 1) % totalPages;
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        const visibleCards = getVisibleCount();
        const totalPages = Math.max(1, Math.ceil(cards.length - visibleCards + 1));
        currentIndex = (currentIndex - 1 + totalPages) % totalPages;
        updateSlider();
    });

    window.addEventListener('resize', () => {
        currentIndex = 0;
        createDots();
        updateSlider();
    });

    createDots();
    updateSlider();
}

// Initialize Trending Series
function initializeTrendingSeries() {
    if (!moviesData || !moviesData.trendingSeries) return;
    const container = document.getElementById('trending-carousel');

    moviesData.trendingSeries.forEach((series) => {
        const card = document.createElement('div');
        card.className = 'movie-card w-[300px] md:w-[560px] h-64 md:h-80 mt-4 flex-shrink-0 relative group cursor-pointer overflow-hidden rounded-2xl';
        card.innerHTML = `
            <img src="${series.poster}" alt="${series.title}" class="w-full h-full object-cover">
            <div class="hover-overlay absolute inset-0 flex flex-col items-center justify-center p-4 md:p-6 text-center">
                <h3 class="text-white text-2xl md:text-4xl font-black mb-2 drop-shadow-xl tracking-wide">${series.title}</h3>
                <p class="text-red-400 text-xs md:text-sm mb-4 md:mb-8 font-bold uppercase tracking-widest">${series.genre} • ${series.seasons}</p>
                <div class="flex flex-col md:flex-row gap-2 md:gap-4 w-full justify-center">
                    <button class="bg-white text-black px-4 md:px-8 py-2 md:py-3 rounded-full font-bold uppercase tracking-wider hover:bg-gray-200 transition shadow-lg flex items-center justify-center gap-2 text-xs md:text-sm">
                        <svg class="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                        Watch Trailer
                    </button>
                    <button class="bg-red-600 text-white px-4 md:px-8 py-2 md:py-3 rounded-full font-bold uppercase tracking-wider hover:bg-red-500 transition shadow-[0_0_20px_rgba(220,38,38,0.6)] flex items-center justify-center gap-2 text-xs md:text-sm">
                        <svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"></path>
                        </svg>
                        Book Ticket
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Initialize Anime Series
function initializeAnimeSeries() {
    if (!moviesData || !moviesData.animeSeries) return;
    const container = document.getElementById('anime-container');

    moviesData.animeSeries.forEach((anime) => {
        const card = createMovieCard(anime);
        container.appendChild(card);
    });
}
function initializeAnimeSeriesno10() {
    if (!moviesData || !moviesData.animeSeries) return;
    const container = document.getElementById('anime-containerer');

    moviesData.animeSeries.forEach((anime) => {
        const card = createMovieCard(anime);
        container.appendChild(card);
    });
}

// Initialize Hollywood Movies
function initializeHollywoodMovies() {
    if (!moviesData || !moviesData.hollywoodMovies) return;
    const container = document.getElementById('hollywood-container');

    moviesData.hollywoodMovies.forEach((movie) => {
        const card = createMovieCard(movie);
        container.appendChild(card);
    });
}

// Initialize Animation Movies
function initializeAnimationMovies() {
    if (!moviesData || !moviesData.animationMovies) return;
    const container = document.getElementById('animation-container');

    moviesData.animationMovies.forEach((movie) => {
        const card = createMovieCard(movie);
        container.appendChild(card);
    });
}

// Carousel scroll function
function scrollCarousel(direction, carouselId = 'main-carousel') {
    const carousel = document.getElementById(carouselId);
    if (!carousel) return;

    const scrollAmount = 600;
    if (direction === 'left') {
        carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

// Header animation
function initializeHeaderAnimation() {
    const headerObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const target = entry.target;
                target.classList.remove('opacity-0', 'translate-x-[-20px]');
                target.classList.add('opacity-100', 'translate-x-0');

                const scrollLine = document.getElementById('scroll-line-refined');
                const subText = document.getElementById('sub-text');
                if (scrollLine) scrollLine.style.width = '100%';
                if (subText) {
                    subText.classList.remove('translate-y-full');
                    subText.classList.add('translate-y-0');
                }
            }
        });
    }, { threshold: 0.3 });

    const header = document.getElementById('section-header');
    if (header) headerObserver.observe(header);
}

// Video player
document.addEventListener('DOMContentLoaded', () => {
    const playButton = document.getElementById('play-button');
    if (playButton) {
        playButton.addEventListener('click', function () {
            const iframe = document.createElement('iframe');
            iframe.src = 'https://www.youtube.com/embed/WpW36ldAqnM?autoplay=1';
            iframe.width = '100%';
            iframe.height = '100%';
            iframe.frameBorder = '0';
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            iframe.allowFullscreen = true;
            const player = document.getElementById('player');
            player.innerHTML = '';
            player.appendChild(iframe);
        });
    }
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        scrollCarousel('left');
    } else if (e.key === 'ArrowRight') {
        scrollCarousel('right');
    }
});

// Touch scroll for carousel
document.addEventListener('DOMContentLoaded', function () {
    const carousels = document.querySelectorAll('.carousel-container');

    carousels.forEach(carousel => {
        carousel.style.cursor = 'grab';
        let isDown = false;
        let startX;
        let scrollLeft;

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
            carousel.style.cursor = 'grabbing';
        });

        carousel.addEventListener('mouseleave', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });

        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const x = e.touches[0].pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });
    });
});

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    loadMoviesData();
    initializeHeaderAnimation();
});

// Fallback for older browsers
window.addEventListener('load', () => {
    if (!moviesData) {
        // loadMoviesData(); 
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('nav-slider');
    const links = document.querySelectorAll('.nav-link');
    const nav = document.getElementById('main-nav');
    const searchBox = document.getElementById('search-box');
    const searchInput = document.getElementById('search-input');

    // 1. Slider Move Function
    function moveSlider(element) {
        if (!element || !slider) return;
        slider.style.width = `${element.offsetWidth}px`;
        slider.style.left = `${element.offsetLeft}px`;
    }

    // 2. Active Link logic & Auto-detect page
    function initNav() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        links.forEach(link => {
            if (link.getAttribute('href') === currentPath) {
                link.classList.add('active');
                setTimeout(() => moveSlider(link), 100);
            }
        });
    }

    // 3. Search Toggle
    window.toggleSearch = function () {
        searchBox.classList.toggle('w-10');
        searchBox.classList.toggle('w-48');
        if (searchBox.classList.contains('w-48')) {
            searchInput.classList.replace('opacity-0', 'opacity-100');
            searchInput.focus();
        } else {
            searchInput.classList.replace('opacity-100', 'opacity-0');
        }
    };

    // 4. Scroll Effect (Transparent BG - Only Padding Change)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            // Background change nahi hoga, sirf spacing kam hogi
            nav.classList.replace('py-8', 'py-4');
        } else {
            nav.classList.replace('py-4', 'py-8');
        }
    });

    // Handle Resize
    window.addEventListener('resize', () => {
        const activeLink = document.querySelector('.nav-link.active');
        if (activeLink) moveSlider(activeLink);
    });

    initNav();
});








const universes = [
    { name: 'Anime Adventure', icon: 'ri-fire-fill', color: 'text-orange-500' },
    { name: 'The Witcher', icon: 'ri-ghost-fill', color: 'text-gray-400' },
    { name: 'Marvel Studios', icon: 'ri-sword-fill', color: 'text-red-600' },
    { name: 'Dragon Ball Z', icon: 'ri-flashlight-fill', color: 'text-yellow-500' },
    { name: 'Naruto Saga', icon: 'ri-windy-fill', color: 'text-blue-400' },
    { name: 'Disney Plus', icon: 'ri-magic-line', color: 'text-cyan-400' },
    { name: 'One Piece Red', icon: 'ri-anchor-fill', color: 'text-red-500' },
    { name: 'DC Universe', icon: 'ri-shield-flash-fill', color: 'text-indigo-500' },
    { name: 'Anime Adventure', icon: 'ri-fire-fill', color: 'text-orange-500' },
    { name: 'The Witcher', icon: 'ri-ghost-fill', color: 'text-gray-400' },
    { name: 'Marvel Studios', icon: 'ri-sword-fill', color: 'text-red-600' },
    { name: 'Dragon Ball Z', icon: 'ri-flashlight-fill', color: 'text-yellow-500' },
    { name: 'Naruto Saga', icon: 'ri-windy-fill', color: 'text-blue-400' },
    { name: 'Disney Plus', icon: 'ri-magic-line', color: 'text-cyan-400' },
    { name: 'One Piece Red', icon: 'ri-anchor-fill', color: 'text-red-500' },
    { name: 'DC Universe', icon: 'ri-shield-flash-fill', color: 'text-indigo-500' },
    { name: 'Anime Adventure', icon: 'ri-fire-fill', color: 'text-orange-500' },
    { name: 'The Witcher', icon: 'ri-ghost-fill', color: 'text-gray-400' },
    { name: 'Marvel Studios', icon: 'ri-sword-fill', color: 'text-red-600' },
    { name: 'Dragon Ball Z', icon: 'ri-flashlight-fill', color: 'text-yellow-500' },
    { name: 'Naruto Saga', icon: 'ri-windy-fill', color: 'text-blue-400' },
    { name: 'Disney Plus', icon: 'ri-magic-line', color: 'text-cyan-400' },
    { name: 'One Piece Red', icon: 'ri-anchor-fill', color: 'text-red-500' },
    { name: 'DC Universe', icon: 'ri-shield-flash-fill', color: 'text-indigo-500' }
];

function renderSlider() {
    const track = document.getElementById('logo-track');
    const duplicate = document.getElementById('logo-track-duplicate');

    const content = universes.map(item => `
        <button class="universe-card group/card relative flex items-center gap-5 px-9 py-5 min-w-70">
            <div class="flex items-center justify-center w-12 h-12 rounded-2xl bg-black/40 border border-white/5 group-hover/card:border-red-600/40 transition-all duration-500">
                <i class="${item.icon} text-2xl ${item.color} group-hover/card:scale-110 transition-transform"></i>
            </div>

            <div class="flex flex-col items-start">
                <span class="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em]">Universe</span>
                <span class="text-[14px] font-bold text-white/90 group-hover/card:text-white transition-colors tracking-tight">
                    ${item.name}
                </span>
            </div>
        </button>
    `).join('');

    track.innerHTML = content;
    duplicate.innerHTML = content;
}

document.addEventListener('DOMContentLoaded', renderSlider);









 // Masterpiece Red Cinema Notification
function showRedNotification(message, isWarning = false) {
    let container = document.getElementById('cinema-notify-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'cinema-notify-container';
        container.style.cssText = 'position: fixed; top: 30px; right: 30px; z-index: 10000; display: flex; flex-direction: column; align-items: flex-end; perspective: 1000px;';
        document.body.appendChild(container);
    }

    // Keyframes for Shake Animation (sirf warning ke liye)
    if (!document.getElementById('notify-animations')) {
        const style = document.createElement('style');
        style.id = 'notify-animations';
        style.innerHTML = `
            @keyframes shake-red {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-8px); }
                75% { transform: translateX(8px); }
            }
        `;
        document.head.appendChild(style);
    }

    const toast = document.createElement('div');
    const accentColor = isWarning ? '#ff3131' : '#ff0000'; // Vibrant Red
    const glowColor = isWarning ? 'rgba(255, 49, 49, 0.4)' : 'rgba(229, 9, 20, 0.4)';

    // High-End Cinematic Style
    toast.style.cssText = `
        position: relative;
        background: rgba(10, 0, 0, 0.95);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        color: white;
        padding: 18px 28px;
        margin-bottom: 15px;
        border-radius: 12px;
        font-family: 'Poppins', 'Segoe UI', sans-serif;
        box-shadow: 0 15px 45px rgba(0,0,0,0.8), 0 0 15px ${glowColor};
        display: flex;
        align-items: center;
        gap: 15px;
        min-width: 340px;
        border: 1px solid rgba(255, 0, 0, 0.2);
        overflow: hidden;
        opacity: 0;
        transform: rotateX(-20deg) translateY(-20px) scale(0.9);
        transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        ${isWarning ? 'animation: shake-red 0.4s ease-in-out;' : ''}
    `;

    toast.innerHTML = `
        <div style="position: absolute; left: 0; top: 0; height: 100%; width: 6px; background: ${accentColor}; box-shadow: 0 0 15px ${accentColor};"></div>
        
        <div style="position: relative; display: flex; align-items: center; justify-content: center;">
            <div style="position: absolute; width: 30px; height: 30px; background: ${accentColor}; filter: blur(15px); opacity: 0.5;"></div>
            <span style="font-size: 20px; z-index: 1;">${isWarning ? '⚠️' : '🎬'}</span>
        </div>

        <div style="flex-grow: 1; z-index: 1;">
            <div style="font-size: 11px; text-transform: uppercase; color: ${accentColor}; font-weight: 800; letter-spacing: 2px; margin-bottom: 4px; display: flex; align-items: center; gap: 5px;">
                <span>${isWarning ? 'Alert' : 'Confirmed'}</span>
                <div style="width: 4px; height: 4px; border-radius: 50%; background: ${accentColor};"></div>
            </div>
            <div style="font-size: 14px; color: #ffffff; font-weight: 400; opacity: 0.95;">${message}</div>
        </div>

        <button style="background: none; border: none; color: #555; cursor: pointer; font-size: 18px; transition: 0.3s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#555'" onclick="this.parentElement.remove()">×</button>
        
        <div id="progress-line" style="position: absolute; bottom: 0; left: 0; height: 3px; width: 100%; background: linear-gradient(90deg, transparent, ${accentColor}, transparent); transform: translateX(-100%); transition: transform 3.5s linear;"></div>
    `;

    container.appendChild(toast);

    // Animations logic
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'rotateX(0deg) translateY(0) scale(1)';
        
        const line = toast.querySelector('#progress-line');
        setTimeout(() => {
            line.style.transform = 'translateX(100%)';
        }, 50);
    }, 100);

    // Auto-remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'scale(0.8) translateY(20px)';
        setTimeout(() => toast.remove(), 600);
    }, 3800);
}

// Fixed Logic
function addToWatchLater(id, title, image, genre) {
    let list = JSON.parse(localStorage.getItem('watchLater')) || [];

    if (list.some(m => m.id === id)) {
        showRedNotification(`"${title}" is already in your gallery`, true);
        return;
    }

    list.push({ id, title, image, genre });
    localStorage.setItem('watchLater', JSON.stringify(list));
    
    showRedNotification(`"${title}" added to watch later`);
}












