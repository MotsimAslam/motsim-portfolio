const collections = {
  experiences: { label: 'Professional Experience', fields: ['title', 'company', 'location', 'period', 'type', 'description', 'responsibilities', 'skills'] },
  publications: { label: 'Research Papers', fields: ['title', 'authors', 'date', 'publisher', 'tags', 'description', 'link'] },
  projects: { label: 'Projects', fields: ['title', 'domain', 'platform', 'description', 'techStack', 'demo', 'github', 'image'] },
  certificates: { label: 'Certificates & Achievements', fields: ['title', 'issuer', 'date', 'description', 'image', 'link'] }
};
const adminKey = '7k3p';
let content = { experiences: [], publications: [], projects: [], certificates: [] };
const status = document.querySelector('#save-status');
const message = (text, error = false) => { status.textContent = text; status.style.color = error ? '#ff8f9b' : ''; };
const valueFor = (item, field) => Array.isArray(item[field]) ? item[field].join(' · ') : (item[field] || '');
const render = () => {
  const editor = document.querySelector('#editor');
  editor.innerHTML = Object.entries(collections).map(([key, config], sectionIndex) => `
    <section class="admin-card" data-section="${key}">
      <div class="card-heading"><span>${String(sectionIndex + 1).padStart(2, '0')}</span><h2>${config.label}</h2></div>
      <div class="cms-list">${content[key].map((item, index) => `<article class="cms-row"><strong>${item.title || `Untitled ${index + 1}`}</strong><span>${item.company || item.publisher || item.issuer || item.platform || ''}</span><div><button type="button" data-edit="${key}" data-index="${index}">Edit</button><button type="button" class="danger" data-delete="${key}" data-index="${index}">Delete</button></div></article>`).join('')}</div>
      <button type="button" class="primary add-item" data-add="${key}">+ Add ${config.label.replace(/s$/, '')}</button>
    </section>`).join('');
  editor.querySelectorAll('[data-add]').forEach((button) => button.addEventListener('click', () => openEditor(button.dataset.add)));
  editor.querySelectorAll('[data-edit]').forEach((button) => button.addEventListener('click', () => openEditor(button.dataset.edit, Number(button.dataset.index))));
  editor.querySelectorAll('[data-delete]').forEach((button) => button.addEventListener('click', () => { content[button.dataset.delete].splice(Number(button.dataset.index), 1); render(); message('Item deleted locally. Click Publish changes.'); }));
};
const openEditor = (key, index = -1) => {
  const config = collections[key];
  const item = index >= 0 ? content[key][index] : {};
  const fields = config.fields.map((field) => `<label>${field}<input name="${field}" value="${String(valueFor(item, field)).replaceAll('"', '&quot;')}" placeholder="${field === 'link' || field === 'image' ? 'https://...' : ''}" /></label>`).join('');
  const modal = document.createElement('div');
  modal.className = 'cms-modal';
  modal.innerHTML = `<div class="cms-dialog"><h2>${index >= 0 ? 'Edit' : 'Add'} ${config.label.replace(/s$/, '')}</h2><form>${fields}<div class="admin-actions"><button type="button" data-cancel>Cancel</button><button class="primary">Save item</button></div></form></div>`;
  document.body.appendChild(modal);
  modal.querySelector('[data-cancel]').onclick = () => modal.remove();
  modal.querySelector('form').onsubmit = (event) => { event.preventDefault(); const data = Object.fromEntries(new FormData(event.target).entries()); ['responsibilities', 'skills', 'tags', 'techStack'].forEach((field) => { if (field in data) data[field] = String(data[field]).split('·').map((v) => v.trim()).filter(Boolean); }); if (index >= 0) content[key][index] = data; else content[key].push(data); modal.remove(); render(); message('Item saved locally. Click Publish changes.'); };
};
const load = async () => { try { const response = await fetch('/api/content'); content = { ...content, ...(await response.json()) }; render(); message('Connected. Add, edit or delete any item, then publish.'); } catch { render(); message('Could not load shared content.', true); } };
const publish = async () => { message('Publishing to GitHub...'); try { const response = await fetch('/api/content', { method: 'PUT', headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey }, body: JSON.stringify(content) }); const result = await response.json(); if (!response.ok) throw new Error(result.error); content = result.content; render(); message('Published. Vercel will rebuild the portfolio automatically.'); } catch (error) { message(error.message || 'Publish failed.', true); } };
document.querySelector('.admin-intro p').textContent = 'Manage shared portfolio content. Changes become live after publishing.';
document.querySelector('#admin-form').innerHTML = '<div id="editor"></div><section class="admin-card"><div class="card-heading"><span>99</span><h2>Publish changes</h2></div><p class="hint">Add, edit or delete records above. Publishing commits the content to GitHub and triggers a Vercel deployment.</p><div class="admin-actions"><button type="button" class="primary" id="publish">Publish changes</button></div></section>';
document.querySelector('#publish').onclick = publish;
load();
