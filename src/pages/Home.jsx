import Hero from '../components/Hero'
import About from '../components/About'
import Programs from '../components/Programs'
import Gallery from '../components/Gallery'
import Schools from '../components/Schools'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <main
      className="relative z-10"
      style={{
        backgroundColor: '#F7F6F1',
        backgroundImage: `
          radial-gradient(circle at 12% 10%, rgba(20, 69, 61, 0.09) 0%, transparent 36%),
          radial-gradient(circle at 88% 18%, rgba(184, 93, 40, 0.08) 0%, transparent 38%),
          radial-gradient(circle at 18% 54%, rgba(20, 69, 61, 0.06) 0%, transparent 40%),
          radial-gradient(circle at 82% 72%, rgba(184, 93, 40, 0.07) 0%, transparent 40%)
        `,
      }}
    >
      <Hero />
      <About />
      <Programs />
      <Gallery />
      <Schools />
      <Testimonials />
      <Contact />
    </main>
  )
}

