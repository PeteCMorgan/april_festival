import React, { useEffect, useRef } from 'react'
import './Activities.css'

const activities = [
  {
    title: "Permaculture Workshops",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=800&q=80&auto=format",
    description: "Hands-on introduction to syntropic agriculture and regenerative food systems. Learn about layered planting, food forests, soil regeneration, mulching and water-wise practices."
  },
  {
    title: "Local Food Swap",
    image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80&auto=format",
    description: "A community-led food and seed swap encouraging sharing of surplus produce, strengthening food resilience and reducing waste. Bring what you can, take what you need."
  },
  {
    title: "Bush Regeneration Tours",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80&auto=format",
    description: "Guided tours exploring sub-tropical and coastal vegetation. Focus on native plant identification, weed management, erosion control and caring for bushland adjoining the Royal National Park."
  },
  {
    title: "Creative Workshops",
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80&auto=format",
    description: "Pottery and art workshops facilitated by local artists, offering inclusive, nature-inspired creative experiences for participants of all ages and skill levels."
  },
  {
    title: "Live Local Music",
    image: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=800&q=80&auto=format",
    description: "Simple acoustic performances by local musicians. Unamplified or lightly amplified to ensure minimal noise impact, perfect for our beautiful bushland setting."
  }
]

function Activities() {
  const cardsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    cardsRef.current.forEach(card => {
      if (card) observer.observe(card)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section>
      <h2>Festival Activities</h2>
      <div className="activities-grid">
        {activities.map((activity, index) => (
          <div 
            key={index}
            className="activity-card scroll-reveal"
            ref={el => cardsRef.current[index] = el}
          >
            <img 
              src={activity.image} 
              alt={activity.title} 
              className="activity-image"
              loading="eager"
            />
            <div className="activity-content">
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Activities
