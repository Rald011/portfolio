import { Fragment, type CSSProperties } from "react";

export default function MaskText({ text }: { text: string }) {
  const words = text.split(" ");

  return (
    <>
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          <span className="mask-word">
            <span
              className="mask-word-inner"
              style={{ "--d": `${wordIndex * 55}ms` } as CSSProperties}
            >
              {word}
            </span>
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
