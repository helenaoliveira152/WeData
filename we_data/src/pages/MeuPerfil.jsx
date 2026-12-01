import ProfileCard from "../components/ProfileCard";

const eu = {
  id: 0,
  numero: 0,
  legenda: "Foto do aluno",
  nome: "Nome",
  profissao: "Profissão",
  idade: "Idade",
  descricao: "Descrição",
  foto: "", // ex: "/fotos/eu.png"
};

export default function MeuPerfil() {
  return (
    <section className="painel painel-centro">
      <ProfileCard aluno={eu} grande />
    </section>
  );
}
