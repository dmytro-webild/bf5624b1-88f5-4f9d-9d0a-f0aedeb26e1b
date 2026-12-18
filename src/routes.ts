export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About Us', pageFile: 'AboutPage' },
  { path: '/pricing', label: 'Pricing', pageFile: 'PricingPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
  { path: '/terms', label: 'Terms & Conditions', pageFile: 'TermsPage' },
  { path: '/terms-and-conditions', label: 'Terms & Conditions', pageFile: 'TermsPage' },
];
