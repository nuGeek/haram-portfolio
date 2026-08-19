import { aboutParagraphs, aboutHighlights } from '../utils/data';

function highlightText(text, words = []) {
  if (!words.length) return text;

  const pattern = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  const parts = text.split(pattern);

  return parts.map((part, i) =>
    words.some((w) => w.toLowerCase() === part.toLowerCase()) ? (
      <span key={`${part}-${i}`} className="highlight">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default function AboutText() {
  return (
    <div className="space-y-5 text-base leading-relaxed text-slate sm:text-lg">
      {aboutParagraphs.map((paragraph, index) => (
        <p key={index}>{highlightText(paragraph, aboutHighlights[index] || [])}</p>
      ))}
    </div>
  );
}
