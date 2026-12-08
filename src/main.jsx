import { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';
import Header from './components/Header';
import Card from './components/Card';
import ButtonMsg from './components/ButtonMsg';

const hasla = [
  ['Unik (Roll)', 'Daje chwilową nietykalność na obrażenia, ale zużywa staminkę.'],
  ['Stamina', 'Zielony pasek. Potrzebny do bicia, uników i trzymania tarczy.'],
  ['Parowanie (Parry)', 'Zbija cios w odpowiednim momencie i pozwala zrobić mocny kontratak.'],
  ['Backstab', 'Mocny cios w plecy przeciwnika, jak uda się zajść od tyłu.'],
  ['Ognisko', 'Odnowienie życia i estusów, ale zwykli wrogowie wstają od nowa.'],
  ['Dusze', 'Waluta do ulepszania postaci i broni. Tracisz je po śmierci i możesz podnieść.'],
  ['Człowieczeństwo', 'Pozwala rozpalać ogniska na więcej estusów i przyzywać pomoc.'],
  ['Udźwig (Equip Load)', 'Jak masz za ciężki ekwipunek, to wolniej chodzisz i ciężko robisz uniki.'],
  ['Klatki nietykalności', 'Krótki moment podczas uniku, kiedy cios nie zadaje obrażeń.'],
  ['Ulepszanie broni', 'Zwiększa obrażenia u kowala za pomocą dusz i odłamków tytanitu.'],
  ['Poise', 'Odporność na przerwanie ataku, żeby przeciwnik nie wybijał cię z ciosu.'],
  ['Inwazje', 'Inny gracz może wbić do świata i spróbować cię zabić.']
];

const ciekawostki = [
  'Praise the Sun!',
  'Dark Souls wyreżyserował Hidetaka Miyazaki.',
  'Dusze w grze są jednocześnie walutą i punktami doświadczenia.',
  'Fabułę poznajesz głównie z opisów przedmiotów.',
  'Każda śmierć uczy czegoś nowego o bossie.',
  'Nie poddawaj się, nawet jak umrzesz dziesiąty raz.'
];

const losCiekawostka = ciekawostki[Math.floor(Math.random() * ciekawostki.length)];

function losujKolor() {
  const h = Math.floor(Math.random() * 360);
  return `hsl(${h}, 25%, 12%)`;
}

function App() {
  const [tlo, setTlo] = useState(() => losujKolor());
  const [szukane, setSzukane] = useState('');

  const wyniki = hasla.filter((item) =>
    item[0].toLowerCase().includes(szukane.toLowerCase())
  );

  return (
    <div className="strona" style={{ backgroundColor: tlo }}>
      <div className="lewy">
        <Header tytul="Wiki Dark Souls" podtytul="Postacie, miejsca i ciekawostki z Lordran" />
        <button className="przycisk" onClick={() => setTlo(losujKolor())}>
          Zmień kolor tła
        </button>
        <ButtonMsg />
        <p className="ciekawostka">Ciekawostka dnia: {losCiekawostka}</p>
      </div>

      <div className="prawy">
        <input
          type="text"
          className="szukaj"
          placeholder="Szukaj hasła..."
          value={szukane}
          onChange={(e) => setSzukane(e.target.value)}
        />

        <div className="lista">
          {wyniki.map((el) => (
            <Card key={el[0]} tytul={el[0]} opis={el[1]} />
          ))}
        </div>

        {wyniki.length === 0 && <p>Nic nie znaleziono.</p>}
      </div>
    </div>
  )
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
