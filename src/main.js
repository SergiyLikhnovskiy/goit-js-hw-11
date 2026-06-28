import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api';
import {
  clearGallery,
  createGallery,
  hideLoader,
  refs,
  showLoader,
} from './js/render-functions';

refs.formEl.addEventListener('submit', event => {
  event.preventDefault();
  const userInput = event.currentTarget.elements['search-text'].value.trim();
  if (userInput === '') {
    iziToast.error({
      message: 'error',
    });
    return;
  }

  clearGallery();
  showLoader();

  getImagesByQuery(userInput)
    .then(data => {
      if (data.hits.length === 0) {
        iziToast.warning({
          message:
            'Sorry, there are no images matching your search query. Please try again!',
          position: 'topRight',
        });
        return;
      }
      createGallery(data.hits);
    })
    .catch(error => {
      iziToast.error({
        title: 'Error',
      });
    })
    .finally(() => {
      hideLoader();
      refs.formEl.reset();
    });
});
