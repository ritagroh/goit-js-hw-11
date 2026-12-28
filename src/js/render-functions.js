'use strict';
import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

const lightbox = GLightbox({ selector: '.gallery-link' });

export function createGallery(images) {
  const markup = images
    .map(image => {
      return `
      <li class="gallery-item">
      <a class="gallery-link" href="${image.largeImageURL}" data-description="${image.tags}"
      >
      <img
      class="gallery-image"
      src="${image.webformatURL}"
      alt="${image.tags}"
      />
      </a>
      <div class="info">
      <p class="info-item">
      Likes
      <span>${image.likes}</span>
      </p>
      <p class="info-item">
      Views
      <span>${image.views}</span>
      </p>
      <p class="info-item">
      Comments
      <span>${image.comments}</span>
      </p>
      <p class="info-item">
      Downloads
      <span>${image.downloads}</span>
      </p>
      </div>
      </li>
      `;
    })
    .join('');
  gallery.innerHTML = markup;
  lightbox.reload();
}
export function clearGallery() {
  gallery.innerHTML = '';
}
export function showLoader() {
  loader.classList.remove('is-hidden');
}
export function hideLoader() {
  loader.classList.add('is-hidden');
}
