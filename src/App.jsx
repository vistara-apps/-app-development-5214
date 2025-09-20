import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import News from './components/News'
import Players from './components/Players'
import Events from './components/Events'
import FanFeed from './components/FanFeed'
import Sponsors from './components/Sponsors'
import Join from './components/Join'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main>
        <Hero />
        <News />
        <Players />
        <Events />
        <FanFeed />
        <Sponsors />
        <Join />
      </main>
      <Footer />
    </div>
  )
}

export default App