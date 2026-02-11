// Mock movie data (local state)
// Updated mock data with reliable images
const movieData = {
    trending: [
        { id: 1, title: 'The Matrix', poster: 'https://picsum.photos/300/450?random=1', rating: 8.7, desc: 'A computer hacker learns from mysterious rebels about the true nature of his reality.' },
        { id: 2, title: 'Inception', poster: 'https://picsum.photos/300/450?random=2', rating: 8.8, desc: 'A thief who steals corporate secrets through dream-sharing technology.' },
        { id: 3, title: 'Interstellar', poster: 'https://picsum.photos/300/450?random=3', rating: 8.6, desc: 'A team of explorers travel through a wormhole in space.' },
        { id: 4, title: 'Dune', poster: 'https://picsum.photos/300/450?random=4', rating: 8.3, desc: 'A noble family becomes embroiled in a war for control over the galaxy.' },
        { id: 5, title: 'Oppenheimer', poster: 'https://picsum.photos/300/450?random=5', rating: 8.4, desc: 'The story of American scientist J. Robert Oppenheimer.' }
    ],
    action: [
        { id: 6, title: 'John Wick', poster: 'https://picsum.photos/300/450?random=6', rating: 8.2, desc: 'An ex-hit-man comes out of retirement to seek revenge.' },
        { id: 7, title: 'Mission Impossible', poster: 'https://picsum.photos/300/450?random=7', rating: 7.9, desc: 'Ethan Hunt and team chase a shadowy figure.' }
    ],
    comedy: [
        { id: 8, title: 'The Hangover', poster: 'https://picsum.photos/300/450?random=8', rating: 7.7, desc: 'Three groomsmen lose the bridegroom in Las Vegas.' },
        { id: 9, title: 'Superbad', poster: 'https://picsum.photos/300/450?random=9', rating: 7.6, desc: 'Two co-dependent high school juniors navigate life.' }
    ]
};


// DOM elements
const movieRows = document.querySelectorAll('.movie-row');
const modal = document.getElementById('movieModal');
let selectedMovie = null;

// Render movie rows
function renderMovies() {
    movieRows.forEach(row => {
        const rowType = row.dataset.row;
        const movies = movieData[rowType];
        const grid = row.querySelector('.movie-grid');
        
        grid.innerHTML = movies.map(movie => `
            <div class="movie-card" onclick="openModal(${movie.id})">
                <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
                <div class="movie-overlay">
                    <div class="movie-title">${movie.title}</div>
                </div>
            </div>
        `).join('');
    });
}

// Modal functions
function openModal(movieId) {
    const movie = Object.values(movieData).flat().find(m => m.id === movieId);
    if (!movie) return;
    
    selectedMovie = movie;
    document.querySelector('.modal-poster').style.backgroundImage = `url(${movie.poster})`;
    document.querySelector('.modal-title').textContent = movie.title;
    document.querySelector('.rating').textContent = movie.rating;
    document.querySelector('.modal-description').textContent = movie.desc;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 100);
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderMovies();
});
