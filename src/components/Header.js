import './Header.css';

function Header(){
    return(
        <header className="header">
            <a className="logo">Spotik</a>
            <button className="login-btn">Войти</button>
        </header>
    );
}

export default Header;