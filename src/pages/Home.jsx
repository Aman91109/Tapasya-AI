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
      className="relative z-10 shadow-[0_24px_60px_rgba(20,20,19,0.12)]"
      style={{
        backgroundColor: '#F3F2EC',
        backgroundImage: `
          radial-gradient(circle at 15% 12%, rgba(20, 69, 61, 0.14) 0%, transparent 38%),
          radial-gradient(circle at 85% 22%, rgba(184, 93, 40, 0.13) 0%, transparent 40%),
          radial-gradient(circle at 20% 52%, rgba(6, 182, 212, 0.09) 0%, transparent 42%),
          radial-gradient(circle at 80% 68%, rgba(20, 69, 61, 0.12) 0%, transparent 40%),
          radial-gradient(circle at 40% 90%, rgba(184, 93, 40, 0.11) 0%, transparent 42%)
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

