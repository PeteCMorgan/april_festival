import React from 'react'
import './Location.css'

function Location() {
  return (
    <section>
      <div className="location">
        <h2>Location & Setting</h2>
        <div className="location-content">
          <div className="location-info">
            <h3>The Lookout, Otford</h3>
            <p><strong>Address:</strong> 40 Lady Wakehurst Drive, Otford</p>
            <p>
              Nestled on the edge of the magnificent Royal National Park on Dharawal Country, our venue offers a unique bushland setting that celebrates the natural beauty of coastal Wollongong. The property borders sub-tropical and coastal vegetation communities, providing the perfect backdrop for our festival of sustainability and connection to Country.
            </p>
            <p>
              Easily accessible for all Wollongong residents, with a special welcome to those from coastal communities. The site offers a peaceful, inspiring environment where learning and creativity flourish.
            </p>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=800&q=80&auto=format" 
            alt="Coastal landscape" 
            className="location-image"
            loading="eager"
          />
        </div>
      </div>
    </section>
  )
}

export default Location
