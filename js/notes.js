const search = document.querySelector('#search');
const year = document.querySelector('#year');
const results = document.querySelector('#results');
const normalize = text => text.toLowerCase().replace(/[\s-]/g, '');

function filterCourses() {
  const query = normalize(search.value);
  let count = 0;
  for (const card of document.querySelectorAll('.year-card')) {
    const matchesYear = !year.value || card.querySelector('.year-title').textContent.trim() === year.value;
    for (const course of card.querySelectorAll('.course')) {
      const name = course.querySelector('.course__name').textContent;
      course.hidden = !matchesYear || !normalize(name).includes(query);
      if (!course.hidden) count++;
    }
    for (const semester of card.querySelectorAll('.semester')) {
      semester.hidden = !semester.querySelector('.course:not([hidden])');
    }
    card.hidden = !card.querySelector('.semester:not([hidden])');
  }
  results.textContent = count ? count + (count === 1 ? ' course' : ' courses') :
    'No matching courses. Try a different code or reset the filters.';
}

search.addEventListener('input', filterCourses);
year.addEventListener('change', filterCourses);
document.querySelector('#reset').addEventListener('click', () => {
  search.value = '';
  year.value = '';
  filterCourses();
  search.focus();
});
document.querySelector('.filters').hidden = false;
filterCourses();
