import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

interface Product {
  name: string;
  category: string;
  description: string;
  technologies: string;
  url: string;
  callToAction: string;
  status?: string;
  disclaimer?: string;
  image?: {
    src: string;
    alt: string;
  };
}

type ThemePreference = 'system' | 'light' | 'dark';
const themeStorageKey = 'theme-preference';

@Component({
  selector: 'app-home',
  imports: [ButtonModule, CardModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly darkMode = window.matchMedia?.('(prefers-color-scheme: dark)');
  protected readonly themePreference = signal<ThemePreference>(this.readThemePreference());

  constructor() {
    const updateSystemTheme = () => this.applyTheme();
    this.darkMode?.addEventListener('change', updateSystemTheme);
    inject(DestroyRef).onDestroy(() => this.darkMode?.removeEventListener('change', updateSystemTheme));
    this.applyTheme();
  }

  protected changeTheme(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (value !== 'system' && value !== 'light' && value !== 'dark') {
      return;
    }

    this.themePreference.set(value);
    this.applyTheme();
    try {
      if (value === 'system') {
        localStorage.removeItem(themeStorageKey);
      } else {
        localStorage.setItem(themeStorageKey, value);
      }
    } catch (error) {
      console.warn('Unable to save the theme preference.', error);
    }
  }

  private readThemePreference(): ThemePreference {
    try {
      const saved = localStorage.getItem(themeStorageKey);
      return saved === 'light' || saved === 'dark' ? saved : 'system';
    } catch (error) {
      console.warn('Unable to read the theme preference.', error);
      return 'system';
    }
  }

  private applyTheme(): void {
    const preference = this.themePreference();
    document.documentElement.classList.toggle(
      'app-dark',
      preference === 'dark' || (preference === 'system' && !!this.darkMode?.matches),
    );
  }

  protected readonly productSections: readonly {
    id: string;
    title: string;
    eyebrow: string;
    description: string;
    cardLabel: string;
    products: readonly Product[];
  }[] = [
    {
      id: 'products-applications',
      title: 'Products & Applications',
      eyebrow: 'Our products',
      description: 'Engineering education and software applications.',
      cardLabel: 'PRODUCT',
      products: [
        {
          name: 'Engineering Atlas 2.0',
          category: 'Engineering Education',
          status: 'Coming Soon',
          description:
            'Practical software engineering education, hands-on assignments, system design, and professional development.',
          technologies: 'TypeScript and C#',
          url: 'https://engineering-atlas.rogers-soft-tech.com/',
          callToAction: 'Explore Engineering Atlas',
          image: {
            src: '/engineering-atlas-emblem.png',
            alt: 'Engineering Atlas education badge',
          },
        },
      ],
    },
    {
      id: 'labs',
      title: 'Rogers Soft Tech Labs',
      eyebrow: 'Our labs',
      description: 'A space for experimentation, creative engineering, and recreational software projects.',
      cardLabel: 'LABS',
      products: [
        {
          name: 'MassLottery',
          category: 'Recreational Application',
          description:
            'An independent recreational application for Massachusetts Lottery random number generation.',
          technologies: 'Python and Flask',
          url: 'https://mass-lottery.rogers-soft-tech.com/',
          callToAction: 'Explore MassLottery',
          disclaimer:
            'For entertainment purposes only. This application is not affiliated with the Massachusetts State Lottery and does not improve the odds of winning.',
          image: {
            src: '/mass-lottery-emblem.png',
            alt: 'Mass Lottery logo with lottery balls',
          },
        },
      ],
    },
  ];
}
