import { useState } from 'react'
import { Link } from 'react-router-dom'
import { STORE_NAME } from '../config'
import { useCart } from '../context/CartContext'
import { formatBRL } from '../lib/format'
import { whatsappUrl } from '../lib/whatsapp'
import {
  isValidCPF,
  isValidBrazilCell,
  isValidEmail,
  onlyDigits,
} from '../lib/validation'

const MONTHS = [
  { value: '01', label: 'Janeiro' },
  { value: '02', label: 'Fevereiro' },
  { value: '03', label: 'Março' },
  { value: '04', label: 'Abril' },
  { value: '05', label: 'Maio' },
  { value: '06', label: 'Junho' },
  { value: '07', label: 'Julho' },
  { value: '08', label: 'Agosto' },
  { value: '09', label: 'Setembro' },
  { value: '10', label: 'Outubro' },
  { value: '11', label: 'Novembro' },
  { value: '12', label: 'Dezembro' },
]

export function Checkout() {
  const { lines, subtotalInCents, clear } = useCart()
  const [nome, setNome] = useState('')
  const [cpf, setCpf] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [dia, setDia] = useState('')
  const [mes, setMes] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  if (lines.length === 0 && !done) {
    return (
      <div className="page checkout">
        <h1>Finalizar pedido</h1>
        <p>Não há itens no carrinho.</p>
        <Link to="/">Ver joias</Link>
      </div>
    )
  }

  function buildOrderMessage(): string {
    const itemsText = lines
      .map(
        (l) =>
          `• ${l.quantity}x ${l.product.name} — ${formatBRL(l.product.priceInCents * l.quantity)}`,
      )
      .join('\n')

    const nasc = dia && mes ? `${dia}/${mes}` : '(não informado)'

    return [
      `Olá! Gostaria de finalizar um pedido no site ${STORE_NAME}.`,
      '',
      '*Dados do cliente:*',
      `Nome: ${nome.trim()}`,
      `CPF: ${onlyDigits(cpf)}`,
      `E-mail: ${email.trim()}`,
      `Telefone (DDD): ${onlyDigits(telefone)}`,
      `Data de nascimento (dia/mês): ${nasc}`,
      '',
      '*Itens:*',
      itemsText,
      '',
      `*Total:* ${formatBRL(subtotalInCents)}`,
    ].join('\n')
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!nome.trim() || nome.trim().length < 3) {
      setError('Informe seu nome completo.')
      return
    }
    if (!isValidCPF(cpf)) {
      setError('CPF inválido.')
      return
    }
    if (!isValidEmail(email)) {
      setError('E-mail inválido.')
      return
    }
    if (!isValidBrazilCell(telefone)) {
      setError('Telefone celular inválido. Use DDD + 9 dígitos (ex.: 11999998888).')
      return
    }
    const d = parseInt(dia, 10)
    if (!dia || d < 1 || d > 31) {
      setError('Informe o dia de nascimento (1 a 31).')
      return
    }
    if (!mes) {
      setError('Selecione o mês de nascimento.')
      return
    }

    const url = whatsappUrl(buildOrderMessage())
    clear()
    setDone(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  if (done) {
    return (
      <div className="page checkout checkout--success">
        <h1>Pedido enviado</h1>
        <p>
          Abrimos o WhatsApp com o resumo do seu pedido. Se não abrir, verifique o
          bloqueio de pop-ups.
        </p>
        <Link to="/" className="btn btn-primary">
          Voltar à loja
        </Link>
      </div>
    )
  }

  return (
    <div className="page checkout">
      <Link to="/carrinho" className="back-link">
        ← Voltar ao carrinho
      </Link>
      <h1>Finalizar pedido</h1>
      <p className="checkout__intro">
        Preencha seus dados. Ao concluir, você será direcionado ao WhatsApp com o
        resumo do pedido.
      </p>

      <div className="checkout__grid">
        <form className="checkout__form" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span>Nome completo</span>
            <input
              type="text"
              name="nome"
              autoComplete="name"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </label>

          <label className="field">
            <span>CPF</span>
            <input
              type="text"
              name="cpf"
              inputMode="numeric"
              autoComplete="off"
              placeholder="000.000.000-00"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
            />
          </label>

          <label className="field">
            <span>E-mail</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="exemplo@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="field">
            <span>Telefone com DDD (celular)</span>
            <input
              type="tel"
              name="telefone"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="11999998888"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
            />
          </label>

          <fieldset className="field field--birth">
            <legend>Data de nascimento (dia e mês)</legend>
            <div className="field--birth__row">
              <label>
                <span className="sr-only">Dia</span>
                <input
                  type="number"
                  name="dia"
                  min={1}
                  max={31}
                  placeholder="Dia"
                  value={dia}
                  onChange={(e) => setDia(e.target.value)}
                />
              </label>
              <label className="field--birth__month">
                <span className="sr-only">Mês</span>
                <select
                  name="mes"
                  value={mes}
                  onChange={(e) => setMes(e.target.value)}
                >
                  <option value="">Mês</option>
                  {MONTHS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </fieldset>

          {error && <p className="form-error" role="alert">
            {error}
          </p>}

          <button type="submit" className="btn btn-primary btn-block">
            Enviar pedido pelo WhatsApp
          </button>
        </form>

        <aside className="checkout__summary">
          <h2>Resumo</h2>
          <ul>
            {lines.map(({ product, quantity }) => (
              <li key={product.id}>
                {quantity}× {product.name} —{' '}
                {formatBRL(product.priceInCents * quantity)}
              </li>
            ))}
          </ul>
          <p className="checkout__total">
            <strong>Total: {formatBRL(subtotalInCents)}</strong>
          </p>
        </aside>
      </div>
    </div>
  )
}
