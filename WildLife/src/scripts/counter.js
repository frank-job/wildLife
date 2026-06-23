import { navbar } from './main.mjs'
document.body.insertAdjacentHTML("afterbegin", navbar);


const heroLists = [
  {
    image: '/images/birds.jpg',
    title: 'Discover the Wild',
    description: 'Colorful birds soaring across the skies.',
    location: 'Rainforest'
  },
  {
    image: '/images/mountains.jpg',
    title: 'Majestic Peaks',
    description: 'Snow‑capped mountains touching the clouds.',
    location: 'Highlands'
  },
  {
    image: '/images/dear.jpg',
    title: 'Wildlife Wonders',
    description: 'Lions, elephants, and giraffes roaming free.',
    location: 'Savannah'
  },
  {
    image: '/images/waterfall.jpg',
    title: 'Nature’s Flow',
    description: 'Rivers and waterfalls bringing life to the land.',
    location: 'Nile Region'
  },
  {
    image: '/images/sunshine.jpg',
    title: 'Free the cool ',
    description: 'Free the coolness of African Sunshine From Anywhere.',
    location: 'East African Sunshine'
  },
  {
    image: '/images/lion.jpg',
    title: 'Majestic Lions',
    description: 'Witness the king of the jungle in its natural habitat.',
    location: 'Serengeti'
  }
];


let currentSlide = 0;

// 2. The function to update the screen (Your code + fixes)
function updateHero() {
  const list = heroLists[currentSlide];
  const heroSection = document.getElementById("hero-section");
  
  if (!heroSection) return;

  heroSection.innerHTML = `
    <div class="hero-content" style="background-image: url('${list.image}')">
        <div class="overlay">
            <h1>${list.title}</h1>
            <p>${list.description}</p>
            <span class="location">📍 ${list.location}</span>
            <div class="nav-buttons">
                <button onclick="prevSlide()">Previous</button>
                <button onclick="nextSlide()">Next</button>
                 <p class="classic-p">Your Vist start now u are welcome to the Pearl of Africa </p>
            </div>
           
        </div>
    </div>
  `;
}

// 3. Functions to change slides
window.nextSlide = function() {
  currentSlide = (currentSlide + 1) % heroLists.length;
  updateHero();
};

window.prevSlide = function() {
  currentSlide = (currentSlide - 1 + heroLists.length) % heroLists.length;
  updateHero();
};

// 4. Start the slider when the page loads
updateHero();

// Optional: Change slide automatically every 5 seconds
setInterval(nextSlide, 9000);





// nav
document.getElementById("ham-btn").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("navshow");
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-links").classList.remove("navshow");
  });
});

async function loadBackendGreeting() {
  const apiResponseEl = document.getElementById('api-response');
  if (!apiResponseEl) return;

  apiResponseEl.textContent = 'Loading backend response...';

  try {
    const response = await fetch('/api/hello');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    apiResponseEl.textContent = `Backend says: ${data.message}`;
  } catch (error) {
    apiResponseEl.textContent = `Backend error: ${error.message}`;
  }
}

loadBackendGreeting();

// Fetch and render animals
async function loadAnimals() {
  const listEl = document.getElementById('animals-list');
  if (!listEl) return;
  listEl.textContent = 'Loading animals...';

  try {
    const res = await fetch('/api/animals');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    const animals = payload.animals || [];
    if (!animals.length) {
      listEl.textContent = 'No animals found.';
      return;
    }

    listEl.innerHTML = animals.map(a => `
      <div class="animal-card">
        <strong>${a.name}</strong>
        <p>${a.location} — ${a.info}</p>
      </div>
    `).join('');
  } catch (err) {
    listEl.textContent = `Failed to load animals: ${err.message}`;
  }
}

loadAnimals();