import { useState } from 'react';

function ButtonMsg() {
  const [imie, setImie] = useState(() => localStorage.getItem('imie') || '');

  function klik() {
    const wpisane = prompt('Jak masz na imię?');
    if (wpisane) {
      localStorage.setItem('imie', wpisane);
      setImie(wpisane);
    }
  }

  return (
    <div className="powitanie">
      <button className="przycisk" onClick={klik}>
        Przedstaw się
      </button>
      {imie && <p>Witaj ponownie, {imie}!</p>}
    </div>
  );
}

export default ButtonMsg;