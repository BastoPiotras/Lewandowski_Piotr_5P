export default function SearchBox({ value, onChange }) {
  return (
    <div className="mb-4">
      <label htmlFor="search" className="form-label search-label">
        Szukaj w archiwum
      </label>
      <input
        id="search"
        type="text"
        className="form-control form-control-lg search-input"
        placeholder="Wpisz hasło, np. Solaire"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
