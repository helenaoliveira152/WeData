import { useState } from "react";
import { Link } from "react-router-dom";
import { alunos } from "../data/alunos";
import ProfileCard from "../components/ProfileCard";
import SearchBar from "../components/SearchBar";

export default function OutrosPerfis() {
  const [busca, setBusca] = useState("");
  const termo = busca.trim().toLowerCase();
  const soNumero = /^\d+$/.test(termo);

  const filtrados = alunos.filter((a) =>
    soNumero
      ? String(a.numero) === termo
      : a.nome.toLowerCase().includes(termo)
  );

  return (
    <section className="painel painel-outros">
      <div className="painel-topo">
        <Link to="/" className="voltar" aria-label="Voltar">←</Link>
        <h2>Outros perfis</h2>
        <SearchBar valor={busca} aoMudar={setBusca} />
      </div>

      <div className="grade">
        {filtrados.map((aluno) => (
          <ProfileCard key={aluno.id} aluno={aluno} />
        ))}
      </div>
    </section>
  );
}
