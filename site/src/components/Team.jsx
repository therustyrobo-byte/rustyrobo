import { motion } from 'framer-motion'
import Display from './Display.jsx'
import { SectionGrid, Reveal, SectionTitle, Lane, HeadingPanel, ease } from './ui.jsx'

const STATS = [
  { num: '15+', title: '15+ years', label: 'Collective experience', line: 'Product strategy, UX architecture, design systems & engineering handoff.' },
  { num: '50+', title: '50+ products', label: 'Products shipped', line: 'Zero-to-one MVPs, enterprise platforms & high-scale workflows.' },
  { num: '08+', title: '8+ domains', label: 'Industries served', line: 'Deep fluency across regulated, industrial, operational & B2B products.' },
]

const DOMAINS = [
  { name: 'Healthcare', line: 'Clinical portals, patient care & HIPAA‑ready workflows.', icon: 'health' },
  { name: 'IoT & Connected', line: 'Telemetry dashboards, device fleets & edge control.', icon: 'iot' },
  { name: 'Real Estate', line: 'Property marketplaces, listings & portfolio operations.', icon: 'estate' },
  { name: 'Oil & Gas', line: 'Field operations, asset monitoring & safety compliance.', icon: 'oil' },
  { name: 'Insurance', line: 'Policy quoting, claims automation & underwriting.', icon: 'insurance' },
  { name: 'Construction', line: 'Site scheduling, BOQ tracking & contractor workflows.', icon: 'construct' },
  { name: 'ERP Systems', line: 'Inventory, procurement, finance & supply chain ops.', icon: 'erp' },
  { name: 'CRM & Growth', line: 'Pipeline analytics, customer ops & workflow automation.', icon: 'crm' },
]

/* minimal 36-unit domain icons with one electric-blue accent element */
function DomainIcon({ type }) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' }
  const a = { ...s, className: 'ic-a' }
  switch (type) {
    case 'health': return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <rect x="5" y="7" width="26" height="22" rx="3" {...s} />
        <path d="M18 13v10M13 18h10" {...a} />
      </svg>
    )
    case 'iot': return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="3.2" className="ic-af" />
        <path d="M12.5 12.5a7.8 7.8 0 0 1 11 0M9 9a12.7 12.7 0 0 1 18 0" {...s} />
        <path d="M12.5 23.5a7.8 7.8 0 0 0 11 0M9 27a12.7 12.7 0 0 0 18 0" {...s} opacity="0.55" />
      </svg>
    )
    case 'estate': return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path d="M5 17 18 6l13 11v13H5Z" {...s} />
        <rect x="14" y="20" width="8" height="10" {...a} />
      </svg>
    )
    case 'oil': return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path d="M18 5c5.5 7.2 8.5 11.4 8.5 16a8.5 8.5 0 1 1-17 0c0-4.6 3-8.8 8.5-16Z" {...s} />
        <path d="M14.5 22.5a4 4 0 0 0 3.5 2.5" {...a} />
      </svg>
    )
    case 'insurance': return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path d="M18 5 29 9.5v8.2c0 6.8-4.7 11.7-11 13.8-6.3-2.1-11-7-11-13.8V9.5Z" {...s} />
        <path d="m13.5 18.2 3 3 6-6" {...a} />
      </svg>
    )
    case 'construct': return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path d="M8 29V7h20v6H14v16" {...s} />
        <path d="M23 13v7" {...a} />
        <rect x="19" y="20" width="8" height="6" rx="1" {...a} />
      </svg>
    )
    case 'erp': return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <rect x="5" y="6" width="11" height="10" rx="1.5" {...s} />
        <rect x="20" y="6" width="11" height="10" rx="1.5" {...a} />
        <rect x="5" y="20" width="11" height="10" rx="1.5" {...s} />
        <rect x="20" y="20" width="11" height="10" rx="1.5" {...s} />
      </svg>
    )
    default: return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="13" cy="13" r="4.5" {...s} />
        <path d="M5.5 28c0-4.1 3.4-7 7.5-7s7.5 2.9 7.5 7" {...s} />
        <path d="M22.5 13h8M22.5 18h6M22.5 23h8" {...a} />
      </svg>
    )
  }
}

export default function Team() {
  return (
    <section id="experience" className="sec sec-team drop-l" data-section="team" aria-labelledby="experience-title">
      <SectionGrid rows={[160, 336, 516, 721, 926]} lines={[215, 506.5, 798, 1089.5]} />
      <Lane id="team" drop="l" index="06" label="Experience" />

      <HeadingPanel id="experience-title" text="EXPERIENCE" className="tm-panel" />
      <SectionTitle className="tm-t" title={<>Built across<br />industries</>} sub="Collective experience" />
      <Reveal className="tm-copy" delay={0.1}>
        <p>15+ years of collective product design and strategy across 50+ shipped products in complex B2B, enterprise and consumer domains.</p>
      </Reveal>

      <ul className="xp-stats">
        {STATS.map((st, i) => (
          <motion.li
            key={st.label}
            className="xp-stat"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.7, ease, delay: i * 0.08 }}
          >
            <Display text={st.num} title={st.title} track={10} className="xp-stat-num" />
            <h4 className="xp-stat-label">{st.label}</h4>
            <p className="xp-stat-line">{st.line}</p>
          </motion.li>
        ))}
      </ul>

      <ul className="xp-grid">
        {DOMAINS.map((d, i) => (
          <motion.li
            key={d.name}
            className="xp-card"
            data-port={i < 4 ? 'team' : undefined}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.75, ease, delay: (i % 4) * 0.06 + Math.floor(i / 4) * 0.1 }}
          >
            <span className="xp-bar" aria-hidden="true" />
            <div className="xp-top">
              <span className="xp-icon"><DomainIcon type={d.icon} /></span>
              <span className="xp-num">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h4 className="xp-name">{d.name}</h4>
            <p className="xp-line">{d.line}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
