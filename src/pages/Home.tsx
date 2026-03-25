import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { formatBRL } from '../lib/format'

export function Home() {
  return (
    <div className="page home">
      <section className="hero-block">
        <h1>Semijoias com elegância</h1>
        <p className="hero-block__sub">
          Peças selecionadas para brilhar no dia a dia. Clique em uma joia para ver
          detalhes e fotos.
        </p>
      </section>

      <ul className="product-grid">
        {products.map((p) => (
          <li key={p.id}>
            <Link to={`/produto/${p.id}`} className="product-card">
              <div className="product-card__img-wrap">
                <img
                  src={p.images[0]}
                  alt=""
                  className="product-card__img"
                  loading="lazy"
                />
              </div>
              <h2 className="product-card__title">{p.name}</h2>
              <p className="product-card__short">{p.shortDescription}</p>
              <span className="product-card__price">{formatBRL(p.priceInCents)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
