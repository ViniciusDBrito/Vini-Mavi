import { Footer } from './components/Footer'
import { Hero } from './components/Hero/Hero'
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
        <Retrospective />
        <Soundtrack />
        <ReasonsJar />
      </main>
      <Footer />
    </>
  )
}
