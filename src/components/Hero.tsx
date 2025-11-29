import Button from './Button'

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-copy">
          <span className="hero-eyebrow">Programa signature 2025</span>
          <h1>
            Pulsa tu creatividad, diseña espacios con <span>propósito</span>
          </h1>
          <p>
            En Aura Academy reunimos a diseñadores, artesanos y expertos
            sensoriales para ayudarte a transformar ambientes cotidianos en
            experiencias memorables. Guiamos tu proceso creativo con mentorías
            personalizadas y proyectos reales.
          </p>
          <div className="hero-actions">
            <Button variant="primary">Explorar programas</Button>
            <Button variant="ghost">Conoce la comunidad</Button>
          </div>
        </div>
        <div className="hero-media">
          <div className="hero-image-card">
            <img src="/Img.png" alt="Arreglo floral sobre mesa de madera" loading="lazy" />
          </div>
          <div className="hero-note">
            <p>
              “Elegir colores que respiren calma es el primer paso para un
              diseño consciente.”
            </p>
            <span>Valentina Mora · Mentora principal</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
