/* =========================================
   STILL REPEATING - Zine Interactivity JS
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
  initTimeline();
  initBandToggles();
  initGalleryFilters();
  initSubscribeForm();
});

/* 1. Era Timeline Switcher */
function initTimeline() {
  const timelineBtns = document.querySelectorAll('.timelineBtn');
  const timelineCards = document.querySelectorAll('.timelineOutput');

  const eraCardMap = {
    bayArea: 'timelineBayArea',
    soCal: 'timelineSoCal',
    newYork: 'timelineNewYork',
    breakout: 'timelineBreakout'
  };

  timelineBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedEra = btn.dataset.era;
      const targetId = eraCardMap[selectedEra];

      timelineBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      timelineCards.forEach((card) => {
        card.style.display = card.id === targetId ? 'block' : 'none';
      });
    });
  });
}

/* 2. Band Profile "READ MORE +" Toggles */
function initBandToggles() {
  const detailBtns = document.querySelectorAll('.bandDetailBtn');

  detailBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const bandKey = btn.dataset.band;
      const extraPanel = document.getElementById(`extra${bandKey}`);

      if (!extraPanel) return;

      const isHidden =
        extraPanel.style.display === 'none' ||
        getComputedStyle(extraPanel).display === 'none';

      if (isHidden) {
        extraPanel.style.display = 'block';
        btn.textContent = 'SHOW LESS -';
      } else {
        extraPanel.style.display = 'none';
        btn.textContent = 'READ MORE +';
      }
    });
  });
}

/* 3. Photocopied Gallery Scene Filter */
function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.filterBtn');
  const galleryItems = document.querySelectorAll('.galleryItem');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedFilter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach((item) => {
        const itemScene = item.dataset.scene;
        if (selectedFilter === 'all' || itemScene === selectedFilter) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* 4. Mailing List Form Handler */
function initSubscribeForm() {
  const form = document.getElementById('distroForm');
  const emailInput = document.getElementById('readerEmail');
  const feedback = document.getElementById('formFeedback');

  if (!form || !emailInput || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailValue = emailInput.value.trim();
    if (!emailValue) {
      feedback.textContent = '[!] Please enter a valid email address.';
      return;
    }

    feedback.textContent = `[OK] Added ${emailValue} to the Issue #02 distro list!`;
    form.reset();
  });
}