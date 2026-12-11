"use client";

import React, { useId } from "react";

/**
 * Official Flag of the State of Qatar (Al-Adaam) mini badge
 * (9 white serrated points on Qatari Maroon #8A1538).
 */
export const QaFlagMiniIcon = ({
  width = 24,
  height = 15,
  className = "qa-mini-flag flex-shrink-0",
}) => {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 27 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`qaFlagClip-${uid}`}>
          <rect width="27" height="18" rx="1.6" />
        </clipPath>
      </defs>
      <g clipPath={`url(#qaFlagClip-${uid})`}>
        <rect width="27" height="18" fill="#8A1538" />
        {/* Official 9 white serrated triangles of the State of Qatar */}
        <path
          d="M0 0 H6.6 L9.9 1 L6.6 2 L9.9 3 L6.6 4 L9.9 5 L6.6 6 L9.9 7 L6.6 8 L9.9 9 L6.6 10 L9.9 11 L6.6 12 L9.9 13 L6.6 14 L9.9 15 L6.6 16 L9.9 17 L6.6 18 H0 Z"
          fill="#FFFFFF"
        />
      </g>
      <rect
        x="0.25"
        y="0.25"
        width="26.5"
        height="17.5"
        rx="1.35"
        stroke="rgba(166, 123, 48, 0.34)"
        strokeWidth="0.5"
      />
    </svg>
  );
};

/**
 * Waving 3D satin Flag of the State of Qatar (Al-Adaam) for the top-right corner of product cards:
 * Starts in pure pearl-white on the left hoist, features 9 crisp white serrated triangles
 * spanning edge-to-edge across natural silk folds, and billows into Qatari Maroon (#8A1538).
 */
export const QaRibbonTopRight = () => (
  <img
    src="/assets/images/qa-card-flag-tr.png"
    alt=""
    width={384}
    height={336}
    loading="lazy"
    decoding="async"
    aria-hidden="true"
    className="pc__qa-ribbon-tr"
  />
);

/**
 * Waving 3D satin Flag of the State of Qatar (Al-Adaam) for the bottom-left corner of product cards:
 * Starts in pure pearl-white flush on the left hoist, features 9 crisp white serrated triangles
 * across 3D satin folds, and billows into Qatari Maroon (#8A1538) on the right.
 */
export const QaRibbonBottomLeft = () => (
  <img
    src="/assets/images/qa-card-flag-bl.png"
    alt=""
    width={276}
    height={222}
    loading="lazy"
    decoding="async"
    aria-hidden="true"
    className="pc__qa-ribbon-bl"
  />
);

/**
 * Decorative champagne-gold State of Qatar / Doha skyline shadow backdrop.
 */
export const QaSkylineBackdrop = () => (
  <div className="pc__qa-skyline" aria-hidden="true">
    <img
      src="/assets/images/qa-skyline-shadow.png"
      alt=""
      loading="lazy"
      decoding="async"
      className="pc__qa-skyline-img"
    />
  </div>
);
