import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  /** Render as a centred display formula (adds a block wrapper). */
  block?: boolean;
  className?: string;
}

/** True if the string contains $...$ or $$...$$ segments. */
export const hasMath = (text: string): boolean => /\$[^$]+\$/.test(text) || /\\\(|\\\[/.test(text);

const renderTex = (tex: string, displayMode: boolean): string => {
  try {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      output: 'html',
    });
  } catch {
    return tex;
  }
};

/**
 * Renders light TeX embedded in chapter text with KaTeX.
 * Supported delimiters: $...$ (inline), $$...$$ (display), \(...\), \[...\].
 * Plain text passes through unchanged, so every existing note works without edits.
 */
export const MathText: React.FC<MathTextProps> = ({ text, block = false, className }) => {
  const html = useMemo(() => {
    const source = text ?? '';
    if (!hasMath(source)) return null;
    const escapeHtml = (s: string) =>
      s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    const re = /\$\$([^$]+)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$([^$\n]+)\$/g;
    let out = '';
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(source))) {
      out += escapeHtml(source.slice(last, m.index));
      const display = m[1] !== undefined || m[2] !== undefined;
      const tex = m[1] ?? m[2] ?? m[3] ?? m[4] ?? '';
      out += renderTex(tex.trim(), display);
      last = m.index + m[0].length;
    }
    out += escapeHtml(source.slice(last));
    return out;
  }, [text]);

  if (html === null) {
    return block ? <div className={className}>{text}</div> : <span className={className}>{text}</span>;
  }
  if (block) {
    return <div className={`mathtext ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return <span className={`mathtext ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: html }} />;
};

interface TexProps {
  tex: string;
  display?: boolean;
  className?: string;
}

/** Direct TeX render for formula boards and simulator readouts. */
export const Tex: React.FC<TexProps> = ({ tex, display = false, className }) => {
  const html = useMemo(() => renderTex(tex, display), [tex, display]);
  return (
    <span
      className={`mathtext ${display ? 'mathtext-display' : ''} ${className ?? ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
