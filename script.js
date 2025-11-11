const gift = document.getElementById('gift');

function toggle(open) {
  const willOpen = typeof open === 'boolean' ? open : !gift.classList.contains('open');
  gift.classList.toggle('open', willOpen);
  gift.setAttribute('aria-pressed', String(willOpen));

  // 작은 딜레이로 빼빼로 막대 순차 등장
  const sticks = gift.querySelectorAll('.stick');
  sticks.forEach((s, i) => {
    if (willOpen) {
      s.style.transitionDelay = (i * 60) + 'ms';
    } else {
      s.style.transitionDelay = ((sticks.length - i) * 30) + 'ms';
    }
  });
}

gift.addEventListener('click', () => toggle());
gift.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggle();
  }
});
