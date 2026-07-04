import { describe, it, expect } from 'vitest';
import { siteConfig, navLinks, footerLinks } from '@/lib/constants';

describe('siteConfig', () => {
  it('has a name', () => {
    expect(siteConfig.name).toBe('CultureLens AI');
  });

  it('has a description', () => {
    expect(siteConfig.description).toBeTruthy();
    expect(siteConfig.description.length).toBeGreaterThan(10);
  });

  it('has a url', () => {
    expect(siteConfig.url).toBeTruthy();
  });

  it('has github link', () => {
    expect(siteConfig.links.github).toContain('github.com');
  });
});

describe('navLinks', () => {
  it('has at least 4 links', () => {
    expect(navLinks.length).toBeGreaterThanOrEqual(4);
  });

  it('each link has href and label', () => {
    navLinks.forEach((link) => {
      expect(link.href).toBeTruthy();
      expect(link.label).toBeTruthy();
      expect(link.href.startsWith('/')).toBe(true);
    });
  });

  it('includes home route', () => {
    const home = navLinks.find((l) => l.href === '/');
    expect(home).toBeDefined();
  });
});

describe('footerLinks', () => {
  it('has product, company, and legal sections', () => {
    expect(footerLinks.product).toBeDefined();
    expect(footerLinks.company).toBeDefined();
    expect(footerLinks.legal).toBeDefined();
  });

  it('all links have href and label', () => {
    [...footerLinks.product, ...footerLinks.company, ...footerLinks.legal].forEach((link) => {
      expect(link.href).toBeTruthy();
      expect(link.label).toBeTruthy();
    });
  });
});
