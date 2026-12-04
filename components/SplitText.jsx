// Splits text into per-character spans for staggered reveal animations.
// Screen readers get the full text via aria-label.
export default function SplitText({ text, className, charClassName = "split-char" }) {
  const words = text.split(" ");
  return (
    <span aria-label={text} role="text" className={className}>
      {words.map((word, w) => (
        <span key={w} aria-hidden className="inline-block whitespace-nowrap">
          {[...word].map((char, c) => (
            <span key={c} className={`${charClassName} inline-block`}>
              {char}
            </span>
          ))}
          {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
