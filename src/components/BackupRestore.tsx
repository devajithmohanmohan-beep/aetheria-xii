import React, { useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';

const PREFIX = 'aetheria_';

export const BackupRestore: React.FC = () => {
  const [msg, setMsg] = useState('');
  const fileRef = useRef<HTMLInputElement | null>(null);

  const exportAll = () => {
    const data: Record<string, string | null> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(PREFIX)) data[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aetheria-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg('Backup downloaded.');
    window.setTimeout(() => setMsg(''), 2500);
  };

  const importAll = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result)) as Record<string, string | null>;
        let n = 0;
        for (const [k, v] of Object.entries(data)) {
          if (k.startsWith(PREFIX)) {
            if (v === null) localStorage.removeItem(k);
            else localStorage.setItem(k, v);
            n++;
          }
        }
        setMsg(`Restored ${n} entries. Reload to apply.`);
      } catch {
        setMsg('Invalid backup file.');
      }
      window.setTimeout(() => setMsg(''), 3500);
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <button className="hub-trigger" type="button" onClick={exportAll} title="Export all progress">
        <Download size={14} /> Backup
      </button>
      <button
        className="hub-trigger"
        type="button"
        onClick={() => fileRef.current?.click()}
        title="Restore progress from a backup file"
      >
        <Upload size={14} /> Restore
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        style={{ display: 'none' }}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) importAll(f);
          e.target.value = '';
        }}
      />
      {msg && <span style={{ fontSize: 11, color: '#94a3b8' }}>{msg}</span>}
    </div>
  );
};