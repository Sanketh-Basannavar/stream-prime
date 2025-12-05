import { Movie, Category, Channel } from './types';

export const MOCK_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'The Tomorrow War',
    description: 'A family man is drafted to fight in a future war where the fate of humanity relies on his ability to confront the past.',
    thumbnailUrl: 'https://picsum.photos/seed/1/800/450',
    heroUrl: 'https://picsum.photos/seed/1/1920/800',
    year: 2021,
    duration: '2h 18m',
    genre: ['Sci-Fi', 'Action'],
    rating: 'PG-13',
    isPrime: true,
  },
  {
    id: '2',
    title: 'Reacher',
    description: 'Jack Reacher was arrested for murder and now the police need his help. Based on the books by Lee Child.',
    thumbnailUrl: 'https://picsum.photos/seed/2/800/450',
    heroUrl: 'https://picsum.photos/seed/2/1920/800',
    year: 2022,
    duration: '1 Season',
    genre: ['Action', 'Crime'],
    rating: 'TV-MA',
    isPrime: true,
  },
  {
    id: '3',
    title: 'The Marvelous Mrs. Maisel',
    description: 'In 1958 New York, Midge Maisel\'s life is on track – husband, kids, and elegant Yom Kippur dinners in their Upper West Side apartment.',
    thumbnailUrl: 'https://picsum.photos/seed/3/800/450',
    heroUrl: 'https://picsum.photos/seed/3/1920/800',
    year: 2017,
    duration: '5 Seasons',
    genre: ['Comedy', 'Drama'],
    rating: 'TV-MA',
    isPrime: true,
  },
  {
    id: '4',
    title: 'The Boys',
    description: 'A group of vigilantes set out to take down corrupt superheroes who abuse their superpowers.',
    thumbnailUrl: 'https://picsum.photos/seed/4/800/450',
    heroUrl: 'https://picsum.photos/seed/4/1920/800',
    year: 2019,
    duration: '3 Seasons',
    genre: ['Action', 'Comedy'],
    rating: 'TV-MA',
    isPrime: true,
  },
  {
    id: '5',
    title: 'Rings of Power',
    description: 'Epic drama set thousands of years before the events of J.R.R. Tolkien\'s The Hobbit and The Lord of the Rings.',
    thumbnailUrl: 'https://picsum.photos/seed/5/800/450',
    heroUrl: 'https://picsum.photos/seed/5/1920/800',
    year: 2022,
    duration: '1 Season',
    genre: ['Fantasy', 'Adventure'],
    rating: 'TV-14',
    isPrime: true,
  },
  {
    id: '6',
    title: 'Fleabag',
    description: 'A dry-witted woman, known only as Fleabag, has no filter as she navigates life and love in London.',
    thumbnailUrl: 'https://picsum.photos/seed/6/800/450',
    heroUrl: 'https://picsum.photos/seed/6/1920/800',
    year: 2016,
    duration: '2 Seasons',
    genre: ['Comedy', 'Drama'],
    rating: 'TV-MA',
    isPrime: true,
  },
  {
    id: '7',
    title: 'Invincible',
    description: 'Teenager Mark Grayson inherits superpowers from his father, the most powerful superhero on the planet.',
    thumbnailUrl: 'https://picsum.photos/seed/7/800/450',
    heroUrl: 'https://picsum.photos/seed/7/1920/800',
    year: 2021,
    duration: '2 Seasons',
    genre: ['Animation', 'Action'],
    rating: 'TV-MA',
    isPrime: true,
  },
  {
    id: '8',
    title: 'Good Omens',
    description: 'An angel and a demon who have become fond of life on Earth must team up to stop the coming Armageddon.',
    thumbnailUrl: 'https://picsum.photos/seed/8/800/450',
    heroUrl: 'https://picsum.photos/seed/8/1920/800',
    year: 2019,
    duration: '2 Seasons',
    genre: ['Fantasy', 'Comedy'],
    rating: 'TV-MA',
    isPrime: true,
  },
  {
    id: '9',
    title: 'Fallout',
    description: 'In a future, post-apocalyptic Los Angeles, citizens must live in underground bunkers to protect themselves from radiation, mutants and bandits.',
    thumbnailUrl: 'https://picsum.photos/seed/9/800/450',
    heroUrl: 'https://picsum.photos/seed/9/1920/800',
    year: 2024,
    duration: '1 Season',
    genre: ['Sci-Fi', 'Action'],
    rating: 'TV-MA',
    isPrime: true,
  },
  {
    id: '10',
    title: 'Road House',
    description: 'A former UFC fighter takes a job as a bouncer at a rough-and-tumble roadhouse in the Florida Keys, but soon discovers that this paradise is not all it seems.',
    thumbnailUrl: 'https://picsum.photos/seed/10/800/450',
    heroUrl: 'https://picsum.photos/seed/10/1920/800',
    year: 2024,
    duration: '2h 1m',
    genre: ['Action', 'Thriller'],
    rating: 'R',
    isPrime: true,
  },
  {
    id: '11',
    title: 'The Idea of You',
    description: 'Solène, a 40-year-old single mom, begins an unexpected romance with 24-year-old Hayes Campbell, the lead singer of August Moon, the hottest boy band on the planet.',
    thumbnailUrl: 'https://picsum.photos/seed/11/800/450',
    heroUrl: 'https://picsum.photos/seed/11/1920/800',
    year: 2024,
    duration: '1h 55m',
    genre: ['Romance', 'Drama'],
    rating: 'R',
    isPrime: true,
  },
  {
    id: '12',
    title: 'Hazbin Hotel',
    description: 'In an attempt to find a non-violent alternative for reducing Hell\'s overpopulation, the daughter of Lucifer opens a rehabilitation hotel that offers a group of misfit demons a chance at redemption.',
    thumbnailUrl: 'https://picsum.photos/seed/12/800/450',
    heroUrl: 'https://picsum.photos/seed/12/1920/800',
    year: 2024,
    duration: '1 Season',
    genre: ['Animation', 'Comedy'],
    rating: 'TV-MA',
    isPrime: true,
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 'prime-originals',
    title: 'Stream Prime Originals',
    items: [MOCK_MOVIES[0], MOCK_MOVIES[1], MOCK_MOVIES[2], MOCK_MOVIES[3], MOCK_MOVIES[8]]
  },
  {
    id: 'new-releases',
    title: 'New Releases',
    items: [MOCK_MOVIES[8], MOCK_MOVIES[9], MOCK_MOVIES[10], MOCK_MOVIES[11]]
  },
  {
    id: 'trending-now',
    title: 'Trending Now',
    items: [MOCK_MOVIES[9], MOCK_MOVIES[3], MOCK_MOVIES[11], MOCK_MOVIES[4], MOCK_MOVIES[8]]
  },
  {
    id: 'top-rated',
    title: 'Top Rated Movies',
    items: MOCK_MOVIES.slice(4, 8)
  },
  {
    id: 'action',
    title: 'Action and Adventure',
    items: [MOCK_MOVIES[0], MOCK_MOVIES[1], MOCK_MOVIES[3], MOCK_MOVIES[6], MOCK_MOVIES[8], MOCK_MOVIES[9]]
  },
  {
    id: 'comedy',
    title: 'Comedy Favorites',
    items: [MOCK_MOVIES[2], MOCK_MOVIES[5], MOCK_MOVIES[7], MOCK_MOVIES[3], MOCK_MOVIES[11]]
  }
];

export const MOCK_CHANNELS: Channel[] = [
  { id: '1', name: 'HBO', program: 'Game of Thrones', time: '8:00 PM - 9:00 PM', logo: 'HBO', color: 'bg-purple-900' },
  { id: '2', name: 'Sports', program: 'Live Soccer: Real Madrid vs Barcelona', time: '7:45 PM - 10:00 PM', logo: 'SPT', color: 'bg-green-900' },
  { id: '3', name: 'News 24', program: 'World News Tonight', time: 'Live Now', logo: 'N24', color: 'bg-red-900' },
  { id: '4', name: 'Discovery', program: 'Planet Earth III', time: '8:00 PM - 9:00 PM', logo: 'DSC', color: 'bg-blue-900' },
  { id: '5', name: 'Paramount+', program: 'Yellowstone', time: '9:00 PM - 10:00 PM', logo: 'P+', color: 'bg-blue-600' },
  { id: '6', name: 'AMC', program: 'Breaking Bad Marathon', time: 'All Day', logo: 'AMC', color: 'bg-orange-800' },
];

export const GENRES = [
  'Action', 'Comedy', 'Drama', 'Sci-Fi', 'Horror', 'Romance', 
  'Documentary', 'Kids', 'Animation', 'Thriller', 'Fantasy', 'Mystery'
];