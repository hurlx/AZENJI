// This file mimics a database. 
// Later, you will replace these functions with Supabase queries.

const BLOG_DATA = [
  {
    id: "1",
    title: "New Collections",
    date: "OCT 20, 2025",
    author: "Team Azenji",
    category: "Event",
    image: "https://images.unsplash.com/photo-1614726365723-49cfae927827?q=80&w=1200",
    excerpt: "A recap of our immersive event. The Collection expands into the physical realm.",
    featured: true,
    // Content is stored as blocks (JSON) - this is great for Supabase JSONB columns
    content: [
      { type: "p", text: "The garden is open. The gate has been unlocked. For the first time in history, the community gathered in the physical realm to celebrate the culture we have built together in the metaverse." },
      { type: "h3", text: "The Physical Manifestation" },
      { type: "p", text: "Tokyo was chosen not just for its aesthetic alignment with our brand, but for its deep-rooted history in anime and street culture. The event, 'Enter The Alley', was designed to be an immersive experience that blurred the lines between the digital and physical." },
      { type: "quote", text: "We are not just building a brand. We are building a universe." },
      { type: "img", src: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200", caption: "Holders exploring the installation." },
    ]
  },
  {
    id: "2",
    title: "Elementals: The Reveal",
    date: "SEP 15, 2025",
    author: "Team Azenji",
    category: "Collection",
    image: "https://images.unsplash.com/photo-1635488640163-e5f6782cda6e?q=80&w=800",
    excerpt: "Everything you need to know about the Hoodie Collection.",
    featured: false,
    content: [
      { type: "p", text: "The wait is over. The Hoodies have arrived." },
      { type: "h3", text: "Many Designs" },
      { type: "p", text: "Gym, Streetwear, Events, and Present. Each design carries its own legacy." }
    ]
  },
  // ... Add more mock posts here
];

// --- 1. Fetch All Posts (Simulates async DB call) ---
export const getAllPosts = async () => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return BLOG_DATA;
};

// --- 2. Fetch Single Post by ID ---
export const getPostById = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return BLOG_DATA.find((post) => post.id === id) || null;
};

// --- 3. Get Categories ---
export const getCategories = () => {
  return ["All", "Event", "Collection", "Community", "Art"];
};