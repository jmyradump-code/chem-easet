import React from 'react';

interface ChemTextProps {
  text: string;
  className?: string;
}

/**
 * Cleanly formats chemistry equations, derivations, isotopes, and formulas
 * into proper HTML <sub> and <sup> tags—ensuring underscores (_) and carets (^)
 * are never displayed raw to the user.
 */
export const ChemText: React.FC<ChemTextProps> = ({ text, className = '' }) => {
  if (!text) return null;

  const tokens: React.ReactNode[] = [];
  let i = 0;
  let keyCounter = 0;

  const pushText = (str: string) => {
    if (!str) return;
    tokens.push(<React.Fragment key={`t-${keyCounter++}`}>{str}</React.Fragment>);
  };

  let buffer = '';
  const flushBuffer = () => {
    if (buffer) {
      pushText(buffer);
      buffer = '';
    }
  };

  while (i < text.length) {
    const ch = text[i];

    // 1. Explicit brace group: _{...} or ^{...}
    if ((ch === '_' || ch === '^') && text[i + 1] === '{') {
      const closeIdx = text.indexOf('}', i + 2);
      if (closeIdx !== -1) {
        flushBuffer();
        const inner = text.slice(i + 2, closeIdx);
        if (ch === '_') {
          tokens.push(
            <sub key={`sub-${keyCounter++}`} className="text-[0.72em] leading-none align-baseline relative top-[0.22em] font-semibold">
              {inner}
            </sub>
          );
        } else {
          tokens.push(
            <sup key={`sup-${keyCounter++}`} className="text-[0.72em] leading-none align-baseline relative -top-[0.36em] font-semibold">
              {inner}
            </sup>
          );
        }
        i = closeIdx + 1;
        continue;
      }
    }

    // 2. Unbraced underscore or caret: _abc or ^abc (stops at space, operator, punctuation)
    if ((ch === '_' || ch === '^') && i + 1 < text.length) {
      const rest = text.slice(i + 1);
      const m = rest.match(/^([A-Za-z0-9Δδ°+−/-]+?)(?=$|[\s,.;:()[\]=×·*])/);
      if (m && m[1]) {
        flushBuffer();
        const inner = m[1];
        if (ch === '_') {
          tokens.push(
            <sub key={`sub-${keyCounter++}`} className="text-[0.72em] leading-none align-baseline relative top-[0.22em] font-semibold">
              {inner}
            </sub>
          );
        } else {
          tokens.push(
            <sup key={`sup-${keyCounter++}`} className="text-[0.72em] leading-none align-baseline relative -top-[0.36em] font-semibold">
              {inner}
            </sup>
          );
        }
        i += 1 + inner.length;
        continue;
      }
    }

    // 3. Chemical formula digit subscript right after an element letter or ')' (e.g., H2O, Ca(OH)2, C6H12O6)
    // Only triggers when preceded by A-Za-z or ) and NOT inside decimal numbers or words like Level1
    if (/[0-9]/.test(ch) && i > 0) {
      const prev = text[i - 1];
      const prevTwo = i >= 2 ? text.slice(i - 2, i) : '';
      const isAfterElementOrParen =
        (/[a-z)]/.test(prev) && !/(Level|Module|Unit|pH|log|sin|cos|Step|Part)/i.test(text.slice(Math.max(0, i - 6), i))) ||
        /^(H|B|C|N|O|F|P|S|K|V|Y|I|W|U)$/.test(prev);
      const notDecimalBefore = prev !== '.' && !/[0-9]/.test(prev);
      const isStandardChemPrefix =
        isAfterElementOrParen &&
        notDecimalBefore &&
        !/^(C-|H-|O-|N-|S-|pH|pK)/i.test(prevTwo);

      if (isStandardChemPrefix) {
        const digitMatch = text.slice(i).match(/^[0-9]+/);
        if (digitMatch) {
          const digits = digitMatch[0];
          const afterIdx = i + digits.length;
          const nextCh = text[afterIdx] || '';
          // Avoid matching decimals like X2.5 or years or equations like "Level 2"
          if (nextCh !== '.') {
            flushBuffer();
            tokens.push(
              <sub key={`csub-${keyCounter++}`} className="text-[0.74em] leading-none align-baseline relative top-[0.2em]">
                {digits}
              </sub>
            );
            i += digits.length;
            continue;
          }
        }
      }
    }

    buffer += ch;
    i++;
  }

  flushBuffer();

  return <span className={className}>{tokens}</span>;
};
