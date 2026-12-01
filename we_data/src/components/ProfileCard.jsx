import { useState } from "react";

function FotoVazia() {
  return (
    <svg className="icone-foto" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="46" cy="34" r="17" fill="#fff" />
      <path d="M16 84c0-18 13-30 30-30s30 12 30 30z" fill="#fff" />
      <circle cx="74" cy="72" r="14" fill="#fff" stroke="#9db8b0" strokeWidth="3" />
      <path d="M74 65v14M67 72h14" stroke="#9db8b0" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function Coracao() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="#f08ba3"
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      />
    </svg>
  );
}

export default function ProfileCard({ aluno, grande = false }) {
  const [curtidas, setCurtidas] = useState(0);

  return (
    <div className={grande ? "card card--grande" : "card"}>
      <div className="card-foto">
        {!grande && <span className="card-numero">{aluno.numero}</span>}
        {aluno.foto ? <img src={aluno.foto} alt={aluno.nome} /> : <FotoVazia />}
      </div>

      <div className="card-nome">{aluno.legenda ?? aluno.nome}</div>

      {grande && (
        <p className="card-info">
          {aluno.nome} - {aluno.profissao} - {aluno.idade} - {aluno.descricao}
        </p>
      )}

      <div className="card-curtidas">
        <span>{curtidas}</span>
        <button onClick={() => setCurtidas(curtidas + 1)} aria-label="Curtir">
          <Coracao />
        </button>
      </div>
    </div>
  );
}
