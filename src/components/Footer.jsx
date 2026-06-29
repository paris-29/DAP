import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { animate as animeAnimate } from 'animejs'

const footerColumns = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Wallet', href: '#wallet' },
      { label: 'Features', href: '#features' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Product',
    links: [
      { label: 'Payments', href: '#wallet' },
      { label: 'Bill splits', href: '#features' },
      { label: 'Local history', href: '#features' },
      { label: 'Community', href: '#contact' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Instagram', href: '#contact' },
      { label: 'Twitter / X', href: '#contact' },
      { label: 'TikTok', href: '#contact' },
      { label: 'Discord', href: '#contact' },
    ],
  },
]

const socials = [
  { label: 'Instagram', short: 'IG' },
  { label: 'Twitter / X', short: 'X' },
  { label: 'TikTok', short: 'TK' },
  { label: 'Discord', short: 'DC' },
]

export default function Footer() {
  const footerRef = useRef(null)
  const isInView = useInView(footerRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!isInView) return
    const els = footerRef.current?.querySelectorAll('.footer-anim')
    if (els) {
      animeAnimate(els, {
        translateY: [36, 0],
        opacity: [0, 1],
        filter: ['blur(12px)', 'blur(0px)'],
        delay: (_, i) => 120 + i * 90,
        easing: 'easeOutExpo',
        duration: 900,
      })
    }
  }, [isInView])

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 70, damping: 15 },
    },
  }

  return (
    <footer ref={footerRef} className="footer" id="contact">
      <motion.div
        className="footer-glow"
        initial={{ x: '-50%', scaleX: 0, opacity: 0 }}
        animate={isInView ? { x: '-50%', scaleX: 1, opacity: 1 } : { x: '-50%', scaleX: 0, opacity: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="footer-panel">
        <motion.div
          className="footer-brand footer-anim"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div className="footer-mark" variants={itemVariants}>
            <img src="/assets/dap-lockup-white.png" alt="DAP" />
          </motion.div>
          <motion.p className="footer-kicker" variants={itemVariants}>
            DAP on Stellar
          </motion.p>
          <motion.h2 variants={itemVariants}>A practical wallet with a memory.</motion.h2>
          <motion.p variants={itemVariants}>
            Payments, splits, vaults, local history, and portable identity for
            Indian teens.
          </motion.p>
          <motion.div className="footer-actions" variants={itemVariants}>
            <a className="footer-primary" href="#wallet">Explore DAP</a>
            <a className="footer-secondary" href="mailto:hello@dap.studio">hello@dap.studio</a>
          </motion.div>
        </motion.div>

        <div className="footer-link-grid">
          {footerColumns.map((column) => (
            <motion.div
              className="footer-col footer-anim"
              key={column.title}
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              <motion.h4 variants={itemVariants}>{column.title}</motion.h4>
              {column.links.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  variants={itemVariants}
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                >
                  <span>{link.label}</span>
                </motion.a>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <span>&copy; 2026 DAP. All rights reserved.</span>
        <div className="footer-socials">
          {socials.map((social) => (
            <motion.a
              href="#"
              aria-label={social.label}
              key={social.short}
              whileHover={{ y: -3, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            >
              {social.short}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </footer>
  )
}
