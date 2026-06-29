function switchPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
}

function likeProject(button) {
  if (button.classList.contains('liked')) {
    button.classList.remove('liked');
    button.innerText = '⭐';
  } else {
    button.classList.add('liked');
    button.innerText = '✅';
  }
}

