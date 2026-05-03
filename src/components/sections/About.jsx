import "../../styles/about.css"

export default function About() {
  return (
    <section className="about">
      <div className="about__container">
        <p className="about__kicker">About the residence</p>

        <h2 className="about__title">
          Designed for long-term quiet living
        </h2>

        <p className="about__text">
          This house is created for people who value silence, space and nature.
          It is not a hotel or a short stay rental — it is a private environment
          for stable, long-term living with full comfort and privacy.
        </p>

        <p className="about__text">
          Surrounded by mountains and forest, the residence combines modern
          architecture with natural materials and minimal visual noise.
        </p>
      </div>
    </section>
  )
}