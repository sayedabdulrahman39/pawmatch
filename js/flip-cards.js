/* ==========================================================================
   PUPMANCE - 3D FLIP CARD ACCESSIBILITY & CLICK TOGGLE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const flipCards = document.querySelectorAll('.flip-card, .team-card');

  flipCards.forEach(card => {
    // Add click event for mobile or keyboard accessibility
    card.addEventListener('click', (e) => {
      // Prevent flipping if user clicked a direct social link or CTA button inside the card back
      if (e.target.closest('a') || e.target.closest('button')) {
        return;
      }
      card.classList.toggle('flipped');
      
      if (window.showToast && card.classList.contains('flipped')) {
        const name = card.querySelector('.flip-card-name, .team-name')?.innerText || 'Profile';
        window.showToast(`Flipped to see ${name}'s bio!`, '✨');
      }
    });

    // Keyboard navigation (Enter / Space to flip)
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('flipped');
      }
    });
  });
});
