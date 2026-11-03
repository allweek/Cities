import {Review} from '../types/review.ts';

export const reviews: Review[] = [
  {
    id: 'r1-1111-2222-3333-444455556666',
    user: {
      name: 'Max',
      avatarUrl: '/img/avatar-max.jpg',
      isPro: false,
    },
    rating: 4,
    comment:
      'A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam. The building is green and from 18th century.',
    date: '2019-04-24',
  },
  {
    id: 'r2-2222-3333-4444-555566667777',
    user: {
      name: 'Angelina',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: true,
    },
    rating: 5,
    comment:
      'Stunning apartment with an amazing canal view. The host was very friendly and helpful. Everything was clean and exactly as described. Would definitely come back!',
    date: '2020-07-15',
  },
  {
    id: 'r3-3333-4444-5555-666677778888',
    user: {
      name: 'Oliver',
      avatarUrl: '/img/avatar-max.jpg',
      isPro: false,
    },
    rating: 3,
    comment:
      'Good location and nice interior, but the walls are quite thin and it was a bit noisy at night. Overall a decent stay for the price.',
    date: '2021-02-08',
  },
  {
    id: 'r4-4444-5555-6666-777788889999',
    user: {
      name: 'Sophie',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: true,
    },
    rating: 5,
    comment:
      'Perfect place for a weekend trip! Cozy, stylish and very close to all the main attractions. The coffee machine was a nice touch. Highly recommended.',
    date: '2022-11-30',
  },
];
