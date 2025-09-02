const thumbnails = document.querySelectorAll('.thumb');

const preview = document.getElementById('previewImage');

thumbnails.forEach(img => {
  img.addEventListener('click', () => {
    preview.src = img.src;
  });
});
