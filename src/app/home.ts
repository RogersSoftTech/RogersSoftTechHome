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
  protected readonly products: readonly Product[] = [
    {
      name: 'Engineering Atlas',
      category: 'Engineering Education',
      description:
        'Practical software engineering education, technical assignments, system design, interview preparation, and professional development.',
      technologies: 'TypeScript and C#',
      url: 'https://engineering-atlas.rogers-soft-tech.com/',
      callToAction: 'Explore Engineering Atlas',
      image: {
        src: '/engineering-atlas-emblem.png',
        alt: 'Engineering Atlas education badge',
      },
    },
    {
      name: 'MassLottery',
      category: 'Software Application',
      description:
        'An independent Massachusetts Lottery application for random number generation.',
      technologies: 'Python and Flask',
      url: 'https://mass-lottery.rogers-soft-tech.com/',
      callToAction: 'Explore MassLottery',
      image: {
        src: '/mass-lottery-emblem.png',
        alt: 'Mass Lottery logo with lottery balls',
      },
    },
  ];
}
