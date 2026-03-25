import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../data/products'
import { useCart } from '../context/CartContext'
import { formatBRL } from '../lib/format'

export function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const product = id ? getProductById(id) : undefined
  const { addItem } = useCart()
  const [photoIndex, setPhotoIndex] = useState(0)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="page">
        <p>Peça não encontrada.</p>
        <Link to="/">Voltar à loja</Link>
      </div>
    )
  }

  const item = product
  const mainImage = item.images[photoIndex] ?? item.images[0]

  function handleAddToCart() {
    addItem(item, 1)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="page product-detail">
      <Link to="/" className="back-link">
        ← Voltar às joias
      </Link>

      <div className="product-detail__grid">
        <div className="product-detail__gallery">
          <div className="product-detail__main">
            <img
              src={mainImage}
              alt={item.name}
              className="product-detail__main-img"
            />
          </div>
          {item.images.length > 1 && (
            <div className="product-detail__thumbs">
              {item.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={
                    i === photoIndex
                      ? 'product-detail__thumb is-active'
                      : 'product-detail__thumb'
                  }
                  onClick={() => setPhotoIndex(i)}
                  aria-label={`Foto ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-detail__info">
          <h1>{item.name}</h1>
          <p className="product-detail__price">{formatBRL(item.priceInCents)}</p>
          {item.material && (
            <p className="product-detail__material">
              <strong>Material:</strong> {item.material}
            </p>
          )}
          <div className="product-detail__desc">
            {item.description.split('\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleAddToCart}
          >
            {added ? 'Adicionado ao carrinho!' : 'Adicionar ao carrinho'}
          </button>
          <p className="product-detail__hint">
            <Link to="/carrinho">Ver carrinho</Link> ou{' '}
            <Link to="/checkout">finalizar pedido</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}
