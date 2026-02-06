import React from 'react'
import './Benefits.css'

const benefits = [
  "Strengthens social connection and community bonds",
  "Provides accessible environmental education",
  "Supports local artists and musicians",
  "Encourages sustainable food production and sharing",
  "Fosters long-term stewardship of local landscapes",
  "Celebrates our connection to Dharawal Country"
]

function Benefits() {
  return (
    <section>
      <div className="benefits">
        <h2>Community Benefit</h2>
        <ul className="benefits-list">
          {benefits.map((benefit, index) => (
            <li key={index}>{benefit}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Benefits
