import { ReactLenis } from 'lenis/react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import ColorBends from './components/ColorBends/ColorBends'
import HeroSection from './components/HeroSection'
import TransitionSection from './components/TransitionSection'
import SecondSection from './components/SecondSection'
import ProductSection from './components/ProductSection'
import Footer from './components/Footer'
import './App.css'

const dimStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  pointerEvents: 'none',
}

const logoIntro = {
  initial: { opacity: 0, scale: 0.965, filter: 'blur(12px)' },
  animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
  transition: { duration: 1.25, ease: [0.16, 1, 0.3, 1] },
}

function App() {
  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.5 }}>
      <div className="bg-gradient-fixed">
        <ColorBends
          rotation={90}
          speed={0.2}
          colors={['#061113', '#0c2425', '#123332', '#72d64d']}
          transparent
          autoRotate={0}
          scale={1}
          frequency={1}
          warpStrength={1}
          mouseInfluence={1}
          parallax={0.5}
          noise={0.32}
          iterations={2}
          intensity={1.62}
          bandWidth={5.4}
          glassStrength={0.86}
        />
      </div>

      <Navbar />

      <div style={{ position: 'relative' }}>
        <div style={{ ...dimStyle, zIndex: 1 }}>
          <motion.img
            src="/assets/DAP.png"
            alt="DAP"
            initial={logoIntro.initial}
            animate={logoIntro.animate}
            transition={{ ...logoIntro.transition, delay: 0.08 }}
            style={{
              width: 'clamp(400px, 65vw, 800px)',
            }}
          />
        </div>

        <div style={{ ...dimStyle, zIndex: 100 }}>
          <motion.img
            src="/assets/Dap-hollow.png"
            alt="DAP Hollow"
            initial={logoIntro.initial}
            animate={logoIntro.animate}
            transition={{ ...logoIntro.transition, delay: 0.18 }}
            style={{
              width: 'clamp(400px, 65vw, 800px)',
            }}
          />
        </div>

        <HeroSection />
        <TransitionSection />
        <ProductSection />
        <SecondSection />
        <Footer />
      </div>
    </ReactLenis>
  )
}

export default App
