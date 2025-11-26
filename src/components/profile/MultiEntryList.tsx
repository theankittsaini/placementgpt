'use client';

import React from 'react';

type FieldDef = {
  name: string;
  label: string;
  type?: 'text' | 'textarea';
};

type Props = {
  value: Array<Record<string, any>>;
  onChange: (v: Array<Record<string, any>>) => void;
  fields: FieldDef[];
  placeholder?: Record<string, string>;
};

export default function MultiEntryList({ value = [], onChange, fields, placeholder = {} }: Props) {
  const addItem = () => {
    const newItem: Record<string, any> = {};
    fields.forEach((f) => {
      newItem[f.name] = placeholder[f.name] || '';
    });
    onChange([...(value || []), newItem]);
  };

  const updateItem = (index: number, key: string, val: any) => {
    const copy = [...(value || [])];
    copy[index] = { ...(copy[index] || {}), [key]: val };
    onChange(copy);
  };

  const removeItem = (index: number) => {
    const copy = [...(value || [])];
    copy.splice(index, 1);
    onChange(copy);
  };

  return (
    <div>
      {(value || []).map((item, idx) => (
        <div
          key={idx}
          style={{
            padding: 12,
            borderRadius: 8,
            background: 'rgba(255,255,255,0.02)',
            marginBottom: 12,
            border: '1px solid rgba(255,255,255,0.04)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <strong style={{ color: '#fff' }}>Entry {idx + 1}</strong>
            <div>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => removeItem(idx)}
                style={{ marginLeft: 8 }}
              >
                Remove
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 8 }}>
            {fields.map((f) => (
              <label key={f.name} style={{ color: '#cfd6ff' }}>
                <div style={{ marginBottom: 6, fontWeight: 600 }}>{f.label}</div>
                {f.type === 'textarea' ? (
                  <textarea
                    rows={3}
                    value={item[f.name] ?? ''}
                    onChange={(e) => updateItem(idx, f.name, e.target.value)}
                    style={{
                      width: '100%',
                      padding: 8,
                      borderRadius: 8,
                      border: '1px solid rgba(255,255,255,0.08)',
                      background: 'rgba(255,255,255,0.03)',
                      color: '#fff',
                    }}
                  />
                ) : (
                  <input
                    value={item[f.name] ?? ''}
                    onChange={(e) => updateItem(idx, f.name, e.target.value)}
                    style={{
                      width: '100%',
                      padding: 8,
                      borderRadius: 8,
                      border: '1px solid rgba(255,255,255,0.08)',
                      background: 'rgba(255,255,255,0.03)',
                      color: '#fff',
                    }}
                  />
                )}
              </label>
            ))}
          </div>
        </div>
      ))}

      <div>
        <button type="button" className="btn-primary" onClick={addItem}>
          Add New
        </button>
      </div>
    </div>
  );
}
