import type { SoundtrackTrack, TimelineEvent } from '../types'

export const VINI_NAME = 'Vini'
export const MAVI_NAME = 'Mavi'

export const relationshipStartDate = '2021-06-12T12:00:00'

export const heroContent = {
  subtitle: 'Duas vidas, tantos encontros bonitos e uma história que ainda está começando.',
}

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'encontro',
    date: '12 jun 2021',
    title: 'O primeiro encontro',
    description: 'Um café, muitas risadas e a sensação boa de que a conversa podia durar para sempre.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    alt: 'Mesa aconchegante de um café à luz do fim de tarde',
  },
  {
    id: 'beijo',
    date: '26 jun 2021',
    title: 'O primeiro beijo',
    description: 'Aquele instante em que o mundo ficou quietinho só para nós dois.',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
    alt: 'Casal caminhando de mãos dadas em um parque',
  },
  {
    id: 'viagem',
    date: '18 set 2021',
    title: 'Nossa primeira viagem',
    description: 'Uma mala meio bagunçada, paisagens novas e lembranças para guardar.',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80',
    alt: 'Lago cercado por montanhas durante uma viagem',
  },
  {
    id: 'namoro',
    date: '12 dez 2021',
    title: 'O nosso sim',
    description: 'O pedido mais doce e o começo oficial de um capítulo lindo.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    alt: 'Flores e decoração de uma celebração romântica',
  },
  {
    id: 'rotina',
    date: '20 ago 2022',
    title: 'Pequenas aventuras',
    description: 'Descobrimos que até os dias comuns ficam especiais quando estamos juntos.',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
    alt: 'Flores coloridas em um jardim ensolarado',
  },
  {
    id: 'hoje',
    date: 'Hoje',
    title: 'E ainda escolhemos nós',
    description: 'Com carinho, parceria e espaço para todos os sonhos que vêm pela frente.',
    image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80',
    alt: 'Casal abraçado em um momento carinhoso',
  },
]

export const soundtrackTracks: SoundtrackTrack[] = [
  {
    id: 'carefree',
    title: 'Carefree',
    artist: 'Kevin MacLeod · Incompetech · CC BY 4.0',
    audioUrl: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Carefree.mp3',
    duration: 205,
  },
  {
    id: 'monkeys-spinning-monkeys',
    title: 'Monkeys Spinning Monkeys',
    artist: 'Kevin MacLeod · Incompetech · CC BY 4.0',
    audioUrl: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Monkeys%20Spinning%20Monkeys.mp3',
    duration: 125,
  },
]

export const fallingPetalsEnabled = true
