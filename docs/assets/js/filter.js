const buttons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');
const emptyMessage = document.querySelector('.empty-message');

function applyFilter(selected) {
  const filter = selected.dataset.filter;
  let visible = 0;

  buttons.forEach(button => {
    const isSelected = button === selected;
    button.classList.toggle('active', isSelected);
    button.setAttribute('aria-pressed', isSelected);
  });

  cards.forEach(card => {
    const matches = filter === 'all' || card.dataset.semester === filter;
    card.classList.toggle('hidden', !matches);
    if (matches) visible += 1;
  });

  emptyMessage.classList.toggle('hidden', visible > 0);
}

buttons.forEach(button => button.addEventListener('click', () => applyFilter(button)));
