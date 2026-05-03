import "../../styles/features.css"

export default function Features() {
  return (
    <section className="features">
      <div className="features__container">

        <p className="features__kicker">Key advantages</p>

        <h2 className="features__title">
          Everything you need for long-term comfort
        </h2>

        <div className="features__grid">

          <div className="feature">
            <h3>Complete privacy</h3>
            <p>
              The house is fully isolated from neighbors and surrounded by nature.
            </p>
          </div>

          <div className="feature">
            <h3>Modern architecture</h3>
            <p>
              Minimalist design with natural materials and large panoramic windows.
            </p>
          </div>

          <div className="feature">
            <h3>Long-term stay</h3>
            <p>
              Designed for comfortable living, not short-term tourist stays.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}