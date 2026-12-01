export default function SearchBar({valor, aoMudar}){
    return(
        <input 
        className="busca"
        type="text"
        placeholder="Busca perfil..."
        value={valor}
        onChange={(e) => aoMudar (e.target.value)}
        />
    );
}