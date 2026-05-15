import Header from './components/Header'
import Hero from './components/Hero'
import ServiceTypes from './components/ServiceTypes'
import Flow from './components/Flow'
import Notes from './components/Notes'
import CtaSection from './components/CtaSection'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <ServiceTypes />
        <Flow />
        <Notes />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
