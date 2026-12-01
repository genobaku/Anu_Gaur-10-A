const setupEl = document.getElementById('setup');
const punchlineEl = document.getElementById('punchline');
const jokeBtn = document.getElementById('jokeBtn');

async function fetchJoke() {
  setupEl.textContent = 'Loading...';
  punchlineEl.textContent = '';

  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    const data = await response.json();
    setupEl.textContent = data.setup;
    punchlineEl.textContent = data.punchline;
  } catch (error) {
    setupEl.textContent = 'Failed to load joke. Please try again.';
    punchlineEl.textContent = '';
  }
}

jokeBtn.addEventListener('click', fetchJoke);
fetchJoke();
