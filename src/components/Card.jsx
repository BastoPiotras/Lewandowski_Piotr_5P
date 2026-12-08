function Card({ tytul, opis }) {
  return (
    <div className="karta">
      <h2>{tytul}</h2>
      <p>{opis}</p>
    </div>
  );
}

export default Card;