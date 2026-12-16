import { Footer } from './components/Footer'
import { FinalMessage } from './components/FinalMessage'
import { Hero } from './components/Hero/Hero'
import { RelationshipCounter } from './components/RelationshipCounter'
import { ReasonsJar } from './components/ReasonsJar'
import { Retrospective } from './components/Retrospective'
import { Soundtrack } from './components/Soundtrack'
import { Timeline } from './components/Timeline/Timeline'
import './styles.css'

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <Timeline />
        <Soundtrack />
        <Retrospective />
        <ReasonsJar />
        <FinalMessage />
        <RelationshipCounter />
      </main>
      <Footer />
    </>
  )
}
