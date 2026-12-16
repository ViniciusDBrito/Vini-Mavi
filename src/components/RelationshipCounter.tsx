import { relationshipStartDate, relationshipStartDisplay } from '../data/content'
import { useCountdown } from '../hooks/useCountdown'

const counterUnits = [
  ['ano', 'anos', 'years'],
  ['mês', 'meses', 'months'],
  ['dia', 'dias', 'days'],
  ['hora', 'horas', 'hours'],
  ['minuto', 'minutos', 'minutes'],
  ['segundo', 'segundos', 'seconds'],
] as const

export function RelationshipCounter() {
  const duration = useCountdown(relationshipStartDate, 1_000)

  return (
    <section className="relationship-counter" aria-labelledby="relationship-counter-title">
      <div className="relationship-counter-card">
        <span className="relationship-counter-orbit relationship-counter-orbit--outer" aria-hidden="true" />
        <span className="relationship-counter-orbit relationship-counter-orbit--inner" aria-hidden="true" />
        <p className="relationship-counter-kicker">desde {relationshipStartDisplay}</p>
        <h2 id="relationship-counter-title">O nosso tempo, lado a lado</h2>
        <p className="relationship-counter-intro">Cada segundo é mais um pedacinho da nossa história.</p>
        <div
          className="relationship-counter-grid"
          role="timer"
          aria-label="Tempo de namoro atualizado a cada segundo"
        >
          {counterUnits.map(([singular, plural, key]) => (
            <div className="relationship-counter-unit" key={key}>
              <span className="relationship-counter-value">
                {String(duration[key]).padStart(2, '0')}
              </span>
              <span className="relationship-counter-label">
                {duration[key] === 1 ? singular : plural}
              </span>
            </div>
          ))}
        </div>
        <span className="relationship-counter-heart" aria-hidden="true">♥</span>
      </div>
    </section>
  )
}
