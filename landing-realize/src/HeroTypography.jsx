import React, { useRef } from 'react';
import useHeroEntrance from './useHeroEntrance';

export default function HeroTypography({ labels, playedRef, reelHref, playIcon, arrowIcon, logoSrc, brandName }) {
  const root = useRef(null);
  useHeroEntrance(root, playedRef);
  return <div ref={root} className="hero-typography">
    <div className="hero-top"><span className="eyebrow">{labels.label}</span><span className="hero-location">{labels.countries}</span></div>
    <div className="hero-main">
      <div className="hero-identity">
        <p className="hero-role">{labels.role}</p>
        <h1 id="hero-title" className="hero-brand"><img className="hero-logo hero-name-line" src={logoSrc} alt={brandName} width="541" height="303"/></h1>
        {labels.lead&&<p className="hero-lead">{labels.lead}</p>}
      </div>
      <div className="hero-aside">
        <div className="hero-message"><p className="hero-statement">{labels.heading}</p><p className="hero-disciplines">{labels.body}</p></div>
        <a href={reelHref} className="hero-explore"><span className="play-circle">{playIcon}</span><span>{labels.watch}</span>{arrowIcon}</a>
      </div>
    </div>
  </div>;
}
