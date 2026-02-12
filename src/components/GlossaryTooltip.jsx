import React, { useState, useRef, useEffect, useCallback } from "react";
import { GLOSSARY } from "../data/glossary";

// Sort terms by length (longest first) so "UN-Kinderrechtskonvention" matches before "Konvention"
const SORTED = [...GLOSSARY].sort((a, b) => b.term.length - a.term.length);
// Lowercase stems for starts-with matching (min 4 chars)
const STEMS = SORTED.map((g) => g.term.toLowerCase());

// Find glossary entry for a word using starts-with matching
// e.g. "Rechte" matches "Recht", "Bildungs-" matches "Bildung", "Verträge" matches "Vertrag"
function findEntry(word) {
  const lw = word.toLowerCase();
  for (let i = 0; i < SORTED.length; i++) {
    const stem = STEMS[i];
    // Exact match
    if (lw === stem) return SORTED[i];
    // Word starts with term (term must be >= 4 chars)
    if (stem.length >= 4 && lw.startsWith(stem)) return SORTED[i];
    // Term starts with word (word must be >= 4 chars)
    if (lw.length >= 4 && stem.startsWith(lw)) return SORTED[i];
  }
  return null;
}

// Split text into words while preserving whitespace and punctuation as separate tokens
function tokenize(text) {
  // Match: word characters (including umlauts/hyphens), or non-word sequences
  return text.match(/[\wÄäÖöÜüß-]+|[^\wÄäÖöÜüß-]+/g) || [text];
}

function Tooltip({ term, def, anchorRef, onClose }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ top: true });

  useEffect(() => {
    // Position tooltip near the word
    if (anchorRef?.current && ref.current) {
      const wr = anchorRef.current.getBoundingClientRect();
      const vp = window.innerHeight;
      // If word is in top half, show tooltip below; otherwise above
      setPos({ top: wr.top > vp / 2 });
    }
  }, [anchorRef]);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, [onClose]);

  const style = pos.top
    ? { bottom: "calc(100% + 6px)", top: "auto" }
    : { top: "calc(100% + 6px)", bottom: "auto" };

  return (
    <span
      ref={ref}
      style={{
        position: "absolute",
        left: "50%",
        transform: "translateX(-50%)",
        ...style,
        background: "linear-gradient(135deg,#1A1050,#251560)",
        border: "2px solid rgba(155,93,229,.35)",
        borderRadius: 12,
        padding: "10px 14px",
        minWidth: 200,
        maxWidth: 300,
        zIndex: 500,
        animation: "popIn .15s",
        boxShadow: "0 6px 24px rgba(0,0,0,.7)",
        pointerEvents: "auto",
        textAlign: "left",
      }}
    >
      <div
        style={{
          fontSize: 13,
          fontWeight: 800,
          color: "#C9A0FF",
          fontFamily: "'Lilita One'",
          marginBottom: 3,
        }}
      >
        {term}
      </div>
      <div
        style={{
          fontSize: 12,
          color: "rgba(255,255,255,.75)",
          lineHeight: 1.5,
          fontWeight: 500,
          fontFamily: "'Fredoka'",
        }}
      >
        {def}
      </div>
    </span>
  );
}

function GlossaryWord({ word, entry, active, onToggle }) {
  const spanRef = useRef(null);
  const close = useCallback(() => onToggle(false), [onToggle]);

  return (
    <span style={{ position: "relative", display: "inline" }}>
      <span
        ref={spanRef}
        onClick={(e) => {
          e.stopPropagation();
          onToggle(!active);
        }}
        style={{
          borderBottom: "1.5px dotted rgba(185,131,255,.4)",
          color: "rgba(255,255,255,.95)",
          cursor: "pointer",
          transition: "color .15s",
        }}
      >
        {word}
      </span>
      {active && (
        <Tooltip
          term={entry.term}
          def={entry.def}
          anchorRef={spanRef}
          onClose={close}
        />
      )}
    </span>
  );
}

export default function GlossaryText({ text }) {
  const [activeIdx, setActiveIdx] = useState(null);

  if (!text || typeof text !== "string") return text || null;

  const tokens = tokenize(text);

  return (
    <>
      {tokens.map((token, i) => {
        const entry = findEntry(token);
        if (!entry) return <span key={i}>{token}</span>;
        return (
          <GlossaryWord
            key={i}
            word={token}
            entry={entry}
            active={activeIdx === i}
            onToggle={(open) => setActiveIdx(open ? i : null)}
          />
        );
      })}
    </>
  );
}
