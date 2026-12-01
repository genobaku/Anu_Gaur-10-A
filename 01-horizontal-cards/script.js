const cardsRow = document.getElementById('cardsRow');

const topics = [
  { num: '01', title: 'HTML', text: 'Structure web pages using semantic tags and elements.', color: 'color-1' },
  { num: '02', title: 'CSS', text: 'Style layouts, colors, fonts, and responsive designs.', color: 'color-2' },
  { num: '03', title: 'JavaScript', text: 'Add interactive logic and dynamic behavior to pages.', color: 'color-3' },
  { num: '04', title: 'DOM', text: 'Create, update, and remove HTML elements dynamically.', color: 'color-4' },
  { num: '05', title: 'Node.js', text: 'Run JavaScript on the server side for backend code.', color: 'color-5' },
  { num: '06', title: 'Express', text: 'Build web servers, routes, and REST APIs easily.', color: 'color-6' },
  { num: '07', title: 'EJS', text: 'Render dynamic HTML pages using server templates.', color: 'color-7' },
  { num: '08', title: 'REST API', text: 'Handle GET, POST, PUT, and DELETE HTTP requests.', color: 'color-8' },
  { num: '09', title: 'React', text: 'Build reusable UI components and manage app state.', color: 'color-9' },
  { num: '10', title: 'Git', text: 'Track file changes and push projects to GitHub.', color: 'color-10' }
];

for (let i = 0; i < topics.length; i++) {
  const item = topics[i];
  const card = document.createElement('div');
  card.className = 'card';

  const banner = document.createElement('div');
  banner.className = 'card-banner ' + item.color;
  banner.textContent = item.num;

  const body = document.createElement('div');
  body.className = 'card-body';

  const heading = document.createElement('h3');
  heading.textContent = item.title;

  const para = document.createElement('p');
  para.textContent = item.text;

  body.appendChild(heading);
  body.appendChild(para);
  card.appendChild(banner);
  card.appendChild(body);
  cardsRow.appendChild(card);
}
