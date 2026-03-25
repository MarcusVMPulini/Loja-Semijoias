import { Link, Outlet } from 'react-router-dom'
import { STORE_NAME } from '../config'
import { useCart } from '../context/CartContext'
import { WhatsAppFloat } from './WhatsAppFloat'

export function Layout() {
  const { itemCount } = useCart()

  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="logo">
          {STORE_NAME}
        </Link>
        <nav className="nav">
          <Link to="/carrinho" className="nav-cart">
            Carrinho
            {itemCount > 0 && (
              <span className="badge" aria-label={`${itemCount} itens`}>
                {itemCount}
              </span>
            )}
          </Link>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} {STORE_NAME}</p>
      </footer>
      <WhatsAppFloat />
    </div>
  )
}
