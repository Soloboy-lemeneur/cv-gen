import React from 'react';

/* ── Template 1 : Minimal ─────────────────────────────────────────────────── */
export function TemplateMinimal({ d }) {
  const s = {
    root: { fontFamily: 'Georgia,serif', color: '#111', padding: '48px 52px', background: '#fff' },
    name: { fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 3 },
    title: { fontSize: 14, color: '#666', marginBottom: 16 },
    contact: { display: 'flex', gap: 16, fontSize: 11, color: '#888', paddingBottom: 16, borderBottom: '2px solid #111', flexWrap: 'wrap' },
    sec: { fontFamily: 'monospace', fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 700, borderBottom: '1px solid #ddd', paddingBottom: 5, margin: '22px 0 10px' },
    text: { fontSize: 13, color: '#333', lineHeight: 1.75 },
    et: { fontWeight: 700, fontSize: 13 },
    em: { fontSize: 11, color: '#888', marginBottom: 3 },
    ei: { marginBottom: 14 },
  };
  return (
    <div style={s.root}>
      <div style={s.name}>{d.info.name || 'Votre Nom'}</div>
      <div style={s.title}>{d.info.title}</div>
      <div style={s.contact}>
        {d.info.email && <span>✉ {d.info.email}</span>}
        {d.info.phone && <span>✆ {d.info.phone}</span>}
        {d.info.location && <span>⌖ {d.info.location}</span>}
        {d.info.linkedin && <span>in {d.info.linkedin}</span>}
      </div>
      {d.summary && <><div style={s.sec}>Profil</div><div style={s.text}>{d.summary}</div></>}
      {d.experiences.length > 0 && (
        <><div style={s.sec}>Expériences</div>
          {d.experiences.map(e => (
            <div key={e.id} style={s.ei}>
              <div style={s.et}>{e.role}{e.company ? ` — ${e.company}` : ''}</div>
              <div style={s.em}>{e.period}</div>
              <div style={s.text}>{e.desc}</div>
            </div>
          ))}
        </>
      )}
      {d.education.length > 0 && (
        <><div style={s.sec}>Formation</div>
          {d.education.map(e => (
            <div key={e.id} style={s.ei}>
              <div style={s.et}>{e.degree}</div>
              <div style={s.em}>{e.school} · {e.period}</div>
            </div>
          ))}
        </>
      )}
      {d.skills && <><div style={s.sec}>Compétences</div><div style={s.text}>{d.skills}</div></>}
    </div>
  );
}

/* ── Template 2 : Bold ────────────────────────────────────────────────────── */
export function TemplateBold({ d }) {
  const side = { width: 200, background: '#1a1a2e', padding: '36px 22px', color: '#fff', flexShrink: 0 };
  const main = { flex: 1, padding: '36px 32px', background: '#fff', color: '#111' };
  const s = {
    root: { display: 'flex', fontFamily: "'Helvetica Neue',Helvetica,sans-serif", minHeight: 580 },
    sn: { fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 5, lineHeight: 1.1 },
    st: { fontSize: 10, color: '#8888cc', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 24 },
    sc: { fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: '#8888cc', margin: '16px 0 5px' },
    sv: { fontSize: 11, color: '#ccc', lineHeight: 1.6 },
    acc: { width: 24, height: 4, background: '#c8f135', borderRadius: 2, marginBottom: 18 },
    ms: { fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', fontWeight: 700, color: '#1a1a2e', borderBottom: '2px solid #1a1a2e', paddingBottom: 4, margin: '22px 0 10px' },
    et: { fontWeight: 700, fontSize: 13 },
    em: { fontSize: 10, color: '#888', marginBottom: 3 },
    ei: { marginBottom: 14 },
    text: { fontSize: 12, color: '#333', lineHeight: 1.7 },
  };
  return (
    <div style={s.root}>
      <div style={side}>
        <div style={s.acc} />
        <div style={s.sn}>{d.info.name || 'Votre Nom'}</div>
        <div style={s.st}>{d.info.title}</div>
        {d.info.email && <><div style={s.sc}>Email</div><div style={s.sv}>{d.info.email}</div></>}
        {d.info.phone && <><div style={s.sc}>Tél.</div><div style={s.sv}>{d.info.phone}</div></>}
        {d.info.location && <><div style={s.sc}>Ville</div><div style={s.sv}>{d.info.location}</div></>}
        {d.info.linkedin && <><div style={s.sc}>LinkedIn</div><div style={s.sv}>{d.info.linkedin}</div></>}
        {d.skills && <><div style={s.sc}>Skills</div>{d.skills.split(',').map((sk, i) => <div key={i} style={s.sv}>· {sk.trim()}</div>)}</>}
      </div>
      <div style={main}>
        {d.summary && <><div style={s.ms}>Profil</div><div style={s.text}>{d.summary}</div></>}
        {d.experiences.length > 0 && (
          <><div style={s.ms}>Expériences</div>
            {d.experiences.map(e => (
              <div key={e.id} style={s.ei}>
                <div style={s.et}>{e.role}</div>
                <div style={s.em}>{e.company} · {e.period}</div>
                <div style={s.text}>{e.desc}</div>
              </div>
            ))}
          </>
        )}
        {d.education.length > 0 && (
          <><div style={s.ms}>Formation</div>
            {d.education.map(e => (
              <div key={e.id} style={s.ei}>
                <div style={s.et}>{e.degree}</div>
                <div style={s.em}>{e.school} · {e.period}</div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

/* ── Template 3 : Éditorial ───────────────────────────────────────────────── */
export function TemplateEditorial({ d }) {
  const s = {
    root: { fontFamily: "'Times New Roman',Times,serif", color: '#111', background: '#fafaf7', padding: '44px 48px' },
    hd: { borderBottom: '4px solid #e84c00', paddingBottom: 18, marginBottom: 22 },
    name: { fontSize: 40, fontWeight: 900, letterSpacing: '-.04em', textTransform: 'uppercase', lineHeight: 1 },
    title: { fontSize: 12, color: '#e84c00', letterSpacing: '.12em', textTransform: 'uppercase', marginTop: 7 },
    contact: { display: 'flex', gap: 18, fontSize: 11, color: '#888', marginTop: 10, flexWrap: 'wrap' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 200px', gap: 28 },
    sec: { fontFamily: 'monospace', fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', fontWeight: 700, color: '#e84c00', margin: '18px 0 8px' },
    text: { fontSize: 12, color: '#333', lineHeight: 1.8 },
    et: { fontWeight: 700, fontSize: 13 },
    em: { fontSize: 10, color: '#888', marginBottom: 3 },
    ei: { marginBottom: 12 },
    tag: { display: 'inline-block', border: '1px solid #ddd', borderRadius: 2, padding: '2px 7px', fontSize: 10, color: '#555', margin: 2 },
  };
  return (
    <div style={s.root}>
      <div style={s.hd}>
        <div style={s.name}>{d.info.name || 'Votre Nom'}</div>
        <div style={s.title}>{d.info.title}</div>
        <div style={s.contact}>
          {d.info.email && <span>{d.info.email}</span>}
          {d.info.phone && <span>{d.info.phone}</span>}
          {d.info.location && <span>{d.info.location}</span>}
          {d.info.linkedin && <span>{d.info.linkedin}</span>}
        </div>
      </div>
      <div style={s.grid}>
        <div>
          {d.summary && <><div style={s.sec}>Profil</div><div style={s.text}>{d.summary}</div></>}
          {d.experiences.length > 0 && (
            <><div style={s.sec}>Expériences</div>
              {d.experiences.map(e => (
                <div key={e.id} style={s.ei}>
                  <div style={s.et}>{e.role}</div>
                  <div style={s.em}>{e.company} · {e.period}</div>
                  <div style={s.text}>{e.desc}</div>
                </div>
              ))}
            </>
          )}
        </div>
        <div>
          {d.education.length > 0 && (
            <><div style={s.sec}>Formation</div>
              {d.education.map(e => (
                <div key={e.id} style={s.ei}>
                  <div style={s.et}>{e.degree}</div>
                  <div style={s.em}>{e.school}</div>
                  <div style={{ fontSize: 10, color: '#aaa' }}>{e.period}</div>
                </div>
              ))}
            </>
          )}
          {d.skills && (
            <><div style={s.sec}>Compétences</div>
              <div>{d.skills.split(',').map((sk, i) => <span key={i} style={s.tag}>{sk.trim()}</span>)}</div>
            </>
          )}
          {d.info.linkedin && <><div style={s.sec}>LinkedIn</div><div style={{ fontSize: 11, color: '#555' }}>{d.info.linkedin}</div></>}
        </div>
      </div>
    </div>
  );
}
