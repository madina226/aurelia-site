import Hero from "../sections/Hero"
import About from "../sections/About"
import Features from "../sections/Features"
import Gallery from "../sections/Gallery"
import CTA from "../sections/CTA"
import Container from "../ui/Container"

export default function Page() {
  return (
    <Container>
      <Hero />
      <About />
      <Features />
      <Gallery />
      <CTA />
    </Container>
  )
}