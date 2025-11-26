'use client';

import React, { useState, KeyboardEvent, useRef } from 'react';

export default function SkillsChips({
  value,
  onChange,
}: {
  value: string[];
  onChange: (updated: string[]) => void;
}) {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Add skill
  const addSkill = () => {
    const skill = input.trim();
    if (!skill) return;
    if (value.includes(skill)) return; // no duplicates
    onChange([...value, skill]);
    setInput('');
  };

  // Remove skill
  const removeSkill = (index: number) => {
    const updated = [...value];
    updated.splice(index, 1);
    onChange(updated);
  };

  // Add skill when pressing Enter
  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div>
      {/* SKILL TAGS */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
          marginBottom: 10,
        }}
      >
        {value.map((skill, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(74,99,231,0.25)',
              padding: '6px 12px',
              borderRadius: 8,
              color: '#fff',
              fontSize: 14,
            }}
          >
            {skill}
            <button
              type="button"
              onClick={() => removeSkill(index)}
              style={{
                marginLeft: 8,
                border: 'none',
                background: 'transparent',
                color: '#fff',
                cursor: 'pointer',
                fontSize: 14,
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* INPUT BOX */}
      <input
        ref={inputRef}
        type="text"
        placeholder="Type a skill and press Enter"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        style={{
          width: '100%',
          padding: '8px 12px',
          borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.15)',
          background: 'rgba(255,255,255,0.05)',
          color: '#fff',
        }}
      />

      <div style={{ marginTop: 10 }}>
        <button className="btn-secondary" type="button" onClick={addSkill}>
          Add Skill
        </button>
      </div>
    </div>
  );
}
