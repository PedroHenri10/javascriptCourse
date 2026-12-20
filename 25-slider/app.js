const people = [
  {
    img: 'https://www.course-api.com/images/people/person-3.jpeg',
    name: 'peter doe',
    job: 'product manager',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
  },
  {
    img: 'https://www.course-api.com/images/people/person-1.jpeg',
    name: 'susan doe',
    job: 'developer',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
  },
  {
    img: 'https://www.course-api.com/images/people/person-2.jpeg',
    name: 'emma doe',
    job: 'designer',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
  },
];

const container = document.querySelector('.slide-container');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

container.innerHTML = people.map((person, slideIndex) => {
  const { img, name, job, text } = person;
  let position = 'next';
  if (slideIndex === 0) position = 'active';
  if (slideIndex === people.length - 1) position = 'last';

  return `<article class="slide ${position}">
    <img src="${img}" class="img" alt="${name}" />
    <h4>${name}</h4>
    <p class="title">${job}</p>
    <p class="text">${text}</p>
    <div class="quote-icon"><i class="fas fa-quote-right"></i></div>
  </article>`;
}).join('');

const startSlider = (type) => {
  const active = document.querySelector('.active');
  const last = document.querySelector('.last');
  let next;

  if (type === 'prev') {
    next = last.previousElementSibling || container.lastElementChild;
    active.classList.replace('active', 'next');
    last.classList.replace('last', 'active');
    next.classList.replace('next', 'last');
  } else {
    next = active.nextElementSibling || container.firstElementChild;
    active.classList.replace('active', 'last');
    last.classList.replace('last', 'next');
    next.classList.replace('next', 'active');
  }
};

nextBtn.addEventListener('click', () => startSlider());
prevBtn.addEventListener('click', () => startSlider('prev'));