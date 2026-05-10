export type Plant = {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category?: string;
};

export const topSellingPlants: Plant[] = [

  {
    id: 1,
    name: "Aglaonema plant",
    description: "The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care",
    price: "Rs. 300/-",
    image: "/Aglaonema plant.png",
    category: "Indoor Plant",
  },

  {
    id: 2,
    name: "Plantain Lilies",
    description: "Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes,",
    price: "Rs. 380/-",
    image: "/Plantain Lilies.png",
    category: "Outdoor Plant",
  },

  {
    id: 3,
    name: "Cactus",
    description: "It is known for their ability to thrive in arid environments",
    price: "Rs. 259/-",
    image: "/Cactus.png",
    category: "Desert Plant",
  },

  {
    id: 4,
    name: "Swiss cheese Plant",
    description: "It is a popular tropical houseplant known for its distinctive, perforated leaves",
    price: "Rs. 400/-",
    image: "/Swiss cheese plant.png",
    category: "Indoor Plant",
  },

  {
    id: 5,
    name: "Sansevieria plant",
    description: "It is a popular indoor plant admired for its striking appearance and low-maintenance nature.",
    price: "Rs. 450/-",
    image: "/Sansevieria Plant.png",
    category: "Indoor Plant",
  },

  {
    id: 6,
    name: "Agave plant",
    description: "The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.",
    price: "Rs. 359/-",
    image: "/Agave Plant.png",
    category: "Succulent",
  },

];

export type Review = {
  id: number;
  name: string;
  rating: number;
  text: string;
  avatar: string;
};

export const customerReviews: Review[] = [

  {
    id: 1,
    name: "Shelly Russel",
    rating: 5,
    text: "Just got my hands on some absolutely awesome plants, and I couldn't be happier!",
    avatar: "SR",
  },

  {
    id: 2,
    name: "Lula Rolfson",
    rating: 5,
    text: "Each one has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.",
    avatar: "LR",
  },

  {
    id: 3,
    name: "Carol Huels",
    rating: 5,
    text: "It's like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!",
    avatar: "CH",
  },

];

export const o2Plants = [

  {
    id: 1,
    image: "/Aglaonema plant.png",
    title: "We Have Small And Best O2 Plants Collection's",
    description1: 'Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.',
    description2: "Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.",
  },

  {
    id: 2,
    image: "/Sansevieria Plant.png",
    title: "Snake Plant — Nature's Air Purifier",
    description1: "The Sansevieria, also known as Snake Plant, is one of the best O2 producers. It releases oxygen at night, making it perfect for bedrooms.",
    description2: "It is incredibly low-maintenance, tolerating low light and irregular watering, making it ideal for busy households.",
  },

  {
    id: 3,
    image: "/Agave Plant.png",
    title: "Agave — Desert's Breathing Champion",
    description1: "Agave plants are remarkable O2 producers that thrive in dry conditions. Their thick fleshy leaves store water and continuously photosynthesize.",
    description2: "They are architectural beauties that clean your air while adding a dramatic, sculptural element to any living space.",
  },

  {
    id: 4,
    image: "/Swiss cheese plant.png",
    title: "Monstera — Tropical Air Refresher",
    description1: "The Swiss Cheese Plant is a tropical powerhouse when it comes to oxygen production. Its large perforated leaves maximize surface area for photosynthesis.",
    description2: "Studies show that large-leafed tropical plants significantly boost indoor oxygen levels, making rooms feel fresher and more energizing.",
  },
  
];