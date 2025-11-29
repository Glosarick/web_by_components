const navLinks = ['Inicio', 'Programas', 'Eventos', 'Mentores', 'Blog']

const Header = () => {
  return (
    <header className="site-header">
      <div className="container header-container">
        <div className="brand">
          <span className="brand-mark">aura</span>
          <span className="brand-name">Academy</span>
        </div>
        <nav className="main-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="nav-cta" href="#">
          Inscríbete
        </a>
      </div>
    </header>
  )
}

export default Header
