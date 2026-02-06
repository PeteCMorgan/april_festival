import React from 'react'
import Header from './components/Header'
import Welcome from './components/Welcome'
import Activities from './components/Activities'
import Benefits from './components/Benefits'
import Location from './components/Location'
import Safety from './components/Safety'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <div className="divider"></div>
      <div className="container">
        <Welcome />
        <Activities />
        <Benefits />
        <Location />
        <Safety />
      </div>
      <Footer />
    </div>
  )
}

export default App
