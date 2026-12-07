import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { Home } from './home';

describe('home page', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('renders the project links at the root URL', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const links = Array.from(harness.routeNativeElement!.querySelectorAll<HTMLAnchorElement>('.project-card'));

    expect(links.map((link) => [link.querySelector('h3')?.textContent, link.href])).toEqual([
      ['Mass Lottery', 'https://mass-lottery.rogers-soft-tech.com/'],
      ['Engineering Atlas', 'https://engineering-atlas.rogers-soft-tech.com/'],
    ]);
  });

  it('displays the programming languages for each project', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const cards = Array.from(harness.routeNativeElement!.querySelectorAll<HTMLElement>('.project-card'));

    expect(cards.map((card) => [
      card.querySelector('.card-content p')?.textContent?.trim(),
      card.querySelector('h3.project-languages')?.textContent?.trim(),
    ])).toEqual([
      ['A Massachusetts Lottery Random Number Generator', 'Built with Python and Flask'],
      ['A Learning Hub for Advanced Software Engineering Skills', 'Built with TypeScript and C#'],
    ]);
  });

  it('shows each project emblem on its matching project card', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const cards = Array.from(harness.routeNativeElement!.querySelectorAll<HTMLElement>('.project-card'));

    expect(cards.map((card) => {
      const image = card.querySelector<HTMLImageElement>('.project-image');
      return [image?.getAttribute('src'), image?.alt];
    })).toEqual([
      ['/mass-lottery-emblem.png', 'Mass Lottery logo with lottery balls'],
      ['/engineering-atlas-emblem.png', 'Engineering Atlas education badge'],
    ]);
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
    expect(badge?.alt).toBe('Rogers SoftTech education badge');
  });
});
