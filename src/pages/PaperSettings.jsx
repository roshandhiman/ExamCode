import { useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredPaperId } from '../data/listSetMapPaper';
import { getPracticePapers, getVisiblePapers, saveVisiblePaperIds } from '../data/questions';

export default function PaperSettings() {
  const papers = getPracticePapers().filter(p => p.id !== featuredPaperId);
  const [selected, setSelected] = useState(() => getVisiblePapers().map(p => p.id));

  function update(ids) {
    saveVisiblePaperIds(ids);
    setSelected(ids);
  }

  return (
    <section className="container paper-settings">
      <Link to="/" className="btn">← Dashboard</Link>
      <h1>Paper settings</h1>
      <p>List, Map &amp; Set is always on your dashboard. Choose which other papers to show on this device.</p>
      <div className="settings-actions">
        <button className="btn" onClick={() => update(papers.map(p => p.id))}>Show all</button>
        <button className="btn" onClick={() => update([])}>Hide all others</button>
      </div>
      <fieldset>
        <legend>Other papers</legend>
        {papers.map(p => (
          <label key={p.id}>
            <input type="checkbox" checked={selected.includes(p.id)}
              onChange={e => update(e.target.checked ? [...selected, p.id] : selected.filter(id => id !== p.id))} />
            {p.title}
          </label>
        ))}
      </fieldset>
    </section>
  );
}
