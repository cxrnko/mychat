// У всех пар в каждой задаче одна и та же сумма.
function warmup(section) {
  const problems = [
    {sum: 7, product: 12, pairs: [[1,6], [3,4], [2,5]]},
    {sum: 9, product: 14, pairs: [[3,6], [4,5], [2,7]]},
    {sum: 8, product: 15, pairs: [[3,5], [2,6], [1,7]]},
    {sum: 11, product: 24, pairs: [[4,7], [3,8], [5,6]]}
  ];
  let index = 0;
  const prompt = section.querySelector('#prompt');
  const choices = section.querySelector('.choices');
  const feedback = section.querySelector('.feedback');
  const next = section.querySelector('.next');

  function render() {
    const {sum, product, pairs} = problems[index];
    prompt.innerHTML = 'Какие два числа в&nbsp;сумме дают <strong>' + sum +
      '</strong>, а&nbsp;при умножении — <strong>' + product + '</strong>?';
    feedback.textContent = '';
    next.hidden = true;
    choices.replaceChildren();
    for (const [a, b] of pairs) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = a + ' и ' + b;
      button.addEventListener('click', () => {
        for (const option of choices.children) option.removeAttribute('data-result');
        const right = a * b === product;
        const result = right ? 'right' : 'wrong';
        button.dataset.result = feedback.dataset.result = result;
        feedback.textContent = right
          ? 'Верно! ' + a + ' + ' + b + ' = ' + sum + ', а ' + a + ' · ' + b + ' = ' + product + '.'
          : 'Сумма верная, но ' + a + ' · ' + b + ' = ' + (a * b) + '. Попробуй ещё раз.';
        next.hidden = !right;
      });
      choices.append(button);
    }
    choices.hidden = false;
  }
  next.addEventListener('click', () => {
    index = (index + 1) % problems.length;
    render();
    choices.firstElementChild.focus();
  });
  render();
}

function walkthrough(section) {
  const methods = section.querySelector('.methods');
  const buttons = Array.from(methods.children);
  const pages = Array.from(section.querySelectorAll('.step'));
  const pager = section.querySelector('.pager');
  const counter = section.querySelector('.counter');
  let current = 0;

  function setPage(index) {
    current = (index + pages.length) % pages.length;
    pages.forEach((page, n) => {
      page.hidden = n !== current;
      buttons[n].setAttribute('aria-pressed', String(n === current));
    });
    counter.textContent = (current + 1) + ' / ' + pages.length;
  }
  function fromHash() {
    const index = pages.findIndex(page => page.id === location.hash.slice(1));
    setPage(index < 0 ? 0 : index);
  }
  function change(index) {
    setPage(index);
    // Внутри чужого сайта браузер иногда запрещает изменение адреса.
    if (window === window.top && location.protocol !== 'file:') {
      history.replaceState(null, '', '#' + pages[current].id);
    }
  }
  buttons.forEach((button, n) => button.addEventListener('click', () => change(n)));
  section.querySelector('.prev').addEventListener('click', () => change(current - 1));
  section.querySelector('.forward').addEventListener('click', () => change(current + 1));
  window.addEventListener('hashchange', fromHash);
  fromHash();
  methods.hidden = pager.hidden = false;
}

document.querySelectorAll('.warmup').forEach(warmup);
document.querySelectorAll('.walkthrough').forEach(walkthrough);
