// Mock review data types and sample data
export interface ReviewImage {
  id: string;
  url: string;
  alt: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorInitial: string;
  authorAvatar: string;
  rating: number;
  title: string;
  content: string;
  timestamp: string;
  verified: boolean;
  isRepeatedCustomer: boolean;
  images: ReviewImage[];
  qualityRating: number;
  sizingRating: number;
  functionalityRating: number;
  helpfulCount: number;
  unhelpfulCount: number;
}

export const mockReviews: Review[] = [
  {
    id: "1",
    authorName: "LIBE B.",
    authorInitial: "L",
    authorAvatar: "/user-avatar-libe.jpg",
    rating: 5,
    title: "A SMOKERS DELIGHT",
    content:
      "Got the Houseplant ashtray set and now my living room feels like a weed-friendly art gallery. It's a ceramic masterpiece that looks like it should come with a museum plaque and a security guard. It's absolutely stunning.",
    timestamp: "4 MONTHS AGO",
    verified: true,
    isRepeatedCustomer: false,
    images: [
      { id: "img1", url: "/ugi-1.jpg", alt: "Plant setup" },
      { id: "img2", url: "/ugi-2.jpg", alt: "Ashtray detail" },
    ],
    qualityRating: 9,
    sizingRating: 7,
    functionalityRating: 9,
    helpfulCount: 1,
    unhelpfulCount: 0,
  },
  {
    id: "2",
    authorName: "DANE C.",
    authorInitial: "D",
    authorAvatar: "/user-avatar-dane.jpg",
    rating: 5,
    title: "NICE",
    content:
      "Pretty cool to have an ashtray like this one. I ordered the Indigo and it is much more bright than expected but I love it. I'm mostly using it for Palo Santo and incense. The craftsmanship is incredible.",
    timestamp: "7 MONTHS AGO",
    verified: true,
    isRepeatedCustomer: false,
    images: [
      { id: "img3", url: "/ugi-3.jpg", alt: "Blue ashtray" },
      { id: "img4", url: "/ugi-4.jpg", alt: "Incense setup" },
    ],
    qualityRating: 8,
    sizingRating: 8,
    functionalityRating: 9,
    helpfulCount: 0,
    unhelpfulCount: 0,
  },
  {
    id: "3",
    authorName: "MELODY",
    authorInitial: "M",
    authorAvatar: "/user-avatar-melody.jpg",
    rating: 5,
    title: "5 STARS",
    content: "Looks so good and the quality is fantastic.",
    timestamp: "3 WEEKS AGO",
    verified: false,
    isRepeatedCustomer: true,
    images: [{ id: "img5", url: "/ugi-2.jpg", alt: "Decorative ashtray" }],
    qualityRating: 9,
    sizingRating: 8,
    functionalityRating: 8,
    helpfulCount: 0,
    unhelpfulCount: 0,
  },
  {
    id: "4",
    authorName: "SIMONE",
    authorInitial: "S",
    authorAvatar: "/user-avatar-simone.jpg",
    rating: 5,
    title: "GREAT ASHTRAY! ❤️",
    content:
      "Well, this will be the third one ordered in less than two years. Not bad however not lovely either. I do love the shape, size, and simplistic beauty, thus my third order. My gripe is that they crack quite easily.",
    timestamp: "2 MONTHS AGO",
    verified: true,
    isRepeatedCustomer: true,
    images: [{ id: "img6", url: "/ugi-3.jpg", alt: "Quality detail" }],
    qualityRating: 7,
    sizingRating: 9,
    functionalityRating: 8,
    helpfulCount: 0,
    unhelpfulCount: 0,
  },
  {
    id: "5",
    authorName: "JASON P.",
    authorInitial: "J",
    authorAvatar: "/user-avatar-jason.jpg",
    rating: 5,
    title: "CLASSY",
    content:
      "Love my houseplant gear. Classy and simple. Customer service is top notch. Seth, put me in your next film, share the wealth!",
    timestamp: "1 MONTH AGO",
    verified: true,
    isRepeatedCustomer: false,
    images: [{ id: "img7", url: "/ugi-4.jpg", alt: "Plant in ashtray" }],
    qualityRating: 9,
    sizingRating: 9,
    functionalityRating: 9,
    helpfulCount: 0,
    unhelpfulCount: 1,
  },
];

export const reviewStats = {
  averageRating: 4.9,
  totalReviews: 186,
  recommendationPercentage: 95,
  ratingDistribution: {
    5: 186,
    4: 3,
    3: 6,
    2: 0,
    1: 3,
  },
};
