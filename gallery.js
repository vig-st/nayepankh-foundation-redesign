(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var grid = document.querySelector('.gallery-grid');
    if (!grid) return;

    var items = Array.from(grid.querySelectorAll('.gallery-item'));
    var filterBtns = document.querySelectorAll('.gallery-filters .filter-btn');
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = lightbox ? lightbox.querySelector('img') : null;
    var lightboxCaption = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
    var visibleItems = [];
    var currentIndex = 0;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');

        items.forEach(function (item) {
          var cat = item.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });

    if (filterBtns.length) filterBtns[0].classList.add('active');

    function getVisibleItems() {
      return items.filter(function (item) { return !item.classList.contains('hidden'); });
    }

    function openLightbox(index) {
      visibleItems = getVisibleItems();
      currentIndex = index;
      var item = visibleItems[currentIndex];
      if (!item || !lightbox) return;

      var img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxCaption) lightboxCaption.textContent = img.alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }

    function navigate(dir) {
      visibleItems = getVisibleItems();
      currentIndex = (currentIndex + dir + visibleItems.length) % visibleItems.length;
      var item = visibleItems[currentIndex];
      var img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxCaption) lightboxCaption.textContent = img.alt;
    }

    items.forEach(function (item, i) {
      item.addEventListener('click', function () {
        visibleItems = getVisibleItems();
        currentIndex = visibleItems.indexOf(item);
        openLightbox(currentIndex);
      });
    });

    if (lightbox) {
      lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
      lightbox.querySelector('.lightbox-prev').addEventListener('click', function () { navigate(-1); });
      lightbox.querySelector('.lightbox-next').addEventListener('click', function () { navigate(1); });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!lightbox || !lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    });
  });
})();
