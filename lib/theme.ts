export const theme = {
  brand: {
    name: 'Pigeon Engineering',
    legalName: 'Pigeon Engineering Projects, Trading & General Services WLL',
    tagline: "Building Qatar's next chapter",
    founded: 2004,
    location: 'Doha, Qatar',
    phone: '+974 4411 9532',
    email: 'info@pigeonengg.com',
    website: 'www.pigeonengg.com',
    address: 'Office No. 419 – 4th Floor,  Royal Plaza Mall, Al Sadd,  Doha – Qatar.',
    hours: '8:00 AM – 5:00 PM (Sun–Thu)',
    social: {
      linkedin: 'https://www.linkedin.com/company/pigeonengg',
      facebook: 'https://www.facebook.com/PEPTGS',
      instagram: 'https://www.instagram.com/pigeon.engineering.projects',
    },
  },
  colors: {
    primary: {
      50: '342 74% 97%', 100: '342 70% 93%', 200: '342 64% 84%', 300: '342 62% 70%',
      400: '342 68% 49%', 500: '342 73% 32%', 600: '342 76% 27%', 700: '342 78% 23%',
      800: '342 80% 17%', 900: '342 82% 11%', DEFAULT: '342 73% 32%', foreground: '0 0% 100%',
    },
    accent: {
      50: '148 32% 96%', 100: '148 30% 90%', 200: '148 30% 78%', 300: '148 34% 61%',
      400: '148 49% 38%', 500: '148 56% 23%', 600: '148 60% 19%', 700: '148 64% 15%',
      800: '148 68% 11%', 900: '148 72% 8%', DEFAULT: '148 56% 23%', foreground: '0 0% 100%',
    },
    success: { DEFAULT: '148 56% 23%', foreground: '0 0% 100%' },
    warning: { DEFAULT: '38 84% 46%', foreground: '0 0% 100%' },
    error: { DEFAULT: '0 68% 44%', foreground: '0 0% 100%' },
    neutral: {
      0: '0 0% 100%', 50: '36 33% 97%', 100: '36 32% 94%', 200: '35 22% 88%',
      300: '32 14% 76%', 400: '30 10% 62%', 500: '27 8% 49%', 600: '24 9% 37%',
      700: '20 10% 26%', 800: '15 8% 15%', 900: '0 0% 7%', 950: '0 0% 4%',
    },
  },
  fonts: { sans: "'Grift', 'Arial', sans-serif", display: "'Grift', 'Arial', sans-serif" },
  radius: { sm: '0.125rem', md: '0.25rem', lg: '0.5rem', xl: '0.75rem', '2xl': '1rem', '3xl': '1.5rem' },
  animation: { duration: { fast: 0.25, normal: 0.55, slow: 0.9 } },
} as const;

export type Theme = typeof theme;
