import { useState } from "react";

export default function ProfilCard( { aluno }){
    const [curtidas, setCurtidas] = useState(0);

    return(
        <div className="card">
            <div className="card-foto">
                <span className="card-numero">{aluno.numero}</span>
                {aluno.foto ?(
                    <img src={aluno.foto} alt={aluno.nome} />
                ) : (
                    <div className="foto-vazia">+</div>
                )}
            </div>

            <div className="card-nome">{aluno.nome}</div>

            <div className="card-curtidas">
                <span>{curtidas}</span>
                <button onClick={() => setCurtidas(curtidas + 1)}>❤️</button>
            </div>
        </div>
    )
}