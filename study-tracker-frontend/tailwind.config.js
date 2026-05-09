export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Syne', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'monospace']
      },
      colors: {
        bg: '#0c0c0e',
        surface: '#141416',
        surface2: '#1c1c20',
        border1: '#2a2a30',
        border2: '#3a3a42',
        text1: '#f0ede8',
        muted: '#7a7880',
        accent: '#b8f566',
        accent2: '#7b6ef6',
        accent3: '#f5a623',
        danger: '#f56666'
      }
    }
  },
  plugins: []
}
