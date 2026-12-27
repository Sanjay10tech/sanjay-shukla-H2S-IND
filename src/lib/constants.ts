export const siteConfig = {
  name: 'CultureLens AI',
  description:
    'Discover the living stories, local flavours and traditions that make every destination memorable. CultureLens AI helps you travel with more context.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ogImage: '/og-image.png',
  links: {
    github: 'https://github.com/Sanjay10tech/sanjay-shukla-H2S-indore',
  },
};

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/explore', label: 'Explore' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

export const footerLinks = {
  product: [
    { href: '/explore', label: 'Explore Cultures' },
    { href: '/features', label: 'Features' },
    { href: '/pricing', label: 'Pricing' },
  ],
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
} as const;
