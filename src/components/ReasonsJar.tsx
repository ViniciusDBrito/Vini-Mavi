import { useState } from 'react'

const reasons = [
  'Porque você é a minha baby baby do birulaibe laby.',
  'Porque até os momentos simples ficam especiais ao seu lado.',
  'Porque você me escuta com carinho e atenção.',
  'Porque seu abraço é um dos meus lugares favoritos.',
  'Porque você faz a vida parecer mais bonita.',
  'Porque posso ser eu mesmo quando estou com você.',
  'Porque seu jeito transforma a rotina em lembrança boa.',
  'Porque você acredita nos meus sonhos e me incentiva.',
  'Porque seu carinho aparece nos pequenos detalhes.',
  'Porque dividir a vida com você é sempre uma aventura.',
  'Porque você sabe me fazer rir até nos dias difíceis.',
  'Porque cada conversa com você me aproxima ainda mais.',
  'Porque seu olhar sempre me lembra do que importa.',
  'Porque estar com você faz qualquer lugar parecer casa.',
  'Porque sua presença é um presente que escolho todos os dias.',
  'Porque você torna os planos de amanhã ainda mais bonitos.',
  'Porque sua companhia deixa tudo mais leve.',
  'Porque ao seu lado sempre encontro um motivo para agradecer.',
]

export function ReasonsJar() {
  const [currentReason, setCurrentReason] = useState<string | null>(null)

  const drawReason = () => {
    const availableReasons = reasons.filter((reason) => reason !== currentReason)
    const nextReason = availableReasons[Math.floor(Math.random() * availableReasons.length)]
    setCurrentReason(nextReason)
  }

  return (
    <section id="motivos" className="reasons-section" aria-labelledby="reasons-title">
      <div className="reasons-content">
        <p className="reasons-kicker">um bilhetinho por vez</p>
        <h2 id="reasons-title">Pote de Motivos</h2>
        <p className="reasons-intro">Clique no pote para sortear um motivo pelo qual eu te amo</p>
        <button className="reasons-button" type="button" onClick={drawReason}>
          <span aria-hidden="true">✦</span>
          Puxar um motivo
        </button>
        <p className="reasons-result" aria-live="polite" aria-atomic="true">
          {currentReason}
        </p>
      </div>
    </section>
  )
}
