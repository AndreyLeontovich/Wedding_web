export const packages = [
    {
      id: 'justLove',
      image: '/images/packagesImages/just-love3.webp',
      aboutImage: '/images/packagesImages/just-love1.webp',
      href: '/packages/justLove',
  
      price: 690,
      hours: 3,
      photographers: 1,
  
      photos: {
        min: 100,
        max: 180,
      },
  
      extraTime: {
        halfHour: 102.85,
        hour: 205.70,
      },
  
      gallery: [],
    },
    {
      id: 'loveStory',
      image: '/images/packagesImages/love-story1.webp',
      aboutImage: '/images/packagesImages/love-story.webp',
      href: '/packages/loveStory',
  
      price: 1290,
      hours: 6,
      photographers: 1,
  
      photos: {
        min: 250,
        max: 400,
      },
  
      extraTime: {
        halfHour: 102.85,
        hour: 205.70,
      },
  
      gallery: [],
    },
    {
      id: 'dreamWedding',
      image: '/images/packagesImages/dream-wedding16.jpg',
      aboutImage: '/images/packagesImages/dream-wedding15.jpg',
      href: '/packages/dreamWedding',
  
      price: 2290,
      hours: 10,
      photographers: 2,
  
      photos: {
        min: 450,
        max: 700,
      },
  
      extraTime: {
        halfHour: 151.25,
        hour: 302.50,
      },
  
      gallery: [],
    },
  ] as const;
  
  export type PackageId = typeof packages[number]['id'];