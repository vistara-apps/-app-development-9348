/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Retro-futuristic dark theme with neon accents
        bg: 'hsl(240 15% 8%)',
        'bg-secondary': 'hsl(240 12% 12%)',
        accent: 'hsl(177 100% 50%)', // Cyan neon
        'accent-secondary': 'hsl(280 100% 60%)', // Purple neon
        primary: 'hsl(260 100% 65%)', // Electric blue
        'primary-glow': 'hsl(260 100% 65% / 0.3)',
        surface: 'hsl(240 10% 15%)',
        'surface-elevated': 'hsl(240 12% 18%)',
        'text-primary': 'hsl(0 0% 98%)',
        'text-secondary': 'hsl(0 0% 80%)',
        'text-muted': 'hsl(0 0% 60%)',
        success: 'hsl(140 100% 50%)',
        danger: 'hsl(0 100% 60%)',
        warning: 'hsl(45 100% 55%)',
        'neon-cyan': 'hsl(177 100% 50%)',
        'neon-purple': 'hsl(280 100% 60%)',
        'neon-pink': 'hsl(320 100% 60%)',
        'neon-green': 'hsl(140 100% 50%)',
      },
      borderRadius: {
        'xl': '20px',
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
      },
      spacing: {
        '18': '4.5rem',
        '72': '18rem',
        '80': '20rem',
        '88': '22rem',
        '96': '24rem',
      },
      boxShadow: {
        'neon-cyan': '0 0 20px hsl(177 100% 50% / 0.5), 0 0 40px hsl(177 100% 50% / 0.3)',
        'neon-purple': '0 0 20px hsl(280 100% 60% / 0.5), 0 0 40px hsl(280 100% 60% / 0.3)',
        'neon-pink': '0 0 20px hsl(320 100% 60% / 0.5), 0 0 40px hsl(320 100% 60% / 0.3)',
        'neon-green': '0 0 20px hsl(140 100% 50% / 0.5), 0 0 40px hsl(140 100% 50% / 0.3)',
        'glow': '0 0 30px hsl(260 100% 65% / 0.4)',
        'card': '0 8px 32px hsla(0, 0%, 0%, 0.24), 0 0 20px hsla(260, 100%, 65%, 0.1)',
        'card-hover': '0 12px 40px hsla(0, 0%, 0%, 0.32), 0 0 30px hsla(260, 100%, 65%, 0.2)',
        'inner-glow': 'inset 0 1px 0 hsl(0 0% 100% / 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.22,1,0.36,1)',
        'slide-down': 'slideDown 0.3s cubic-bezier(0.22,1,0.36,1)',
        'scale-in': 'scaleIn 0.2s cubic-bezier(0.22,1,0.36,1)',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'neon-pulse': 'neonPulse 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px hsl(260 100% 65% / 0.3)' },
          '50%': { boxShadow: '0 0 40px hsl(260 100% 65% / 0.6), 0 0 60px hsl(260 100% 65% / 0.3)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        neonPulse: {
          '0%': { textShadow: '0 0 10px currentColor' },
          '100%': { textShadow: '0 0 20px currentColor, 0 0 30px currentColor' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      fontFamily: {
        'cyber': ['Orbitron', 'monospace'],
        'tech': ['Rajdhani', 'sans-serif'],
      },
    },
  },
  plugins: [],
}