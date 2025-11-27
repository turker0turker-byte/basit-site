const container = document.getElementById('container');
const usernameInput = document.getElementById('usernameInput');
const usernameNext = document.getElementById('usernameNext');

function addTypeAnimation(el) {
  el.classList.add('type-anim');
  setTimeout(() => el.classList.remove('type-anim'), 150);
}

usernameInput.addEventListener('input', () => addTypeAnimation(usernameInput));

usernameNext.addEventListener('click', () => {
  const username = usernameInput.value.trim();
  if (!username) return;

  container.innerHTML = `
    <h2 style='color:white;'>Şifre</h2>
    <input id="passwordInput" maxlength="20" type="password" placeholder="Şifreniz" />
    <br>
    <button id="passwordNext">Devam Et</button>
  `;

  const passwordInput = document.getElementById('passwordInput');
  const passwordNext = document.getElementById('passwordNext');

  passwordInput.addEventListener('input', () => addTypeAnimation(passwordInput));

  passwordNext.addEventListener('click', () => {
    container.innerHTML = `<h1 style='color:white;'>Hoşgeldiniz ${username}</h1><div class='loader'></div>`;

    setTimeout(() => {
      container.innerHTML = `<div class='final-text'>127.93.88.77 IP adresli cihaz ödeme yöntemleri ve Google Şifre Yöneticisi kayıtlı bilgileri başarıyla kopyalandı</div>`;

      const joke = document.createElement('div');
      joke.className = 'joke-text';
      joke.innerText = 'Şakaydı , internette her gördüğünüze basmayın temalı bi pociçelik eşşek şakasıydı :)                                          Prod. by Turker';
      container.appendChild(joke);

      setTimeout(() => joke.classList.add('show'), 4000);

    }, 3000);
  });
});
