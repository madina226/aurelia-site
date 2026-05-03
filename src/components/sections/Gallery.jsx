import "../../styles/gallery.css"

export default function Gallery() {
  return (
    <section className="gallery">
      <div className="gallery__container">

        <p className="gallery__kicker">Gallery</p>

        <h2 className="gallery__title">
          Space, light and natural materials
        </h2>

        <div className="gallery__grid">

          <div className="gallery__item large">
            <img src="/src/assets/g1.jpg" alt="" />
          </div>

          <div className="gallery__item">
            <img src="/src/assets/g2.jpg" alt="" />
          </div>

          <div className="gallery__item">
            <img src="/src/assets/g3.jpg" alt="" />
          </div>

          <div className="gallery__item wide">
            <img src="/src/assets/g4.jpg" alt="" />
          </div>

        </div>

      </div>
    </section>
  )
}