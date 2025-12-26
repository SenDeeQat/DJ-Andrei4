document.addEventListener('DOMContentLoaded', () => {
  const popup = document.getElementById('popup');
  const closeBtn = document.getElementById('closePopup');
  const music = document.getElementById('bg-music');
  const photo = document.querySelector('.photo');

  closeBtn.addEventListener('click', () => {
    popup.classList.add('hidden');
    music.volume = 0.3;
    music.play();
  });

  photo.addEventListener('click', () => {
    if (music.paused) {
      music.play();
    } else {
      music.pause();
    }
  });
});
