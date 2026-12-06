import { motion } from 'framer-motion'
import { SectionGrid, Reveal, SectionTitle, Lane, HeadingPanel, ease } from './ui.jsx'

const FOUNDERS = [
  { name: 'Himalay Singh', role: 'Product Designer', photo: '/founders/himalay.webp', pos: '50% 16%', bio: 'A product designer with a sharp eye for detail, using AI as leverage to craft smoother, more intuitive customer experiences.' },
  { name: 'Deepanjali Singh', role: 'Product Strategy & Design', photo: '/founders/deepanjali.webp', pos: '50% 18%', bio: 'A product strategy and design expert who works closely with every project to define its design direction, fluent in both AI and design.' },
  { name: 'Sunny Gupta', role: 'Product Expert', photo: '/founders/sunny.webp', pos: '50% 6%', bio: 'A product expert who takes ideas from zero to one, shaping products from scratch and scaling them with clarity and purpose.' },
]

/* founder portrait with subtle frame brackets */
function Portrait({ name, photo, pos }) {
  return (
    <div className="tm-photo tm-photo-real">
      <img className="tm-img" src={photo} alt={name} style={{ objectPosition: pos }} loading="lazy" />
      <span className="br br-tl" /><span className="br br-tr" /><span className="br br-bl" /><span className="br br-br" />
    </div>
  )
}

export default function Team() {
  return (
    <section id="founders" className="sec sec-team drop-l" data-section="team" aria-labelledby="founders-title">
      <SectionGrid rows={[160, 336, 836]} lines={[215, 603.7, 992.3]} />
      <Lane id="team" drop="l" index="06" label="Founders" />

      <HeadingPanel id="founders-title" text="FOUNDERS" className="tm-panel" />
      <SectionTitle className="tm-t" title={<>The people<br />behind<br />RustyRobo</>} sub="Our founders" />
      <Reveal className="tm-copy" delay={0.1}>
        <p>Design, strategy and product, brought together by a team that has built from scratch and knows how to scale.</p>
      </Reveal>

      <ul className="tm-grid">
        {FOUNDERS.map((p, i) => (
          <motion.li
            key={p.name}
            className="tm-card"
            data-port="team"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease, delay: i * 0.08 }}
          >
            <Portrait name={p.name} photo={p.photo} pos={p.pos} />
            <h3 className="tm-name">{p.name}</h3>
            <p className="tm-role">{p.role}</p>
            <p className="tm-bio">{p.bio}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
