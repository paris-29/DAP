import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLenis } from 'lenis/react'
import './Navbar.css'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Wallet', href: '#wallet' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const lenis = useLenis()

  useEffect(() => {
    const sectionIds = links.map((link) => link.href.slice(1))
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)

      const current = sectionIds.reduce((match, id) => {
        const el = document.getElementById(id)
        if (!el) return match
        const top = el.getBoundingClientRect().top
        return top <= window.innerHeight * 0.38 ? id : match
      }, sectionIds[0])

      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = menuOpen ? 'hidden' : ''

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const scrollToHref = (event, href) => {
    if (!href.startsWith('#')) return

    event.preventDefault()
    const id = href.slice(1)
    const target = document.getElementById(id)
    if (!target) return

    setActiveId(id)
    setMenuOpen(false)

    if (lenis) {
      lenis.scrollTo(target, {
        offset: -96,
        duration: 1.55,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      })
      return
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const navTransition = {
    type: 'spring',
    stiffness: 120,
    damping: 24,
    mass: 0.7,
  }

  return (
    <>
      <motion.nav
        className="navbar"
        data-scrolled={scrolled}
        initial={{ x: '-50%', y: -28, opacity: 0, filter: 'blur(12px)' }}
        animate={{
          x: '-50%',
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          paddingTop: scrolled ? '0.42rem' : '0.68rem',
          paddingBottom: scrolled ? '0.42rem' : '0.68rem',
          backgroundColor: scrolled ? 'rgba(2, 4, 7, 0.68)' : 'rgba(2, 4, 7, 0.18)',
          borderColor: scrolled ? 'rgba(255, 255, 255, 0.11)' : 'rgba(255, 255, 255, 0)',
          boxShadow: scrolled
            ? '0 18px 50px rgba(0, 0, 0, 0.28)'
            : '0 0 0 rgba(0, 0, 0, 0)',
        }}
        transition={navTransition}
      >
        <motion.div
          className="nav-logo"
          whileHover={{ scale: 1.035, y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        >
          <a href="#home" aria-label="DAP home" onClick={(event) => scrollToHref(event, '#home')}>
            <img src="/assets/Man logo.png" alt="" />
            <span>
              <strong>DAP</strong>
              <small>Teen savings on Stellar</small>
            </span>
          </a>
        </motion.div>

        <div className="nav-shell">
          {links.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              className="nav-link"
              data-active={activeId === link.href.slice(1)}
              onClick={(event) => scrollToHref(event, link.href)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            >
              {activeId === link.href.slice(1) && (
                <motion.span
                  className="nav-active-pill"
                  layoutId="nav-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="nav-link-label">{link.label}</span>
            </motion.a>
          ))}
        </div>

        <motion.a
          className="nav-cta"
          href="#wallet"
          onClick={(event) => scrollToHref(event, '#wallet')}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
        >
          Explore DAP
        </motion.a>

        <motion.button
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
          />
          <motion.span
            animate={menuOpen ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
            transition={{ duration: 0.18 }}
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
          />
        </motion.button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-mobile-menu"
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 42px) 38px)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 42px) 38px)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 42px) 38px)' }}
            transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="nav-mobile-links"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.075, delayChildren: 0.1 } },
              }}
            >
              {links.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="nav-mobile-link"
                  variants={{
                    hidden: { y: 28, opacity: 0, filter: 'blur(10px)' },
                    visible: { y: 0, opacity: 1, filter: 'blur(0px)' },
                  }}
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(event) => scrollToHref(event, link.href)}
                >
                  <span>{link.label}</span>
                </motion.a>
              ))}
              <motion.a
                href="#wallet"
                className="nav-mobile-cta"
                variants={{
                  hidden: { y: 22, opacity: 0, filter: 'blur(10px)' },
                  visible: { y: 0, opacity: 1, filter: 'blur(0px)' },
                }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                onClick={(event) => scrollToHref(event, '#wallet')}
              >
                Explore DAP
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
