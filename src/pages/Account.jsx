import { useState } from 'react';
import { Link } from 'react-router-dom';
import style from './Account.module.css';

function Account() {
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setSubmittedEmail(String(formData.get('email')).trim());
  }

  function toggleAccountMode() {
    setSubmittedEmail('');
    setIsCreatingAccount((currentMode) => !currentMode);
  }

  return (
    <main className={style.page}>
      <section className={style.card} aria-labelledby="account-title">
        <div className={style.brandMark} aria-hidden="true">bb</div>
        <h2 id="account-title">{isCreatingAccount ? 'Hesap oluşturun' : 'Hesabınıza giriş yapın'}</h2>
        <p className={style.intro}>
          {isCreatingAccount
            ? 'Alışverişinizi kolaylaştırmak için hesabınızı oluşturun.'
            : 'Siparişlerinizi ve favorilerinizi tek bir yerde görün.'}
        </p>

        {submittedEmail ? (
          <div className={style.success} role="status">
            {isCreatingAccount ? 'Hesap oluşturuldu:' : 'Giriş başarılı:'}{' '}
            <strong>{submittedEmail}</strong>. Uyarı: Bu sayfa demodur, gerçek bir hesap veya oturum oluşturmaz!
          </div>
        ) : (
          <form className={style.form} onSubmit={handleSubmit}>
            <label htmlFor="account-email">E-posta adresi</label>
            <input
              id="account-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="ornek@eposta.com"
              required
            />

            <label htmlFor="account-password">Şifre</label>
            <input
              id="account-password"
              name="password"
              type="password"
              autoComplete={isCreatingAccount ? 'new-password' : 'current-password'}
              placeholder="Şifrenizi girin"
              required
            />

            <button type="submit">{isCreatingAccount ? 'Hesap Oluştur' : 'Giriş Yap'}</button>
          </form>
        )}

        <p className={style.disclaimer}>Demo ekranıdır; bilgileriniz kaydedilmez ve doğrulanmaz.</p>
        <button className={style.modeToggle} type="button" onClick={toggleAccountMode}>
          {isCreatingAccount ? 'Zaten hesabınız var mı? Giriş yap' : 'Hesabınız yok mu? Hesap oluştur'}
        </button>
        <Link className={style.backLink} to="/">Alışverişe devam et</Link>
      </section>
    </main>
  );
}

export default Account;