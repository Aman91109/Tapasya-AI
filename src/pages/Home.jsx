import { lazy, Suspense } from 'react'
import { usePageSEO } from '../utils/seo'
import Hero from '../components/Hero'
import About from '../components/About'

const Programs = lazy(() => import('../components/Programs'))
const Gallery = lazy(() => import('../components/Gallery'))
const Schools = lazy(() => import('../components/Schools'))
const Testimonials = lazy(() => import('../components/Testimonials'))
const Contact = lazy(() => import('../components/Contact'))

export default function Home() {
  usePageSEO({
    title: 'TAPASYA AI — Practical AI Education for Schools (Class 1 to Class 12)',
    description:
      'TAPASYA AI brings practical, hands-on AI education to schools across India for students aged 6–18 (Class 1 to Class 12). Book a free 1-day campus AI workshop today.',
    path: '/',
  })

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
      <Suspense fallback={null}>
        <Programs />
        <Gallery />
        <Schools />
        <Testimonials />
        <Contact />
      </Suspense>
    </main>
  )
}
