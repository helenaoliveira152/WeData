export default function SearchBar({ valor, aoMudar }) {
  return (
    <label className="busca">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        <circle cx="11" cy="11" r="7" />
        <path d="M16.5 16.5L21 21" />
      </svg>
      <input
        type="text"
        placeholder="Buscar por nome ou número..."
        value={valor}
        onChange={(e) => aoMudar(e.target.value)}
      />
    </label>
  );
}
