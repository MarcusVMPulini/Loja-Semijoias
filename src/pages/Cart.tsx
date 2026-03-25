import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatBRL } from '../lib/format'

export function Cart() {
  const { lines, setQuantity, removeLine, subtotalInCents } = useCart()

  if (lines.length === 0) {
    return (
      <div className="page cart">
        <h1>Carrinho</h1>
        <p>Seu carrinho está vazio.</p>
        <Link to="/" className="btn btn-primary">
          Ver joias
        </Link>
      </div>
    )
  }

  return (
    <div className="page cart">
      <h1>Carrinho</h1>
      <ul className="cart-lines">
        {lines.map(({ product, quantity }) => (
          <li key={product.id} className="cart-line">
            <Link to={`/produto/${product.id}`} className="cart-line__thumb">
              <img src={product.images[0]} alt="" />
            </Link>
            <div className="cart-line__body">
              <Link to={`/produto/${product.id}`} className="cart-line__name">
                {product.name}
              </Link>
              <p className="cart-line__price">{formatBRL(product.priceInCents)}</p>
              <div className="cart-line__qty">
                <label>
                  Qtd:
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(product.id, parseInt(e.target.value, 10) || 1)
                    }
                  />
                </label>
                <button
                  type="button"
                  className="btn-text"
                  onClick={() => removeLine(product.id)}
                >
                  Remover
                </button>
              </div>
            </div>
            <div className="cart-line__sub">
              {formatBRL(product.priceInCents * quantity)}
            </div>
          </li>
        ))}
      </ul>
      <div className="cart-summary">
        <p className="cart-summary__total">
          <strong>Subtotal:</strong> {formatBRL(subtotalInCents)}
        </p>
        <Link to="/checkout" className="btn btn-primary">
          Finalizar pedido
        </Link>
      </div>
    </div>
  )
}
