import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'mubas': {
                    'gold': 'var(--mubas-gold)',
                    'dark-blue': 'var(--mubas-dark-blue)',
                    'process-blue': 'var(--mubas-process-blue)',
                    'white': 'var(--mubas-white)',
                    'black': 'var(--mubas-black)',
                    'neutral': 'var(--mubas-neutral)',
                },
            },
        },
    },
    plugins: [],
}

export default config