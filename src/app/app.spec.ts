import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { Home } from './home';

describe('home page', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('renders the product links in the requested order at the root URL', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const links = Array.from(harness.routeNativeElement!.querySelectorAll<HTMLAnchorElement>('.product-card'));

    expect(links.map((link) => [link.querySelector('h3')?.textContent, link.href])).toEqual([
      ['Engineering Atlas', 'https://engineering-atlas.rogers-soft-tech.com/'],
      ['MassLottery', 'https://mass-lottery.rogers-soft-tech.com/'],
    ]);
  });

  it('displays product categories, descriptions, and technologies', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const cards = Array.from(harness.routeNativeElement!.querySelectorAll<HTMLElement>('.product-card'));

    expect(cards.map((card) => ({
      category: card.querySelector('.product-category')?.textContent?.trim(),
      description: card.querySelector('.card-content p:not(.product-category)')?.textContent?.trim(),
      technologies: card.querySelector('h3.product-technologies')?.textContent?.trim(),
      callToAction: card.querySelector('.product-cta')?.textContent?.trim(),
    }))).toEqual([
      {
        category: 'Engineering Education',
        description:
          'Practical software engineering education, technical assignments, system design, interview preparation, and professional development.',
        technologies: 'TypeScript and C#',
        callToAction: 'Explore Engineering Atlas →',
      },
      {
        category: 'Software Application',
        description: 'An independent Massachusetts Lottery application for random number generation.',
        technologies: 'Python and Flask',
        callToAction: 'Explore MassLottery →',
      },
    ]);
  });

  it('shows each product emblem on its matching product card', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const cards = Array.from(harness.routeNativeElement!.querySelectorAll<HTMLElement>('.product-card'));

    expect(cards.map((card) => {
      const image = card.querySelector<HTMLImageElement>('.product-image');
      return [image?.getAttribute('src'), image?.alt];
    })).toEqual([
      ['/engineering-atlas-emblem.png', 'Engineering Atlas education badge'],
      ['/mass-lottery-emblem.png', 'Mass Lottery logo with lottery balls'],
    ]);
  });

  it('displays the business messaging and navigation calls to action', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const page = harness.routeNativeElement!;

    expect(page.querySelector('h1')?.textContent?.trim()).toBe('Learn. Design. Build.');
    expect(page.querySelector('.hero-subtitle')?.textContent?.trim()).toBe('Software Engineering & Education');
    expect(page.querySelector('.intro')?.textContent?.trim()).toBe(
      'Advance your engineering skills through practical education, reusable software solutions, and innovative applications built for real-world challenges.',
    );
    expect(page.querySelector('.hero-actions a')?.getAttribute('href')).toBe(
      'https://engineering-atlas.rogers-soft-tech.com/',
    );
    expect(page.querySelector('.secondary-link')?.getAttribute('href')).toBe('/#products-applications');
    expect(page.querySelector('.products')?.id).toBe('products-applications');
    expect(page.querySelector('.header-link')?.getAttribute('href')).toBe('/#products-applications');
  });

  it('redirects /home to the root URL', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/home', Home);

    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('displays the education badge', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const badge = harness.routeNativeElement!.querySelector<HTMLImageElement>('.hero-art');

    expect(badge?.getAttribute('src')).toBe('/rogers-soft-tech-favicon.png');
    expect(badge?.alt).toBe('Rogers SoftTech circular logo');
  });
});
