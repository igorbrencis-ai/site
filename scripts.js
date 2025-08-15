// Реакции и комментарии (для главной страницы)
const reactions = {
  like: Number(localStorage.getItem('like')) || 0,
  thumb: Number(localStorage.getItem('thumb')) || 0,
  fire: Number(localStorage.getItem('fire')) || 0,
  laugh: Number(localStorage.getItem('laugh')) || 0,
  wow: Number(localStorage.getItem('wow')) || 0,
};

window.onload = function() {
  // Для главной страницы: отобразить лайки и комментарии
  for (const key in reactions) {
    const el = document.getElementById(key + "Count");
    if(el) el.textContent = reactions[key];
  }

  const savedComments = JSON.parse(localStorage.getItem('comments')) || [];
  const commentList = document.getElementById('commentList');
  if(commentList) {
    savedComments.forEach(text => {
      const newComment = document.createElement('div');
      newComment.className = 'comment';
      newComment.textContent = text;
      commentList.appendChild(newComment);
    });
  }
};

// Лайки и комментарии (главная страница)
function addReaction(type) {
  if(!(type in reactions)) return;
  reactions[type]++;
  const el = document.getElementById(type + "Count");
  if(el) el.textContent = reactions[type];
  localStorage.setItem(type, reactions[type]);
}

function addComment() {
  const input = document.getElementById("commentInput");
  if(!input) return;
  const commentText = input.value.trim();
  if (commentText) {
    const newComment = document.createElement("div");
    newComment.className = "comment";
    newComment.textContent = "Вы: " + commentText;

    const commentList = document.getElementById("commentList");
    commentList.appendChild(newComment);

    const allComments = [...commentList.querySelectorAll('.comment')]
      .map(c => c.textContent);
    localStorage.setItem('comments', JSON.stringify(allComments));

    input.value = "";
  }
}

// Функция для сохранения email (контакты)
function saveEmail() {
  const input = document.getElementById("emailInput");
  const message = document.getElementById("emailMessage");
  if(!input || !message) return;

  const email = input.value.trim();
  if(validateEmail(email)) {
    localStorage.setItem('userEmail', email);
    message.textContent = "Спасибо! Ваш email сохранён.";
    message.style.color = "#6a0dad";
    input.value = "";
  } else {
    message.textContent = "Пожалуйста, введите корректный email.";
    message.style.color = "red";
  }
}

function validateEmail(email) {
  // Простая проверка email через регулярное выражение
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}
