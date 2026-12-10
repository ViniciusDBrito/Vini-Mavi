import { MAVI_NAME, VINI_NAME } from '../data/content'

export function Footer() {
  return (
    <footer className="site-footer">
      <p>Feito com amor por {VINI_NAME} para {MAVI_NAME}</p>
      <span className="pulse-heart" aria-label="com amor">♥</span>
    </footer>
  )
}
