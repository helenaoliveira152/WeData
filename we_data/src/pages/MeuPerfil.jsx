import ProfilCard from "../components/ProfilCard";

const eu = { id: 0 , numero: 0, nome: "Nome", foto: ""}
export default function MeuPerfil(){
    return(
        <section className="painel painel-centro">
            <ProfilCard aluno={eu}/>
        </section>
    )
}