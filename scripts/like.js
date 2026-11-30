const likeHeartArray = document.querySelectorAll('.like-icon');
const likeButtonArray = document.querySelectorAll('.card__like-button');
const iconButtonArray = document.querySelectorAll('.card__icon-button');

iconButtonArray.forEach((iconButton, index) => {
  iconButton.onclick = () =>
    toggleIsLiked(likeHeartArray[index], likeButtonArray[index]);
});

likeButtonArray.forEach((button, index) => {
  button.onclick = () => toggleIsLiked(likeHeartArray[index], button);
});

function toggleIsLiked(heart, button) {
  const isLiked = heart.classList.toggle('is-liked');
  heart.closest('button').setAttribute('aria-pressed', isLiked);
  setButtonText(heart, button);
}

function setButtonText(heart, button) {
  setTimeout(() => {
    button.querySelector('.button__text').textContent =
      heart.classList.contains('is-liked') ? 'Unlike' : 'Like';
  }, 500);
}
