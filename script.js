// Click a photo to enlarge it. Without JavaScript the links still open the image.
(function () {
  var viewer = document.getElementById('viewer');
  var big = document.getElementById('viewer-img');
  if (!viewer || typeof viewer.showModal !== 'function') return;

  document.querySelectorAll('a.zoom').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      big.src = link.getAttribute('href');
      big.alt = link.querySelector('img').alt;
      viewer.showModal();
    });
  });

  viewer.addEventListener('click', function (event) {
    if (event.target === viewer || event.target === big) viewer.close();
  });
  viewer.addEventListener('close', function () { big.removeAttribute('src'); });
})();
