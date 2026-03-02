export function exportPDF(templateId, d) {
  const html = buildPDFHtml(templateId, d);
  const win = window.open('', '_blank');
  if (!win) { alert('Autorisez les popups pour exporter en PDF.'); return; }
  win.document.write(html);
  win.document.close();
  setTimeout(() => { win.focus(); win.print(); }, 700);
}

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildPDFHtml(tpl, d) {
  const styles = {
    minimal: `
      body{font-family:Georgia,serif;color:#111;margin:0;padding:52px 56px;box-sizing:border-box}
      h1{font-size:32px;font-weight:700;letter-spacing:-0.02em;margin:0 0 4px}
      .sub{font-size:14px;color:#666;margin-bottom:18px}
      .contact{display:flex;gap:18px;font-size:11px;color:#888;padding-bottom:18px;border-bottom:2px solid #111;flex-wrap:wrap;margin-bottom:0}
      .sec{font-family:monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;border-bottom:1px solid #ddd;padding-bottom:5px;margin:24px 0 10px}
      p{font-size:13px;color:#333;line-height:1.75;margin:0 0 6px}
      .et{font-weight:700;font-size:13px}.em{font-size:11px;color:#888;margin-bottom:3px}.ei{margin-bottom:14px}
      @media print{body{padding:24px 36px}@page{margin:1cm}}`,

    bold: `
      body{margin:0;font-family:'Helvetica Neue',Helvetica,sans-serif;display:flex;min-height:100vh}
      .side{width:210px;background:#1a1a2e;padding:40px 24px;color:#fff;flex-shrink:0;box-sizing:border-box}
      .main{flex:1;padding:40px 36px;background:#fff;color:#111;box-sizing:border-box}
      .sn{font-size:22px;font-weight:800;color:#fff;margin-bottom:6px;line-height:1.1}
      .st{font-size:11px;color:#8888cc;text-transform:uppercase;letter-spacing:.1em;margin-bottom:28px}
      .sc{font-size:9px;letter-spacing:.18em;text-transform:uppercase;color:#8888cc;margin:18px 0 5px}
      .sv{font-size:11px;color:#ccc;line-height:1.6;word-break:break-word}
      .acc{width:28px;height:4px;background:#c8f135;border-radius:2px;margin-bottom:20px}
      .ms{font-size:9px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:#1a1a2e;border-bottom:2px solid #1a1a2e;padding-bottom:4px;margin:24px 0 12px}
      .et{font-weight:700;font-size:13px}.em{font-size:10px;color:#888;margin-bottom:3px}.ei{margin-bottom:16px}
      p{font-size:12px;color:#333;line-height:1.7;margin:0 0 4px}
      @media print{body{display:flex}@page{margin:0}}`,

    editorial: `
      body{font-family:'Times New Roman',Times,serif;color:#111;background:#fafaf7;margin:0;padding:48px 52px;box-sizing:border-box}
      .hd{border-bottom:4px solid #e84c00;padding-bottom:20px;margin-bottom:24px}
      h1{font-size:44px;font-weight:900;letter-spacing:-.04em;text-transform:uppercase;margin:0;line-height:1}
      .sub{font-size:13px;color:#e84c00;letter-spacing:.12em;text-transform:uppercase;margin-top:8px}
      .contact{display:flex;gap:20px;font-size:11px;color:#888;margin-top:12px;flex-wrap:wrap}
      .grid{display:grid;grid-template-columns:1fr 220px;gap:32px}
      .sec{font-family:monospace;font-size:9px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:#e84c00;margin:20px 0 8px}
      p{font-size:12px;color:#333;line-height:1.8;margin:0 0 6px}
      .et{font-weight:700;font-size:13px}.em{font-size:10px;color:#888;margin-bottom:3px}.ei{margin-bottom:14px}
      .tag{display:inline-block;border:1px solid #ddd;border-radius:2px;padding:2px 8px;font-size:10px;color:#555;margin:2px}
      @media print{body{padding:24px 36px;background:#fafaf7}@page{margin:.5cm}}`,
  };

  const bodies = {
    minimal: `
      <h1>${esc(d.info.name)}</h1>
      <div class="sub">${esc(d.info.title)}</div>
      <div class="contact">
        ${d.info.email ? `<span>✉ ${esc(d.info.email)}</span>` : ''}
        ${d.info.phone ? `<span>✆ ${esc(d.info.phone)}</span>` : ''}
        ${d.info.location ? `<span>⌖ ${esc(d.info.location)}</span>` : ''}
        ${d.info.linkedin ? `<span>in ${esc(d.info.linkedin)}</span>` : ''}
      </div>
      ${d.summary ? `<div class="sec">Profil</div><p>${esc(d.summary)}</p>` : ''}
      ${d.experiences.length ? `<div class="sec">Expériences</div>${d.experiences.map(e => `
        <div class="ei">
          <div class="et">${esc(e.role)}${e.company ? ` — ${esc(e.company)}` : ''}</div>
          <div class="em">${esc(e.period)}</div>
          <p>${esc(e.desc)}</p>
        </div>`).join('')}` : ''}
      ${d.education.length ? `<div class="sec">Formation</div>${d.education.map(e => `
        <div class="ei">
          <div class="et">${esc(e.degree)}</div>
          <div class="em">${esc(e.school)} · ${esc(e.period)}</div>
        </div>`).join('')}` : ''}
      ${d.skills ? `<div class="sec">Compétences</div><p>${esc(d.skills)}</p>` : ''}`,

    bold: `
      <div class="side">
        <div class="acc"></div>
        <div class="sn">${esc(d.info.name)}</div>
        <div class="st">${esc(d.info.title)}</div>
        ${d.info.email ? `<div class="sc">Email</div><div class="sv">${esc(d.info.email)}</div>` : ''}
        ${d.info.phone ? `<div class="sc">Téléphone</div><div class="sv">${esc(d.info.phone)}</div>` : ''}
        ${d.info.location ? `<div class="sc">Localisation</div><div class="sv">${esc(d.info.location)}</div>` : ''}
        ${d.info.linkedin ? `<div class="sc">LinkedIn</div><div class="sv">${esc(d.info.linkedin)}</div>` : ''}
        ${d.skills ? `<div class="sc">Compétences</div>${d.skills.split(',').map(s => `<div class="sv">· ${esc(s.trim())}</div>`).join('')}` : ''}
      </div>
      <div class="main">
        ${d.summary ? `<div class="ms">Profil</div><p>${esc(d.summary)}</p>` : ''}
        ${d.experiences.length ? `<div class="ms">Expériences</div>${d.experiences.map(e => `
          <div class="ei">
            <div class="et">${esc(e.role)}</div>
            <div class="em">${esc(e.company)} · ${esc(e.period)}</div>
            <p>${esc(e.desc)}</p>
          </div>`).join('')}` : ''}
        ${d.education.length ? `<div class="ms">Formation</div>${d.education.map(e => `
          <div class="ei">
            <div class="et">${esc(e.degree)}</div>
            <div class="em">${esc(e.school)} · ${esc(e.period)}</div>
          </div>`).join('')}` : ''}
      </div>`,

    editorial: `
      <div class="hd">
        <h1>${esc(d.info.name)}</h1>
        <div class="sub">${esc(d.info.title)}</div>
        <div class="contact">
          ${d.info.email ? `<span>${esc(d.info.email)}</span>` : ''}
          ${d.info.phone ? `<span>${esc(d.info.phone)}</span>` : ''}
          ${d.info.location ? `<span>${esc(d.info.location)}</span>` : ''}
          ${d.info.linkedin ? `<span>${esc(d.info.linkedin)}</span>` : ''}
        </div>
      </div>
      <div class="grid">
        <div>
          ${d.summary ? `<div class="sec">Profil</div><p>${esc(d.summary)}</p>` : ''}
          ${d.experiences.length ? `<div class="sec">Expériences</div>${d.experiences.map(e => `
            <div class="ei">
              <div class="et">${esc(e.role)}</div>
              <div class="em">${esc(e.company)} · ${esc(e.period)}</div>
              <p>${esc(e.desc)}</p>
            </div>`).join('')}` : ''}
        </div>
        <div>
          ${d.education.length ? `<div class="sec">Formation</div>${d.education.map(e => `
            <div class="ei">
              <div class="et">${esc(e.degree)}</div>
              <div class="em">${esc(e.school)}</div>
              <div style="font-size:10px;color:#aaa">${esc(e.period)}</div>
            </div>`).join('')}` : ''}
          ${d.skills ? `<div class="sec">Compétences</div><div>${d.skills.split(',').map(s => `<span class="tag">${esc(s.trim())}</span>`).join('')}</div>` : ''}
        </div>
      </div>`,
  };

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>CV — ${esc(d.info.name)}</title>
  <style>${styles[tpl]}</style>
</head>
<body>${bodies[tpl]}</body>
</html>`;
}
