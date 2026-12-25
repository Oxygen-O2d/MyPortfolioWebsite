/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design A — Warm Paper Swiss Editorial
        paper: 'var(--bg)',
        sheet: 'var(--surface)',
        linen: 'var(--surface-alt)',
        ink: 'var(--ink)',
        graphite: 'var(--ink-secondary)',
        muted: 'var(--ink-muted)',
        rule: 'var(--rule)',
        'rule-strong': 'var(--rule-strong)',
        vermilion: 'var(--accent)',
        'vermilion-dark': 'var(--accent-hover)',
        'vermilion-tint': 'var(--accent-tint)',
        forest: 'var(--status)',
        'forest-tint': 'var(--status-tint)',
        // Design C — Technical Blueprint Studio
        blueprint: '#EBF0F4',
        pitch: '#0D1117',
        cobalt: '#1446D6',
        'cobalt-dark': '#0F36A8',
        mint: '#0B8A5A',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', '"Times New Roman"', 'serif'],
        display: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
