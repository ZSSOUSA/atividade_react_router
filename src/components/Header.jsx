import { Link } from 'react-router-dom';

const Header = () => {

    return (
        <header className="header">
            <h1 className="logo">Rotas e Componentes em React</h1>
            <nav className="nav">
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/contato">Contato</Link></li>
                    <li><Link to="/sobre">Sobre</Link></li>
                    <li><Link to="/login">Login</Link></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;