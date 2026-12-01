const searchForm = document.getElementById('searchForm');
const countryInput = document.getElementById('countryInput');
const results = document.getElementById('results');

async function searchUniversities(country) {
  results.innerHTML = '<p>Loading universities...</p>';

  try {
    const url = 'https://universities.hipolabs.com/search?country=' + encodeURIComponent(country);
    const response = await fetch(url);
    const data = await response.json();
    const list = data.slice(0, 20);

    if (list.length === 0) {
      results.innerHTML = '<p>No universities found.</p>';
      return;
    }

    results.innerHTML = '';

    for (let i = 0; i < list.length; i++) {
      const uni = list[i];
      const div = document.createElement('div');
      div.className = 'university-item';

      const title = document.createElement('h3');
      title.textContent = uni.name;

      const state = document.createElement('p');
      state.textContent = uni['state-province'] || country;

      const link = document.createElement('a');
      link.href = uni.web_pages[0];
      link.target = '_blank';
      link.textContent = uni.web_pages[0];

      div.appendChild(title);
      div.appendChild(state);
      div.appendChild(link);
      results.appendChild(div);
    }
  } catch (error) {
    results.innerHTML = '<p>Error loading universities. Please try again.</p>';
  }
}

searchForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const country = countryInput.value.trim();
  if (country !== '') {
    searchUniversities(country);
  }
});

searchUniversities('India');
