import (NavLink) from "react-router-dom"

export default function NavBar() {
    return(
        <header className="navbar">
            <div className="logo">
                <img src="/logo.png" alt="WeData" />
            </div>
            <nav>
            <NavLink to="/" end>Meu perfil</NavLink>
            <NavLink to="/outros">Outros perfis</NavLink>
            <button className="config">⚙️</button>
            </nav>
        </header>
    );
}