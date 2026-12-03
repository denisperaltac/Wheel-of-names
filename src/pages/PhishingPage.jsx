import { useEffect, useState } from 'react';

const formatClock = () => {
  const now = new Date();
  return `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
};

// /v2: broma para quien entra a cualquier link que le pasan
const PhishingPage = () => {
  const [clock, setClock] = useState(formatClock);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setClock(formatClock()), 10_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!modalOpen) return () => {};
    const onKey = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  return (
    <div className="wheel-page phishing-page">
      <div className="wheel-page__header-left">
        <h1 className="wheel-page__title">DREAM TEAM DAILY</h1>
      </div>

      <div className="wheel-page__layout">
        <main className="phishing-page__card">
          <p className="phishing-page__lead">
            Apa... ¿Así que entrando a cualquier link que te comparten?
          </p>
          <p className="phishing-page__text">
            Esto podría ser un phising amigo, me parece que no estás lo suficientemente hungry.
          </p>
          <img className="phishing-page__img" src="/adios_vaquero.jpg" alt="Adiós vaquero" />
          <p className="phishing-page__small">Por suerte esto no sale en phising hub</p>
          <button
            type="button"
            className="phishing-page__btn"
            onClick={() => setModalOpen(true)}
          >
            Ir a la rueda
          </button>
        </main>
      </div>

      {modalOpen && (
        <div
          className="winner-modal__overlay"
          onClick={() => setModalOpen(false)}
          role="presentation"
        >
          <div
            className="winner-modal__box phishing-page__modal"
            role="dialog"
            aria-modal="true"
            aria-label="Phising"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="winner-modal__name">¿Sigues haciendo click en el phising?</p>
            <img
              className="phishing-page__img phishing-page__img--modal"
              src="/usted_no_aprende.jpg"
              alt="Usted no aprende, verdad"
            />
            <div className="winner-modal__actions">
              <button
                type="button"
                className="winner-modal__btn winner-modal__btn--info"
                onClick={() => setModalOpen(false)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      <span className="wheel-page__clock">{clock}</span>
    </div>
  );
};

export { PhishingPage };
