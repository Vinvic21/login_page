
  let qrInstance = null;

  function doLogin() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
      const inputs = document.querySelectorAll('input');
      inputs.forEach(inp => {
        if (!inp.value.trim()) {
          inp.style.borderColor = '#c84b2f';
          setTimeout(() => inp.style.borderColor = '', 1200);
        }
      });
      return;
    }

    const loginPage = document.getElementById('login-page');
    const qrPage = document.getElementById('qr-page');

    loginPage.style.opacity = '0';
    loginPage.style.transform = 'translateY(-20px)';

    setTimeout(() => {
      loginPage.classList.add('hidden');
      qrPage.classList.remove('hidden');
      qrPage.style.opacity = '0';
      qrPage.style.transform = 'translateY(24px)';

      const initials = email.split('@')[0].slice(0, 2).toUpperCase();
      document.getElementById('user-display').innerHTML = `
        <div class="user-badge">
          <div class="user-avatar">${initials}</div>
          ${email}
        </div>
      `;

      generateQR(email);

      requestAnimationFrame(() => {
        qrPage.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
        qrPage.style.opacity = '1';
        qrPage.style.transform = 'translateY(0)';
      });
    }, 300);
  }

  function generateQR(email) {
    const container = document.getElementById('qrcode');
    container.innerHTML = '';

    const payload = JSON.stringify({
      user: email,
      session: Math.random().toString(36).slice(2, 10).toUpperCase(),
      ts: new Date().toISOString()
    });

    qrInstance = new QRCode(container, {
      text: payload,
      width: 168,
      height: 168,
      colorDark: '#0f0e0c',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  }

  function goBack() {
    const loginPage = document.getElementById('login-page');
    const qrPage = document.getElementById('qr-page');

    qrPage.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    qrPage.style.opacity = '0';
    qrPage.style.transform = 'translateY(20px)';

    setTimeout(() => {
      qrPage.classList.add('hidden');
      document.getElementById('email').value = '';
      document.getElementById('password').value = '';

      loginPage.classList.remove('hidden');
      loginPage.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      loginPage.style.opacity = '1';
      loginPage.style.transform = 'translateY(0)';
    }, 300);
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !document.getElementById('login-page').classList.contains('hidden')) {
      doLogin();
    }
  });