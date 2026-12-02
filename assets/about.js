const portraitCard = document.querySelector('.founder-card');
if (portraitCard && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  portraitCard.animate(
    [{ opacity: 0.5, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
    { duration: 480, easing: 'ease-out' }
  );
}
