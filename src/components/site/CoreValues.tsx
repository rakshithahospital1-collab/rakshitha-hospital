import { useEffect, useRef, useState } from "react";

export type CoreValue = {
  letter: string;
  title: string;
  text: string;
};

/**
 * Classic acrostic list: the hospital name is spelled down the left in serif
 * capitals, each letter paired with its value on a hairline-ruled row.
 * Rows fade up in sequence the first time the section scrolls into view.
 */
export function CoreValues({ values }: { values: CoreValue[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    console.log("[cv] effect", !!el);
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={ref} className="mt-10 border-t border-border">
      {values.map((v, i) => (
        <li
          key={`${v.letter}-${v.title}`}
          style={visible ? { animationDelay: `${i * 70}ms` } : undefined}
          className={`value-row group grid grid-cols-[3.25rem_minmax(0,1fr)] items-baseline gap-x-5 border-b border-border py-6 sm:grid-cols-[4.5rem_14rem_minmax(0,1fr)] sm:gap-x-8 ${
            visible ? "value-row-in" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className="font-serif text-4xl leading-none font-semibold text-primary/85 transition-colors duration-300 group-hover:text-accent sm:text-5xl"
          >
            {v.letter}
          </span>
          <h3 className="text-lg text-foreground sm:text-xl">{v.title}</h3>
          <p className="col-start-2 mt-2 text-sm text-muted-foreground sm:col-start-3 sm:mt-0 sm:text-base">
            {v.text}
          </p>
        </li>
      ))}
    </ol>
  );
}
