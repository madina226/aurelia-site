import "../../styles/hero.css"

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay" />

      <div className="hero__content">
        <p className="hero__kicker">Private mountain residence</p>

        <h1 className="hero__title">
          A quiet place for long-term living
        </h1>

        <p className="hero__text">
          Modern house surrounded by nature, designed for comfort,
          privacy and slow living experience.
        </p>

        <div className="hero__meta">
          Available for long-term rent
        </div>
      </div>
    </section>
  )
}