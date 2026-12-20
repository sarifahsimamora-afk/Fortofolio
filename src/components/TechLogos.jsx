import React from 'react';

export const TechLogo = ({ name, className = "w-6 h-6" }) => {
  const normalized = name.toLowerCase();

  // JavaScript
  if (normalized.includes('javascript') || normalized.includes('js')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#f7df1e] flex items-end justify-end p-1 shadow-[0_0_12px_rgba(247,223,30,0.4)] shrink-0">
        <span className="font-sans font-black text-xs text-black leading-none tracking-tighter select-none">
          JS
        </span>
      </div>
    );
  }

  // PHP
  if (normalized.includes('php')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#777bb4]/20 border border-[#777bb4]/50 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(119,123,180,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6 fill-[#8892be]">
          <path d="M64 12C28.7 12 0 35.3 0 64s28.7 52 64 52 64-23.3 64-52-28.7-52-64-52zm-35.8 69.3l5.5-27.4h11.2c5.9 0 9.8 1.4 11.5 4.1 1.7 2.7 1.6 6.8-.4 12.3-2 5.5-5.3 9.4-9.8 11.5-3.3 1.6-7.8 2.3-13.6 2.3l-4.4-2.8zm11.5-12.7c2.8 0 4.9-.5 6.3-1.4 1.4-.9 2.5-2.6 3.3-4.9.8-2.3.8-4.1-.1-5.4-.9-1.3-2.6-2-5.3-2h-3.9l-2.7 13.7h2.4zm34.2 12.7l5.5-27.4h8.8l-1.9 9.3c2.6-3.8 5.6-6.4 8.9-7.9 3.3-1.4 7.2-2.1 11.7-2.1 4.5 0 7.8.9 9.8 2.6 2 1.8 2.7 4.5 2 8.3l-3.8 19.3h-8.8l3.6-18c.5-2.6.3-4.4-.7-5.5s-2.9-1.6-5.8-1.6c-2.4 0-4.6.7-6.5 2-1.9 1.4-3.5 3.5-4.8 6.5l-3.3 16.7h-8.8zm45.8 0l5.5-27.4h11.2c5.9 0 9.8 1.4 11.5 4.1 1.7 2.7 1.6 6.8-.4 12.3-2 5.5-5.3 9.4-9.8 11.5-3.3 1.6-7.8 2.3-13.6 2.3l-4.4-2.8zm11.5-12.7c2.8 0 4.9-.5 6.3-1.4 1.4-.9 2.5-2.6 3.3-4.9.8-2.3.8-4.1-.1-5.4-.9-1.3-2.6-2-5.3-2h-3.9l-2.7 13.7h2.4z"/>
        </svg>
      </div>
    );
  }

  // Python
  if (normalized.includes('python')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#1e293b] border border-[#387eb8]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(56,126,184,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6">
          <path fill="#387eb8" d="M63.2 5.2c-15.8 0-25.5 6.9-25.5 20.3v10.5h25.9v3.8H21.2c-13.4 0-21.2 8.1-21.2 23.9 0 15.3 6.9 23.9 20.3 23.9h6.4v-9.4c0-13.8 11.7-25.5 25.5-25.5h25.9v-27c0-13.8-12.1-20.5-25.9-20.5zm-11.3 7.7a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6z"/>
          <path fill="#ffe052" d="M64.8 122.8c15.8 0 25.5-6.9 25.5-20.3V92H64.4v-3.8h42.4c13.4 0 21.2-8.1 21.2-23.9 0-15.3-6.9-23.9-20.3-23.9h-6.4v9.4c0 13.8-11.7 25.5-25.5 25.5H49.9v27c0 13.8 12.1 20.5 25.9 20.5zm11.3-7.7a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6z"/>
        </svg>
      </div>
    );
  }

  // Dart
  if (normalized.includes('dart')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#01579b]/20 border border-[#00b4ab]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(0,180,171,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6">
          <path fill="#00b4ab" d="M24 16l40 40-40 40z"/>
          <path fill="#01579b" d="M24 16h48l40 40-40 40H24z"/>
          <path fill="#29b6f6" d="M72 16l40 40-64 64H24z"/>
        </svg>
      </div>
    );
  }

  // Flutter
  if (normalized.includes('flutter')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#02569b]/20 border border-[#40c4ff]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(64,196,255,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6">
          <path fill="#40c4ff" d="M75.6 12L24 63.6l15.9 15.9L107.4 12z"/>
          <path fill="#40c4ff" d="M75.6 63.6L47.9 91.3l15.9 15.9 43.6-43.6z"/>
          <path fill="#02569b" d="M63.8 107.2L79.7 123h31.8L79.7 91.3z"/>
          <path fill="#01579b" d="M47.9 91.3l15.9 15.9 15.9-15.9-15.9-15.9z"/>
        </svg>
      </div>
    );
  }

  // Kotlin
  if (normalized.includes('kotlin')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#7f52ff]/20 border border-[#c757bc]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(127,82,255,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6">
          <path fill="url(#kotlin-grad)" d="M124 4H4v120h120L64 64z"/>
          <defs>
            <linearGradient id="kotlin-grad" x1="12" y1="120" x2="116" y2="16" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00afff"/>
              <stop offset=".4" stopColor="#7f52ff"/>
              <stop offset=".7" stopColor="#c757bc"/>
              <stop offset="1" stopColor="#f88909"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  // Swift
  if (normalized.includes('swift')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#f05138]/20 border border-[#f05138]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(240,81,56,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6">
          <path fill="#f05138" d="M117 81.3C109.8 98.7 92.5 112.5 72.8 115c20.3-15.4 28.5-38.6 20.3-57.9-1.9-4.5-4.7-8.6-8.2-12.2 11.8 12.3 15.6 29.8 10.3 45.4-4.8 13.9-16.5 24.3-30.8 27.6 15.7-10.4 23.3-28.5 19.3-46.7-3.4-15.6-16.1-27.5-30.7-33.3-10.5-4.2-22.3-4.6-32.9-.8 11.2 2.3 21.6 8.5 29.3 17.2 9.5 10.7 13.9 25.5 11.7 39.8-1.5 9.8-6.6 18.7-14.3 24.8 7.4-4.7 13.1-11.9 15.7-20.5 3-10 1.2-21-4.7-29.3-9.5-13.4-26.6-19.8-42.5-16.7 13.3 5.4 23.4 17.2 26 31.7 2.4 13.5-3.3 27.2-14.3 35.3C9.5 99 2 73 16.5 49.3c5-8.2 12-15 20.3-19.9C49 22.3 62.4 19.5 76 22c22.5 4.1 41.5 20 48.2 41.7 1.8 5.7 2.2 11.8 1.4 17.6h-8.6z"/>
        </svg>
      </div>
    );
  }

  // React & Vite
  if (normalized.includes('react')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#00d8ff]/15 border border-[#00d8ff]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(0,216,255,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6">
          <circle cx="64" cy="64" r="11" fill="#00d8ff"/>
          <ellipse cx="64" cy="64" rx="14" ry="46" fill="none" stroke="#00d8ff" strokeWidth="6" transform="rotate(30 64 64)"/>
          <ellipse cx="64" cy="64" rx="14" ry="46" fill="none" stroke="#00d8ff" strokeWidth="6" transform="rotate(90 64 64)"/>
          <ellipse cx="64" cy="64" rx="14" ry="46" fill="none" stroke="#00d8ff" strokeWidth="6" transform="rotate(150 64 64)"/>
        </svg>
      </div>
    );
  }

  // Tailwind CSS
  if (normalized.includes('tailwind')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#38bdf8]/15 border border-[#38bdf8]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(56,189,248,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6 fill-[#38bdf8]">
          <path d="M64 24c-17.6 0-28.8 8.8-33.6 26.4 7.2-7.2 15.2-9.6 24-7.2 5 1.4 8.6 5 12.6 9 6.4 6.6 13.8 14.2 30 14.2 17.6 0 28.8-8.8 33.6-26.4-7.2 7.2-15.2 9.6-24 7.2-5-1.4-8.6-5-12.6-9-6.4-6.6-13.8-14.2-30-14.2zm-32 38.4C14.4 62.4 3.2 71.2-1.6 88.8c7.2-7.2 15.2-9.6 24-7.2 5 1.4 8.6 5 12.6 9 6.4 6.6 13.8 14.2 30 14.2 17.6 0 28.8-8.8 33.6-26.4-7.2 7.2-15.2 9.6-24 7.2-5-1.4-8.6-5-12.6-9-6.4-6.6-13.8-14.2-30-14.2z"/>
        </svg>
      </div>
    );
  }

  // Node.js & Express
  if (normalized.includes('node')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#339933]/15 border border-[#339933]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(51,153,51,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6 fill-[#539e43]">
          <path d="M64 8l54 31.2v62.4L64 122.8 10 99.2V36.8L64 8zm0 14.6L20.8 47.5v47.2L64 118.2l43.2-23.5V47.5L64 22.6z"/>
          <path d="M64 36l31.2 18v36L64 108l-31.2-18V54L64 36z" fill="#68a063"/>
        </svg>
      </div>
    );
  }

  // Android Studio
  if (normalized.includes('android')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#3ddc84]/15 border border-[#3ddc84]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(61,220,132,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6 fill-[#3ddc84]">
          <path d="M91.8 33.5l10.8-18.7c.9-1.5.4-3.5-1.1-4.4-1.5-.9-3.5-.4-4.4 1.1L86 30.6C79.2 27.5 71.8 25.8 64 25.8s-15.2 1.7-22 4.8L30.9 11.5c-.9-1.5-2.9-2-4.4-1.1-1.5.9-2 2.9-1.1 4.4L36.2 33.5C18.6 43.1 6.5 61.2 4.4 82.8h119.2c-2.1-21.6-14.2-39.7-31.8-49.3zM41.8 63.8c-3.6 0-6.6-3-6.6-6.6s3-6.6 6.6-6.6 6.6 3 6.6 6.6-3 6.6-6.6 6.6zm44.4 0c-3.6 0-6.6-3-6.6-6.6s3-6.6 6.6-6.6 6.6 3 6.6 6.6-3 6.6-6.6 6.6z"/>
        </svg>
      </div>
    );
  }

  // Postman
  if (normalized.includes('postman')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#ff6c37]/15 border border-[#ff6c37]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(255,108,55,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6 fill-[#ff6c37]">
          <circle cx="64" cy="64" r="56"/>
          <path fill="#ffffff" d="M88.5 45.2c-1.8-3.4-5.2-5.4-8.9-5.4H48.4c-3.7 0-7.1 2-8.9 5.4-1.8 3.3-1.6 7.3.5 10.4l15.6 23.3v15.7c0 3.3 2.7 6 6 6s6-2.7 6-6V78.9l15.6-23.3c2.1-3.1 2.3-7.1.3-10.4zm-24.5 28.5L52.8 57.1h22.4L64 73.7z"/>
        </svg>
      </div>
    );
  }

  // MySQL
  if (normalized.includes('mysql')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#00758f]/15 border border-[#f29111]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(242,145,17,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6">
          <path fill="#00758f" d="M112 78c-12 18-36 28-56 22-16-5-28-18-32-34-4-15 0-32 11-43 9-9 22-14 35-13 14 1 27 8 35 19-8-6-19-9-30-7-14 2-26 12-30 25-4 13-1 28 8 38 12 12 32 14 46 5 4-3 9-7 13-12z"/>
          <path fill="#f29111" d="M72 42c8 0 15 4 19 11-4-2-9-3-14-2-8 2-14 8-16 16-2 8 0 16 6 22-7-3-12-8-14-15-3-9 0-19 6-25 5-5 12-7 19-7z"/>
        </svg>
      </div>
    );
  }

  // AWS Cloud
  if (normalized.includes('aws')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#232f3e] border border-[#ff9900]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(255,153,0,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6">
          <path fill="#ff9900" d="M37.8 69.2c-5.5 0-9.8-1.5-13-4.6-3.1-3-4.7-7.2-4.7-12.6 0-5.7 1.7-10.1 5-13.3 3.4-3.2 8-4.8 14-4.8 5.6 0 9.8 1.4 12.7 4.1v-3.4c0-3.6-.9-6.3-2.6-8.1-1.7-1.8-4.4-2.8-8-2.8-3.4 0-6.8.8-10.2 2.3l-2.4-6.4c4.1-1.8 8.6-2.7 13.5-2.7 6.1 0 10.7 1.6 13.8 4.7 3.1 3.1 4.7 7.7 4.7 13.7v28.8h-7.8v-4.9c-3.1 3.8-7.9 5.8-14.3 5.8zm2.6-6.7c3.8 0 6.9-1.3 9.4-4 2.5-2.7 3.7-6.2 3.7-10.6v-2.3c-2.3-2.1-5.6-3.1-9.9-3.1-3.8 0-6.7 1-8.7 2.9-2 2-3 4.6-3 8 0 3 1 5.3 2.9 6.8 2 1.6 4.9 2.3 8.6 2.3z"/>
          <path fill="#ff9900" d="M102.4 86.8c-23.7 17.5-58.2 22.8-87.7 7.6-2.5-1.3-4.9-2.7-7.2-4.3-.8-.5-.8-1.4 0-1.8 1.4-.7 3.3-.2 4.7.7 26.6 16.5 60.1 12.5 83.1-3.6 1.8-1.3 3.9.1 2.9 2.2-.4.7-1 1.4-1.8 2.2z"/>
          <path fill="#ff9900" d="M106.8 80.2c-2.8-3.6-9.3-8.6-13.4-9.3-1.3-.2-1.6.8-.5 1.7 4.2 3.4 9 7.4 11.5 11.5.8 1.3 1.9 1 2.4-.6 1.3-3.8 3.5-11.8 2.2-13.7-.4-.7-1.1-.3-1.3.4-.6 2.3-.9 7.6-.9 10z"/>
        </svg>
      </div>
    );
  }

  // Tableau
  if (normalized.includes('tableau')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#1a233a] border border-[#e8762d]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(232,118,45,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6">
          <rect x="58" y="16" width="12" height="96" fill="#e8762d" rx="3"/>
          <rect x="16" y="58" width="96" height="12" fill="#e8762d" rx="3"/>
          <rect x="34" y="34" width="8" height="60" fill="#1f77b4" rx="2"/>
          <rect x="86" y="34" width="8" height="60" fill="#2ca02c" rx="2"/>
          <rect x="34" y="34" width="60" height="8" fill="#d62728" rx="2"/>
          <rect x="34" y="86" width="60" height="8" fill="#9467bd" rx="2"/>
        </svg>
      </div>
    );
  }

  // Git & GitHub
  if (normalized.includes('git')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-[#f05032]/15 border border-[#f05032]/40 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(240,80,50,0.3)] shrink-0">
        <svg viewBox="0 0 128 128" className="w-6 h-6 fill-[#f05032]">
          <path d="M123.6 57.5L70.5 4.4c-4.2-4.2-11-4.2-15.2 0L39.7 20l19.1 19.1c4.5-1.5 9.7-.5 13.3 3.1 3.6 3.6 4.6 8.8 3.1 13.3l18.4 18.4c4.5-1.5 9.7-.5 13.3 3.1 5.3 5.3 5.3 13.9 0 19.2-5.3 5.3-13.9 5.3-19.2 0-3.9-3.9-4.8-9.6-2.7-14.3L68 62.9v35.3c1.3.8 2.5 1.9 3.5 2.9 5.3 5.3 5.3 13.9 0 19.2-5.3 5.3-13.9 5.3-19.2 0-5.3-5.3-5.3-13.9 0-19.2 1.3-1.3 2.8-2.3 4.4-3V62.4c-1.6-.7-3.1-1.7-4.4-3-3.9-3.9-4.8-9.6-2.7-14.3L30.5 26.2 4.4 52.3c-4.2 4.2-4.2 11 0 15.2l53.1 53.1c4.2 4.2 11 4.2 15.2 0l50.9-50.9c4.2-4.2 4.2-11 0-15.2z"/>
        </svg>
      </div>
    );
  }

  // Fallback Generic Tech Icon
  return (
    <div className="w-8 h-8 rounded-lg bg-[#2c67ed]/20 border border-[#2c67ed]/50 flex items-center justify-center p-1 text-cyan-300 shrink-0">
      <span className="font-mono text-xs font-bold">{name.substring(0, 2).toUpperCase()}</span>
    </div>
  );
};
