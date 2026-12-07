import { Component } from '@angular/core';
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

@Component({
  selector: 'app-home',
  imports: [ButtonModule, CardModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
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
