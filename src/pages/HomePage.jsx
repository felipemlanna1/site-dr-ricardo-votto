import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { List, X, WhatsappLogo, InstagramLogo, Star, ArrowDown, Knife, Heart, UserCircle, Certificate, MapPin, Clock, Phone, GoogleLogo, ArrowRight, GlobeHemisphereWest, GraduationCap } from '@phosphor-icons/react'

const procedimentos = [
  { icon: Heart, title: 'Mamoplastia de Aumento', desc: 'Prótese mamária com técnica refinada para resultado natural e proporcional ao corpo.' },
  { icon: Knife, title: 'Mastopexia', desc: 'Lifting mamário para reposicionar e remodelar as mamas, com ou sem prótese.' },
  { icon: UserCircle, title: 'Reconstrução Mamária', desc: 'Reconstrução pós-mastectomia com técnicas avançadas aprendidas no Sírio Libanês.' },
  { icon: Certificate, title: 'Mamoplastia Redutora', desc: 'Redução mamária para alívio de dores e melhoria da qualidade de vida.' },
  { icon: GlobeHemisphereWest, title: 'Lipoaspiração', desc: 'Remodelação corporal com remoção de gordura localizada. Resultados harmônicos.' },
  { icon: GraduationCap, title: 'Procedimentos Faciais', desc: 'Blefaroplastia, rinoplastia e lifting facial com abordagem personalizada.' },
]

const reviews = [
  { name: 'Daniela F.', text: 'O Dr. Ricardo é um artista. A mamoplastia ficou perfeita, resultado super natural. Equipe incrível!', stars: 5 },
  { name: 'Camila M.', text: 'Profissional excepcional. Fiz reconstrução mamária e ele foi extremamente sensível e competente.', stars: 5 },
  { name: 'Renata B.', text: 'A consulta foi minuciosa. Explicou cada detalhe, mostrou simulações. Me senti muito segura.', stars: 5 },
  { name: 'Isabela L.', text: 'Recomendo sem hesitar. A experiência no Sírio Libanês faz toda a diferença na qualidade do resultado.', stars: 5 },
]

function S({ children, id, bg = '#FCFCFC', style = {} }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return <motion.section ref={ref} id={id} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} style={{ padding: 'clamp(80px, 10vw, 140px) 40px', background: bg, ...style }}>{children}</motion.section>
}

export default function HomePage() {
  const [sc, setSc] = useState(false)
  const [mo, setMo] = useState(false)
  useEffect(() => { const h = () => setSc(window.scrollY > 50); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])
  const nl = ['Especialidades', 'Formação', 'Depoimentos', 'Contato']

  return (<>
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: sc ? '12px 0' : '20px 0', background: sc ? 'rgba(252,252,252,0.95)' : 'rgba(252,252,252,0.6)', backdropFilter: 'blur(20px)', transition: 'all 0.4s', borderBottom: sc ? '1px solid rgba(0,0,0,0.04)' : 'none' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 18, color: '#1A1A2E' }}>Dr. Ricardo <span style={{ color: '#8B6F5C', fontStyle: 'italic' }}>Votto</span></a>
        <div className="nd" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {nl.map(l => <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 12, letterSpacing: 1.5, color: '#888', textTransform: 'uppercase' }}>{l}</a>)}
          <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta%20com%20o%20Dr.%20Ricardo%20Votto." style={{ padding: '10px 24px', background: '#8B6F5C', color: '#fff', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', borderRadius: 4 }}>Agendar</a>
        </div>
        <button className="mb" onClick={() => setMo(!mo)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer' }}>{mo ? <X size={24} /> : <List size={24} />}</button>
      </div>
      {mo && <div style={{ position: 'fixed', inset: 0, background: 'rgba(252,252,252,0.98)', zIndex: 999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
        <button onClick={() => setMo(false)} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', cursor: 'pointer' }}><X size={28} /></button>
        {nl.map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMo(false)} style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 24, color: '#1A1A2E' }}>{l}</a>)}
      </div>}
      <style>{`@media(max-width:768px){.nd{display:none!important}.mb{display:block!important}}`}</style>
    </nav>

    <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'linear-gradient(170deg, #FCFCFC 0%, #F0EBE6 40%, #E8E0D8 100%)', padding: '140px 40px 80px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }} className="hero-grid">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }}>
          <p style={{ fontSize: 11, letterSpacing: 5, textTransform: 'uppercase', color: '#8B6F5C', marginBottom: 24 }}>CRM/SC 16748 · RQE 16364</p>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 400, color: '#1A1A2E', lineHeight: 1.1, marginBottom: 24 }}>
            Especialista em<br /><span style={{ color: '#8B6F5C', fontStyle: 'italic' }}>cirurgia de mama</span>
          </h1>
          <p style={{ fontSize: 16, color: '#666', lineHeight: 1.8, maxWidth: 450, marginBottom: 36 }}>Formação na UFSC, fellowship no Hospital Sírio Libanês e treinamento com Prof. Laurent Lantieri em Paris.</p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta." style={{ padding: '16px 36px', background: '#8B6F5C', color: '#fff', fontSize: 13, fontWeight: 500, borderRadius: 4, display: 'inline-flex', alignItems: 'center', gap: 10 }}><WhatsappLogo size={18} weight="fill" /> Agendar Consulta</a>
            <a href="#especialidades" style={{ padding: '16px 36px', border: '1px solid #8B6F5C', color: '#8B6F5C', fontSize: 13, borderRadius: 4 }}>Ver Especialidades</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.3 }} style={{ background: 'linear-gradient(135deg, #8B6F5C 0%, #A68B78 50%, #C4A992 100%)', borderRadius: 12, minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center', color: '#fff' }}>
            <GraduationCap size={48} weight="thin" />
            <p style={{ fontSize: 13, marginTop: 16, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.7 }}>Fellowship Sírio Libanês</p>
            <p style={{ fontSize: 13, marginTop: 4, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.7 }}>Treinamento em Paris</p>
          </div>
        </motion.div>
      </div>
      <style>{`@media(max-width:768px){.hero-grid{grid-template-columns:1fr!important}}`}</style>
    </section>

    <S id="especialidades" bg="#fff">
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p style={{ fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: '#8B6F5C', marginBottom: 12 }}>Especialidades</p>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#1A1A2E', marginBottom: 60 }}>Procedimentos com <span style={{ fontStyle: 'italic', color: '#8B6F5C' }}>precisão</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {procedimentos.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} style={{ padding: 28, background: '#FCFCFC', borderRadius: 8, border: '1px solid rgba(0,0,0,0.04)' }}>
              <p.icon size={28} weight="duotone" color="#8B6F5C" style={{ marginBottom: 12 }} />
              <h3 style={{ fontSize: 18, color: '#1A1A2E', marginBottom: 8 }}>{p.title}</h3>
              <p style={{ fontSize: 14, color: '#888', lineHeight: 1.7 }}>{p.desc}</p>
            </motion.div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20procedimentos." style={{ fontSize: 13, color: '#8B6F5C', fontWeight: 500, borderBottom: '1px solid #8B6F5C', paddingBottom: 2 }}>Agendar consulta →</a>
        </div>
      </div>
    </S>

    <S id="formação" bg="#1A1A2E">
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#FCFCFC', marginBottom: 32 }}>Formação <span style={{ fontStyle: 'italic', color: '#8B6F5C' }}>Internacional</span></h2>
        <p style={{ color: 'rgba(252,252,252,0.5)', lineHeight: 1.9, maxWidth: 650, margin: '0 auto 48px' }}>Graduado pela UFSC, com residência em Cirurgia Geral em Porto Alegre e Cirurgia Plástica em São Paulo. Fellowship em cirurgia de mama e reconstrução mamária no Hospital Sírio Libanês. Treinamento com Prof. Dr. Laurent Lantieri em Paris — referência mundial em reconstrução mamária e pioneiro em transplante facial.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
          {['UFSC', 'Sírio Libanês', 'Paris — Lantieri', 'SBCP'].map((t, i) => (
            <div key={i} style={{ padding: '16px 24px', border: '1px solid rgba(252,252,252,0.1)', borderRadius: 4 }}>
              <p style={{ fontSize: 13, color: '#8B6F5C', letterSpacing: 2, textTransform: 'uppercase' }}>{t}</p>
            </div>
          ))}
        </div>
      </div>
    </S>

    <S id="depoimentos" bg="#FCFCFC">
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(139,111,92,0.08)', padding: '8px 20px', borderRadius: 30, marginBottom: 16 }}>
            <GoogleLogo size={16} weight="bold" color="#8B6F5C" /><span style={{ fontSize: 13, fontWeight: 500 }}>4.8 · 180 avaliações</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#1A1A2E' }}>Resultados que <span style={{ fontStyle: 'italic', color: '#8B6F5C' }}>transformam</span></h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 20 }}>
          {reviews.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ padding: 28, background: '#fff', borderRadius: 8, border: '1px solid rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', gap: 2, marginBottom: 12 }}>{[...Array(r.stars)].map((_, j) => <Star key={j} size={14} weight="fill" color="#8B6F5C" />)}</div>
              <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 15, color: '#1A1A2E', lineHeight: 1.7, fontStyle: 'italic', marginBottom: 14 }}>"{r.text}"</p>
              <p style={{ fontSize: 12, color: '#888', fontWeight: 500 }}>{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </S>

    <S id="contato" bg="#1A1A2E">
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', color: '#FCFCFC', marginBottom: 16 }}>Agende sua <span style={{ fontStyle: 'italic', color: '#8B6F5C' }}>consulta</span></h2>
        <p style={{ color: 'rgba(252,252,252,0.4)', marginBottom: 48 }}>Avaliação personalizada no Baía Sul Medical Center.</p>
        <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta." style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '18px 48px', background: '#8B6F5C', color: '#fff', borderRadius: 4, fontSize: 14, fontWeight: 500 }}><WhatsappLogo size={22} weight="fill" /> Agendar via WhatsApp</a>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32, marginTop: 64, paddingTop: 40, borderTop: '1px solid rgba(252,252,252,0.06)' }}>
          <div><MapPin size={20} weight="light" color="#8B6F5C" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#FCFCFC' }}>Florianópolis/SC</p></div>
          <div><Phone size={20} weight="light" color="#8B6F5C" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#FCFCFC' }}>CRM/SC 16748</p></div>
          <div><Clock size={20} weight="light" color="#8B6F5C" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#FCFCFC' }}>Com agendamento</p></div>
        </div>
      </div>
    </S>

    <footer style={{ padding: '32px 40px', background: '#0F0F1A', borderTop: '1px solid rgba(252,252,252,0.04)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 14, color: '#FCFCFC' }}>Dr. Ricardo <span style={{ color: '#8B6F5C', fontStyle: 'italic' }}>Votto</span></p>
        <div style={{ display: 'flex', gap: 16 }}><a href="https://wa.me/5548999999999" target="_blank" rel="noopener"><WhatsappLogo size={18} color="rgba(252,252,252,0.4)" /></a><a href="https://instagram.com/" target="_blank" rel="noopener"><InstagramLogo size={18} color="rgba(252,252,252,0.4)" /></a></div>
        <Link to="/manual-da-marca" style={{ fontSize: 11, color: '#8B6F5C', letterSpacing: 2, textTransform: 'uppercase' }}>Manual da Marca</Link>
      </div>
      <p style={{ maxWidth: 1200, margin: '16px auto 0', fontSize: 11, color: 'rgba(252,252,252,0.2)', textAlign: 'center' }}>CRM/SC 16748 · RQE 16364 — Florianópolis/SC</p>
    </footer>

    <motion.a href="https://wa.me/5548999999999?text=Olá!" target="_blank" rel="noopener" animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 3 }} style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 1000, width: 56, height: 56, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(37,211,102,0.35)' }}><WhatsappLogo size={28} weight="fill" color="#fff" /></motion.a>
  </>)
}
