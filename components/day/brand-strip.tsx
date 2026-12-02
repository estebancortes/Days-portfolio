"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { moreBrands, partners } from "@/data/featured-brands";
import { copy, type Lang } from "@/data/copy";
import { testimonials } from "@/data/testimonials";

export function BrandStrip({ lang = "en" }: { lang?: Lang }) {
  const t = copy[lang].brands;
  return (
    <section id="brands" className="brands" aria-labelledby="brands-heading">
      <div className="section-head" data-reveal>
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 id="brands-heading">{t.title}</h2>
      </div>
      <div className="marquee">
        {[0, 1].map(dup => (
          <ul key={dup} className="marquee-row" aria-hidden={dup === 1 || undefined}>
            {partners.map(([name, file, scale]) => (
              <li key={name} className="logo-tile">
                <span
                  role={dup ? undefined : "img"}
                  aria-label={dup ? undefined : name}
                  className="logo"
                  style={{ "--logo": `url("/assets/brands/${file}")`, "--logo-scale": scale } as React.CSSProperties}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="marquee marquee--names">
        {[0, 1].map(dup => (
          <ul key={dup} className="marquee-row" aria-label={dup ? undefined : t.more} aria-hidden={dup === 1 || undefined}>
            {moreBrands.map(([name, file, ratio]) => (
              <li key={name} className="logo-tile">
                {file ? (
                  <span
                    role={dup ? undefined : "img"}
                    aria-label={dup ? undefined : name}
                    className="logo-mark"
                    // Wide wordmarks get shorter, compact ones taller, so every logo carries similar visual weight.
                    style={{ "--logo": `url("/assets/brands/${file}")`, "--ratio": ratio, "--h": Math.sqrt(4 / ratio).toFixed(3) } as React.CSSProperties}
                  />
                ) : <span className="logo-text">{name}</span>}
              </li>
            ))}
          </ul>
        ))}
      </div>
      <p className="brands-note">{t.note}</p>

      <section className="kind-words" aria-labelledby="kind-words-title">
        <div className="section-head" data-reveal>
          <p className="eyebrow">{t.kindEyebrow}</p>
          <h2 id="kind-words-title">{t.kindTitle}</h2>
        </div>
        <QuoteCarousel lang={lang} />
      </section>
    </section>
  );
}

// One quote at a time. A thin bar under the active dot fills over seven seconds and moves to the next quote
// when it ends, so pausing the bar (hover, keyboard focus) pauses the rotation. With reduced motion the bar
// doesn't run and quotes change only when clicked.
function QuoteCarousel({ lang }: { lang: Lang }) {
  const t = copy[lang].brands;
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const go = (i: number) => setIndex((i + count) % count);
  return (
    <div className="quote-carousel" data-reveal role="region" aria-roledescription="carousel" aria-label={t.kindAria}>
      <div className="quote-stage">
        {testimonials.map(([quote, name, brand], i) => (
          <figure
            key={brand}
            className="quote"
            data-active={i === index || undefined}
            role="group"
            aria-roledescription="slide"
            aria-label={t.kindSlide(i + 1, count)}
            aria-hidden={i !== index || undefined}
          >
            <blockquote lang="en"><p>{quote}</p></blockquote>
            <figcaption><span className="quote-name">{name}</span><span className="quote-brand">{brand}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="quote-controls">
        <button type="button" className="icon-button" aria-label={t.kindPrev} onClick={() => go(index - 1)}><ArrowLeft size={18} /></button>
        <div className="quote-dots">
          {testimonials.map(([, , brand], i) => (
            <button key={brand} type="button" className="quote-dot" aria-label={t.kindShow(brand)} aria-current={i === index || undefined} onClick={() => go(i)}>
              {i === index && <span className="quote-timer" onAnimationEnd={() => go(index + 1)} />}
            </button>
          ))}
        </div>
        <button type="button" className="icon-button" aria-label={t.kindNext} onClick={() => go(index + 1)}><ArrowRight size={18} /></button>
      </div>
    </div>
  );
}
