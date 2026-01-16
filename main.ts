 "use strict";

// Interfaces for Type Safety
interface HeroSlide {
    title: string;
    poster: string;
    description: string;
    genre: string;
    year: string | number;
    duration: string;
    gradient?: string;
}

interface MovieCard {
    title: string;
    poster: string;
    description: string;
    subtitle?: string;
    genre: string;
    duration: string;
}

interface MoviesData {
    heroSlides: HeroSlide[];
    movieCards: MovieCard[];
}

// Global State
let moviesData: MoviesData | null = null;
let currentSlide: number = 0;
let totalSlides: number = 0;
let autoSlideInterval: number | undefined;

// Navbar HTML template
const navbarHTML: string = `
<nav class="relative z-10 flex items-center justify-between px-8 py-6">
    <div class="flex items-center space-x-2">
        <span class="text-2xl font-bold">
            <span class="text-white"><span class="text-red-500">Q</span>uick</span><span class="text-white">Show</span>
        </span>
    </div>

    <div class="hidden md:flex items-center space-x-1 bg-gray-800/50 backdrop-blur-md rounded-full px-2 py-2">
        <a href="#" class="px-6 py-2 rounded-full bg-gray-700 text-white font-medium transition">Home</a>
        <a href="#" class="px-6 py-2 rounded-full text-gray-300 hover:text-white hover:bg-gray-700/50 transition">Movies</a>
        <a href="#" class="px-6 py-2 rounded-full text-gray-300 hover:text-white hover:bg-gray-700/50 transition">Theaters</a>
        <a href="#" class="px-6 py-2 rounded-full text-gray-300 hover:text-white hover:bg-gray-700/50 transition">Releases</a>
    </div>

    <div class="flex items-center gap-3 md:gap-5">
        <div class="flex items-center bg-zinc-800/40 border border-white/5 rounded-xl p-1 shadow-inner">
            <div class="relative group">
                <button class="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-red-500 hover:bg-zinc-900/60 rounded-lg transition-all duration-300">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>
                <div class="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-zinc-900 text-[9px] text-white font-bold rounded border border-white/10 opacity-0 group-hover:opacity-100 group-hover:-bottom-12 transition-all pointer-events-none uppercase tracking-tighter shadow-2xl z-50">
                    Search
                </div>
            </div>

            <div class="relative group">
                <button class="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-red-500 hover:bg-zinc-900/60 rounded-lg transition-all duration-300">
                    <i class="ri-time-line text-xl"></i>
                </button>
                <div class="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-zinc-900 text-[9px] text-white font-bold rounded border border-white/10 opacity-0 group-hover:opacity-100 group-hover:-bottom-12 transition-all pointer-events-none uppercase tracking-tighter shadow-2xl z-50">
                    Recent
                </div>
            </div>

            <div class="relative group">
                <button class="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-red-500 hover:bg-zinc-900/60 rounded-lg transition-all duration-300">
                    <i class="ri-coupon-line text-xl"></i>
                </button>
                <div class="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-zinc-900 text-[9px] text-white font-bold rounded border border-white/10 opacity-0 group-hover:opacity-100 group-hover:-bottom-12 transition-all pointer-events-none uppercase tracking-tighter shadow-2xl z-50">
                    Offers
                </div>
            </div>
        </div>

        <button class="group relative px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.2)] hover:shadow-[0_0_25px_rgba(220,38,38,0.4)] active:scale-95 overflow-hidden">
            <span class="relative z-10">Login</span>
            <div class="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shine"></div>
        </button>
    </div>
</nav>
`;

// Helper function to safely get DOM elements
const getElementById = (id: string): HTMLElement => {
    const el: HTMLElement | null = document.getElementById(id);
    if (!el)
        throw new Error(`Element with ID "${id}" not found.`);
    return el;
};

// Load data from JSON file
async function loadMoviesData(): Promise<void> {
    try {
        const response = await fetch('movies.json');
        if (!response.ok) {
            throw new Error('Failed to load movies data');
        }
        moviesData = (await response.json()) as MoviesData;
        totalSlides = moviesData.heroSlides.length;
        
        // Hide loading state
        const loadingState = getElementById('loading-state');
        loadingState.style.display = 'none';
        
        // Initialize after data is loaded
        createHeroSlides();
        initializeSlider();
        initializeMovieCards();
    }
    catch (error) {
        console.error('Error loading movies data:', error);
        showLoadingError();
    }
}

// Show loading error
function showLoadingError(): void {
    const loadingState = getElementById('loading-state');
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
function createHeroSlides(): void {
    if (!moviesData)
        return;
    const container = getElementById('slides-container');
    container.innerHTML = '';
    moviesData.heroSlides.forEach((movie: HeroSlide, index: number) => {
        const slide = document.createElement('div');
        slide.id = `slide-${index}`;
        slide.className = `slide absolute inset-0 slide-transition ${index === 0 ? 'opacity-100' : 'opacity-0'}`;
        slide.style.backgroundImage = `linear-gradient(to right, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2)), url('${movie.poster}')`;
        slide.style.backgroundSize = 'cover';
        slide.style.backgroundPosition = 'center';
        
        // Fix for potentially undefined gradient
        const gradientClass: string = movie.gradient || 'from-red-600 to-red-500';
        slide.innerHTML = `
      ${navbarHTML}
      
      <div class="relative z-10 px-8 md:px-16 lg:px-24 mt-20 max-w-4xl">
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

        <button class="group flex items-center space-x-3 px-8 py-4 bg-gradient-to-r ${gradientClass} hover:from-red-600 rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-lg">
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
function initializeSlider(): void {
    createIndicators();
    updateSlide();
    startAutoSlide();
    
    // Event listeners
    const prevBtn = getElementById('prevSlide');
    const nextBtn = getElementById('nextSlide');
    
    // FIXED: Wrapped in arrow function to match EventListener signature
    prevBtn.addEventListener('click', () => previousSlide());
    nextBtn.addEventListener('click', () => nextSlide());
    
    // Keyboard navigation
    document.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'ArrowLeft') {
            previousSlide();
        }
        else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
}

// Create slide indicators (dots)
function createIndicators(): void {
    const slideIndicators = getElementById('slideIndicators');
    slideIndicators.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = i === currentSlide
            ? 'w-3 h-3 rounded-full bg-red-500 transition-all duration-300 w-8'
            : 'w-3 h-3 rounded-full bg-white/50 hover:bg-white/80 transition-all duration-300';
        dot.setAttribute('data-slide', i.toString());
        dot.addEventListener('click', (e: Event) => {
            const target = e.currentTarget as HTMLButtonElement;
            const slideIndex: number = parseInt(target.getAttribute('data-slide') || '0');
            goToSlide(slideIndex);
        });
        slideIndicators.appendChild(dot);
    }
}

// Update slide display
function updateSlide(): void {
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
function updateIndicators(): void {
    const slideIndicators = getElementById('slideIndicators');
    // FIXED: Explicitly type the NodeList
    const dots: NodeListOf<HTMLButtonElement> = slideIndicators.querySelectorAll('button');
    dots.forEach((dot: HTMLButtonElement, i: number) => {
        if (i === currentSlide) {
            dot.className = 'w-3 h-3 rounded-full bg-red-500 transition-all duration-300 w-8';
        }
        else {
            dot.className = 'w-3 h-3 rounded-full bg-white/50 hover:bg-white/80 transition-all duration-300';
        }
    });
}

// Navigation functions
function goToSlide(index: number): void {
    currentSlide = index;
    updateSlide();
    resetAutoSlide();
}

function previousSlide(): void {
    currentSlide = currentSlide === 0 ? totalSlides - 1 : currentSlide - 1;
    updateSlide();
    resetAutoSlide();
}

function nextSlide(): void {
    currentSlide = currentSlide === totalSlides - 1 ? 0 : currentSlide + 1;
    updateSlide();
}

function startAutoSlide(): void {
    autoSlideInterval = window.setInterval(() => {
        nextSlide();
    }, 5000);
}

function resetAutoSlide(): void {
    // FIXED: Explicit check for 'number' to satisfy strict null checks
    if (typeof autoSlideInterval === 'number') {
        clearInterval(autoSlideInterval);
    }
    startAutoSlide();
}

// Initialize movie cards section
function initializeMovieCards(): void {
    const slider = getElementById('slider');
    if (!moviesData)
        return;
    
    // Hide loading state
    const cardsLoading = document.getElementById('cards-loading');
    if (cardsLoading) {
        cardsLoading.remove();
    }
    
    // Create cards from JSON data
    moviesData.movieCards.forEach((movie: MovieCard) => {
        const card = createMovieCard(movie);
        slider.appendChild(card);
    });
    
    // Initialize carousel
    initializeCarousel();
}

// Create movie card element
function createMovieCard(movie: MovieCard): HTMLElement {
    const card = document.createElement('div');
    card.className = 'movie-card shine-effect shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] aspect-2/3 relative rounded-2xl overflow-hidden group/card bg-gray-900 border border-white/5 shadow-2xl transition-all duration-500 hover:border-red-600/50';
    card.innerHTML = `
    <img src="${movie.poster}" alt="${movie.title} Poster"
      class="w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110 group-hover/card:blur-[2px]">

    <div class="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-0 group-hover/card:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
      <div class="title-anim opacity-0 mb-2">
        <span class="text-red-600 text-[10px] font-bold uppercase tracking-widest">${movie.subtitle || ''}</span>
        <h3 class="text-white text-2xl font-black uppercase italic leading-none">${movie.title}</h3>
      </div>
      <div class="genre-anim opacity-0 mb-4 text-xs font-medium text-gray-400">
        ${movie.genre} • ${movie.duration}
      </div>
      <div class="desc-anim opacity-0 mb-6">
        <p class="text-gray-400 text-xs leading-relaxed line-clamp-2">${movie.description}</p>
      </div>

      <div class="space-y-3">
        <button class="btn-anim-1 opacity-0 w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 active:scale-95 glow-red">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
          Watch Trailer
        </button>
        <button class="btn-anim-2 opacity-0 w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 backdrop-blur-md">
          🎟️ Book Tickets
        </button>
      </div>
    </div>
  `;
    return card;
}

// Initialize carousel functionality
function initializeCarousel(): void {
    const slider = getElementById('slider');
    const dotsContainer = getElementById('dots');
    const prevBtn = getElementById('prev');
    const nextBtn = getElementById('next');
    
    let currentIndex: number = 0;
    const cards: HTMLCollection = slider.children;
    
    function getVisibleCount(): number {
        if (window.innerWidth >= 1024)
            return 4;
        if (window.innerWidth >= 640)
            return 2;
        return 1;
    }
    
    function createDots(): void {
        dotsContainer.innerHTML = '';
        const visibleCards: number = getVisibleCount();
        // Ensure total pages doesn't go below 1
        const totalPages: number = Math.max(1, Math.ceil(cards.length - visibleCards + 1));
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
    
    function updateSlider(): void {
        const visibleCards: number = getVisibleCount();
        const moveDistance: number = currentIndex * (100 / visibleCards);
        slider.style.transform = `translateX(-${moveDistance}%)`;
        
        const dots: HTMLCollection = dotsContainer.children;
        Array.from(dots).forEach((dot: Element, i: number) => {
            const button = dot as HTMLButtonElement;
            if (i === currentIndex) {
                button.classList.add('w-8', 'bg-red-600');
                button.classList.remove('w-2', 'bg-gray-700');
            }
            else {
                button.classList.remove('w-8', 'bg-red-600');
                button.classList.add('w-2', 'bg-gray-700');
            }
        });
    }
    
    nextBtn.addEventListener('click', () => {
        const visibleCards: number = getVisibleCount();
        const totalPages: number = Math.max(1, Math.ceil(cards.length - visibleCards + 1));
        currentIndex = (currentIndex + 1) % totalPages;
        updateSlider();
    });
    
    prevBtn.addEventListener('click', () => {
        const visibleCards: number = getVisibleCount();
        const totalPages: number = Math.max(1, Math.ceil(cards.length - visibleCards + 1));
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

// Header animation
function initializeHeaderAnimation(): void {
    const headerObserver = new IntersectionObserver((entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
            if (entry.isIntersecting) {
                // FIXED: Cast target to HTMLElement to access classList safely
                const target = entry.target as HTMLElement;
                target.classList.remove('opacity-0', 'translate-x-[-20px]');
                target.classList.add('opacity-100', 'translate-x-0');
                
                const scrollLine = document.getElementById('scroll-line-refined');
                const subText = document.getElementById('sub-text');
                if (scrollLine)
                    scrollLine.style.width = '100%';
                if (subText) {
                    subText.classList.remove('translate-y-full');
                    subText.classList.add('translate-y-0');
                }
            }
        });
    }, { threshold: 0.3 });
    
    const header = document.getElementById('section-header');
    if (header) {
        headerObserver.observe(header);
    }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    loadMoviesData();
    initializeHeaderAnimation();
});

// Fallback for older browsers
window.addEventListener('load', () => {
    if (!moviesData) {
        loadMoviesData();
    }
});

// Keyboard Navigation
document.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
        scrollCarousel('left');
    } else if (e.key === 'ArrowRight') {
        scrollCarousel('right');
    }
});

(document.getElementById('play-button') as HTMLElement).addEventListener('click', function () {
    const iframe: HTMLIFrameElement = document.createElement('iframe');
    iframe.src = 'https://www.youtube.com/embed/WpW36ldAqnM?autoplay=1';
    iframe.width = '100%';
    iframe.height = '100%';
    iframe.frameBorder = '0';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    const player = document.getElementById('player') as HTMLElement;
    player.innerHTML = '';
    player.appendChild(iframe);
});

// Function for scrolling carousel
function scrollCarousel(direction: string): void {
    const carousel = document.getElementById('main-carousel') as HTMLElement;
    const scrollAmount: number = 600;

    if (direction === 'left') {
        carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

// Make carousel responsive on mobile by allowing touch scroll
document.addEventListener('DOMContentLoaded', function () {
    const carousel = document.getElementById('main-carousel') as HTMLElement;
    if (carousel) {
        carousel.style.cursor = 'grab';

        let isDown: boolean = false;
        let startX: number;
        let scrollLeft: number;

        carousel.addEventListener('mousedown', (e: MouseEvent) => {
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

        carousel.addEventListener('mousemove', (e: MouseEvent) => {
            if (!isDown) return;
            e.preventDefault();
            const x: number = e.pageX - carousel.offsetLeft;
            const walk: number = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });

        // Touch events for mobile
        carousel.addEventListener('touchstart', (e: TouchEvent) => {
            startX = e.touches[0].pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('touchmove', (e: TouchEvent) => {
            e.preventDefault();
            const x: number = e.touches[0].pageX - carousel.offsetLeft;
            const walk: number = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });
    }
});