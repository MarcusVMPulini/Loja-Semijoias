/** Remove não-dígitos */
export function onlyDigits(s: string): string {
  return s.replace(/\D/g, '')
}

/** CPF com 11 dígitos e dígitos verificadores válidos */
export function isValidCPF(cpf: string): boolean {
  const d = onlyDigits(cpf)
  if (d.length !== 11) return false
  if (/^(\d)\1{10}$/.test(d)) return false

  let sum = 0
  for (let i = 0; i < 9; i++) sum += parseInt(d[i], 10) * (10 - i)
  let mod = (sum * 10) % 11
  if (mod === 10 || mod === 11) mod = 0
  if (mod !== parseInt(d[9], 10)) return false

  sum = 0
  for (let i = 0; i < 10; i++) sum += parseInt(d[i], 10) * (11 - i)
  mod = (sum * 10) % 11
  if (mod === 10 || mod === 11) mod = 0
  return mod === parseInt(d[10], 10)
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

/** Celular BR: DDD + 9 dígitos (9 + 8 dígitos) */
export function isValidBrazilCell(phone: string): boolean {
  const d = onlyDigits(phone)
  return d.length === 11 && d[2] === '9'
}
