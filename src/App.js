import React, { useState } from 'react';
import { TemplateMinimal, TemplateBold, TemplateEditorial } from './Templates';
import { exportPDF } from './pdf';

/* ── Design tokens ─────────────────────────────────────────────────────────── */
const G = {
  bg: '#0a0a0a',
  surface: '#131313',
  border: '#222',
  accent: '#c8f135',
  text: '#efefef',
  muted: '#555',
  white: '#fff',
};

const TEMPLATES = [
  { id: 'minimal', label: 'Minimal' },
  { id: 'bold', label: 'Bold' },
  { id: 'editorial', label: 'Éditorial' },
];

const INIT_DATA = {
  info: {
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    email: 'jean@example.com',
    phone: '06 12 34 56 78',
    location: 'Paris, France',
    linkedin: 'linkedin.com/in/jeandupont',
  },
  summary:
    "Développeur passionné avec 5 ans d'expérience en React, Node.js et PostgreSQL. J'aime créer des produits utiles et bien conçus.",
  experiences: [
    { id: 1, company: 'Startup XYZ', role: 'Développeur Senior', period: '2022 – Présent', desc: 'Développement React, API REST, optimisation des performances.' },
    { id: 2, company: 'Agence ABC', role: 'Développeur Front-end', period: '2019 – 2022', desc: 'Intégration Vue.js, collaboration client, maquettes Figma.' },
  ],
  education: [{ id: 1, school: 'IUT Informatique', degree: 'DUT Informatique', period: '2017 – 2019' }],
  skills: 'React, Vue.js, Node.js, PostgreSQL, Docker, Git, Figma',
};

/* ── Shared UI ──────────────────────────────────────────────────────────────── */
function Field({ label, value, onChange, multiline }) {
  const base = {
    width: '100%', background: G.bg, border: `1px solid ${G.border}`, borderRadius: 4,
    padding: '7px 10px', color: G.text, fontFamily: 'inherit', fontSize: 12,
    boxSizing: 'border-box', outline: 'none',
  };
  return (
    <div style={{ marginBottom: 11 }}>
      <label style={{ display: 'block', fontSize: 10, color: G.muted, marginBottom: 4, letterSpacing: '.08em', textTransform: 'uppercase' }}>
        {label}
      </label>
      {multiline
        ? <textarea style={{ ...base, resize: 'vertical', minHeight: 68 }} value={value} onChange={e => onChange(e.target.value)} />
        : <input style={base} value={value} onChange={e => onChange(e.target.value)} />
      }
    </div>
  );
}

function BtnAccent({ children, onClick, style = {} }) {
  return (
    <button onClick={onClick} style={{
      background: G.accent, color: '#000', border: 'none', borderRadius: 4,
      padding: '9px 22px', fontFamily: 'inherit', fontSize: 12, fontWeight: 700,
      cursor: 'pointer', letterSpacing: '.06em', textTransform: 'uppercase', ...style,
    }}>{children}</button>
  );
}

function BtnOutline({ children, onClick, style = {} }) {
  return (
    <button onClick={onClick} style={{
      background: 'transparent', color: G.text, border: `1px solid ${G.border}`, borderRadius: 4,
      padding: '8px 18px', fontFamily: 'inherit', fontSize: 12, cursor: 'pointer',
      letterSpacing: '.05em', textTransform: 'uppercase', ...style,
    }}>{children}</button>
  );
}

/* ── Home page ──────────────────────────────────────────────────────────────── */
function Home({ onStart }) {
  return (
    <div style={{ fontFamily: "'DM Mono',monospace", background: G.bg, color: G.text, minHeight: '100vh' }}>

      {/* Nav */}
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 40px', borderBottom: `1px solid ${G.border}`, background: G.surface }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: G.accent, letterSpacing: '-.03em' }}>CV_GEN</div>
        <BtnAccent onClick={onStart}>Créer mon CV →</BtnAccent>
      </nav>

      {/* Hero */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '80px 40px 60px' }}>
        <div style={{ display: 'inline-block', border: `1px solid ${G.accent}`, color: G.accent, fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', padding: '4px 12px', borderRadius: 2, marginBottom: 24 }}>
          ✦ 100% gratuit · Export PDF inclus
        </div>
        <h1 style={{ fontSize: 'clamp(36px,6vw,72px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-.04em', marginBottom: 20, color: G.white }}>
          Un CV qui<br /><span style={{ color: G.accent }}>parle pour toi.</span>
        </h1>
        <p style={{ fontSize: 16, color: G.muted, maxWidth: 480, lineHeight: 1.7, marginBottom: 40 }}>
          Remplis le formulaire, choisis un template, exporte en PDF. En moins de 5 minutes.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <BtnAccent onClick={onStart} style={{ padding: '13px 36px', fontSize: 14 }}>Commencer gratuitement →</BtnAccent>
          <BtnOutline onClick={onStart} style={{ padding: '13px 24px', fontSize: 14 }}>Voir les templates</BtnOutline>
        </div>
      </div>

      {/* Template previews */}
      <div style={{ maxWidth: 860, margin: '0 auto 80px', padding: '0 40px' }}>
        <div style={{ fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: G.muted, marginBottom: 20 }}>3 templates inclus</div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {[
            { name: 'Minimal', desc: 'Sobre, intemporel, serif' },
            { name: 'Bold', desc: 'Colonne sombre, moderne' },
            { name: 'Éditorial', desc: 'Typo forte, 2 colonnes' },
          ].map(t => (
            <div key={t.name} onClick={onStart} style={{
              flex: '1 1 200px', background: G.surface, border: `1px solid ${G.border}`,
              borderRadius: 8, padding: '20px 22px', cursor: 'pointer',
              transition: 'border-color .2s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = G.accent}
              onMouseLeave={e => e.currentTarget.style.borderColor = G.border}
            >
              <div style={{ fontSize: 13, fontWeight: 700, color: G.white, marginBottom: 6 }}>{t.name}</div>
              <div style={{ fontSize: 11, color: G.muted }}>{t.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ borderTop: `1px solid ${G.border}`, padding: '60px 40px', maxWidth: 860, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 32 }}>
          {[
            { icon: '⚡', title: 'Rapide', desc: 'CV prêt en moins de 5 minutes.' },
            { icon: '🎨', title: '3 Templates', desc: 'Minimal, Bold, Éditorial.' },
            { icon: '📄', title: 'Export PDF', desc: 'Via le dialogue d\'impression du navigateur.' },
            { icon: '💾', title: 'Sauvegarde locale', desc: 'Tes données restent dans ton navigateur.' },
          ].map(f => (
            <div key={f.title}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{f.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: G.white, marginBottom: 5 }}>{f.title}</div>
              <div style={{ fontSize: 12, color: G.muted, lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${G.border}`, padding: '24px 40px', textAlign: 'center' }}>
        <div style={{ fontSize: 11, color: G.muted }}>CV_GEN · Fait avec React · Hébergé sur GitHub Pages</div>
      </footer>
    </div>
  );
}

/* ── Editor page ────────────────────────────────────────────────────────────── */
function Editor({ onHome }) {
  const [tab, setTab] = useState('info');
  const [template, setTemplate] = useState('minimal');
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem('cvgen_data');
      return saved ? JSON.parse(saved) : INIT_DATA;
    } catch { return INIT_DATA; }
  });

  const save = (newData) => {
    setData(newData);
    try { localStorage.setItem('cvgen_data', JSON.stringify(newData)); } catch {}
  };

  const setInfo = (k, v) => save({ ...data, info: { ...data.info, [k]: v } });
  const addExp = () => save({ ...data, experiences: [...data.experiences, { id: Date.now(), company: '', role: '', period: '', desc: '' }] });
  const setExp = (id, k, v) => save({ ...data, experiences: data.experiences.map(e => e.id === id ? { ...e, [k]: v } : e) });
  const removeExp = id => save({ ...data, experiences: data.experiences.filter(e => e.id !== id) });
  const addEdu = () => save({ ...data, education: [...data.education, { id: Date.now(), school: '', degree: '', period: '' }] });
  const setEdu = (id, k, v) => save({ ...data, education: data.education.map(e => e.id === id ? { ...e, [k]: v } : e) });
  const removeEdu = id => save({ ...data, education: data.education.filter(e => e.id !== id) });

  const CV = template === 'minimal' ? TemplateMinimal : template === 'bold' ? TemplateBold : TemplateEditorial;

  const tabBtn = (t, label) => (
    <button key={t} onClick={() => setTab(t)} style={{
      padding: '5px 13px', fontSize: 10, border: `1px solid ${tab === t ? G.accent : G.border}`,
      borderRadius: 4, cursor: 'pointer', fontFamily: 'inherit', textTransform: 'uppercase',
      letterSpacing: '.08em', background: 'transparent', color: tab === t ? G.accent : G.muted,
    }}>{label}</button>
  );

  return (
    <div style={{ fontFamily: "'DM Mono',monospace", background: G.bg, color: G.text, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Nav */}
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 32px', borderBottom: `1px solid ${G.border}`, background: G.surface, position: 'sticky', top: 0, zIndex: 100, flexWrap: 'wrap', gap: 10 }}>
        <div onClick={onHome} style={{ fontSize: 17, fontWeight: 800, color: G.accent, letterSpacing: '-.03em', cursor: 'pointer' }}>CV_GEN</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 10, color: G.muted }}>
            Template : <span style={{ color: G.accent }}>{TEMPLATES.find(t => t.id === template)?.label}</span>
          </span>
          <BtnOutline onClick={() => exportPDF(template, data)} style={{ padding: '6px 14px', fontSize: 11 }}>
            Aperçu impression
          </BtnOutline>
          <BtnAccent onClick={() => exportPDF(template, data)} style={{ padding: '7px 20px', fontSize: 11 }}>
            ⬇ Exporter PDF
          </BtnAccent>
        </div>
      </nav>

      {/* Layout */}
      <div style={{ display: 'flex', flex: 1, gap: 24, padding: '24px 32px', maxWidth: 1380, margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>

        {/* Sidebar */}
        <div style={{ width: 310, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Template picker */}
          <div style={{ background: G.surface, border: `1px solid ${G.border}`, borderRadius: 8, padding: 16 }}>
            <div style={{ fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: G.accent, marginBottom: 12, fontWeight: 700 }}>Template</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {TEMPLATES.map(t => (
                <button key={t.id} onClick={() => setTemplate(t.id)} style={{
                  flex: 1, padding: '7px 0', fontSize: 10, border: `1px solid ${template === t.id ? G.accent : G.border}`,
                  borderRadius: 4, cursor: 'pointer', fontFamily: 'inherit', textTransform: 'uppercase',
                  letterSpacing: '.06em', background: template === t.id ? G.accent : 'transparent',
                  color: template === t.id ? '#000' : G.muted, fontWeight: template === t.id ? 700 : 400,
                }}>{t.label}</button>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {tabBtn('info', 'Infos')}
            {tabBtn('exp', 'Expériences')}
            {tabBtn('edu', 'Formation')}
            {tabBtn('skills', 'Skills')}
          </div>

          {/* Form */}
          <div style={{ background: G.surface, border: `1px solid ${G.border}`, borderRadius: 8, padding: 16 }}>

            {tab === 'info' && <>
              <div style={{ fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: G.accent, marginBottom: 14, fontWeight: 700 }}>Informations</div>
              <Field label="Nom complet" value={data.info.name} onChange={v => setInfo('name', v)} />
              <Field label="Titre / Poste visé" value={data.info.title} onChange={v => setInfo('title', v)} />
              <Field label="Email" value={data.info.email} onChange={v => setInfo('email', v)} />
              <Field label="Téléphone" value={data.info.phone} onChange={v => setInfo('phone', v)} />
              <Field label="Ville" value={data.info.location} onChange={v => setInfo('location', v)} />
              <Field label="LinkedIn" value={data.info.linkedin} onChange={v => setInfo('linkedin', v)} />
              <Field label="Résumé / Profil" value={data.summary} onChange={v => save({ ...data, summary: v })} multiline />
            </>}

            {tab === 'exp' && <>
              <div style={{ fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: G.accent, marginBottom: 14, fontWeight: 700 }}>Expériences</div>
              {data.experiences.map((exp, i) => (
                <div key={exp.id} style={{ borderBottom: `1px solid ${G.border}`, paddingBottom: 14, marginBottom: 14 }}>
                  <div style={{ fontSize: 10, color: G.muted, marginBottom: 8 }}>Expérience #{i + 1}</div>
                  <Field label="Rôle / Poste" value={exp.role} onChange={v => setExp(exp.id, 'role', v)} />
                  <Field label="Entreprise" value={exp.company} onChange={v => setExp(exp.id, 'company', v)} />
                  <Field label="Période" value={exp.period} onChange={v => setExp(exp.id, 'period', v)} />
                  <Field label="Description" value={exp.desc} onChange={v => setExp(exp.id, 'desc', v)} multiline />
                  <button onClick={() => removeExp(exp.id)} style={{ background: 'transparent', color: '#e55', border: '1px solid #e55', borderRadius: 4, padding: '3px 10px', fontFamily: 'inherit', fontSize: 10, cursor: 'pointer' }}>Supprimer</button>
                </div>
              ))}
              <BtnOutline onClick={addExp} style={{ width: '100%', marginTop: 4 }}>+ Ajouter une expérience</BtnOutline>
            </>}

            {tab === 'edu' && <>
              <div style={{ fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: G.accent, marginBottom: 14, fontWeight: 700 }}>Formation</div>
              {data.education.map((edu, i) => (
                <div key={edu.id} style={{ borderBottom: `1px solid ${G.border}`, paddingBottom: 14, marginBottom: 14 }}>
                  <div style={{ fontSize: 10, color: G.muted, marginBottom: 8 }}>Formation #{i + 1}</div>
                  <Field label="Diplôme" value={edu.degree} onChange={v => setEdu(edu.id, 'degree', v)} />
                  <Field label="École / Université" value={edu.school} onChange={v => setEdu(edu.id, 'school', v)} />
                  <Field label="Période" value={edu.period} onChange={v => setEdu(edu.id, 'period', v)} />
                  <button onClick={() => removeEdu(edu.id)} style={{ background: 'transparent', color: '#e55', border: '1px solid #e55', borderRadius: 4, padding: '3px 10px', fontFamily: 'inherit', fontSize: 10, cursor: 'pointer' }}>Supprimer</button>
                </div>
              ))}
              <BtnOutline onClick={addEdu} style={{ width: '100%', marginTop: 4 }}>+ Ajouter une formation</BtnOutline>
            </>}

            {tab === 'skills' && <>
              <div style={{ fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: G.accent, marginBottom: 14, fontWeight: 700 }}>Compétences</div>
              <Field label="Séparées par des virgules" value={data.skills} onChange={v => save({ ...data, skills: v })} multiline />
              <div style={{ fontSize: 10, color: G.muted, marginTop: 4 }}>Ex : React, Node.js, Docker, Git</div>
            </>}
          </div>

          {/* Reset */}
          <button onClick={() => { if (window.confirm('Effacer toutes les données ?')) { localStorage.removeItem('cvgen_data'); setData(INIT_DATA); } }}
            style={{ background: 'transparent', color: G.muted, border: `1px solid ${G.border}`, borderRadius: 4, padding: '6px', fontFamily: 'inherit', fontSize: 10, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '.06em' }}>
            Réinitialiser
          </button>
        </div>

        {/* Preview */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: G.muted }}>Prévisualisation live</span>
            <span style={{ fontSize: 10, color: G.muted }}>A4 · {TEMPLATES.find(t => t.id === template)?.label} · <span style={{ color: G.accent }}>données sauvegardées auto</span></span>
          </div>
          <div style={{ background: G.white, borderRadius: 8, boxShadow: '0 12px 48px rgba(0,0,0,0.6)', overflow: 'hidden', minHeight: 640 }}>
            <CV d={data} />
          </div>
          <div style={{ fontSize: 10, color: G.muted, textAlign: 'center' }}>
            Clique sur "Exporter PDF" puis dans le dialogue d'impression choisis "Enregistrer en PDF"
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Root ───────────────────────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState('home');
  return page === 'home'
    ? <Home onStart={() => setPage('editor')} />
    : <Editor onHome={() => setPage('home')} />;
}
