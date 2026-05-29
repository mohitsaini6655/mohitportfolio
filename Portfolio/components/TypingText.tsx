"use client";

import { useEffect, useState } from "react";

type TypingTextProps = {
  words: string[];
};

export function TypingText({ words }: TypingTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [letterCount, setLetterCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const pause = !deleting && letterCount === word.length ? 1100 : 0;
    const delay = deleting ? 42 : 74;

    const timer = window.setTimeout(() => {
      if (!deleting && letterCount < word.length) {
        setLetterCount((value) => value + 1);
        return;
      }

      if (!deleting && letterCount === word.length) {
        setDeleting(true);
        return;
      }

      if (deleting && letterCount > 0) {
        setLetterCount((value) => value - 1);
        return;
      }

      setDeleting(false);
      setWordIndex((value) => (value + 1) % words.length);
    }, delay + pause);

    return () => window.clearTimeout(timer);
  }, [deleting, letterCount, wordIndex, words]);

  return (
    <span className="inline-flex min-h-[1.4em] items-center text-gradient">
      {words[wordIndex].slice(0, letterCount)}
      <span className="ml-1 h-[1em] w-0.5 animate-pulse bg-ion" />
    </span>
  );
}
