const restaurants = [
  { id: 1, name: "Spice Garden", location: "Delhi", cuisine: "North Indian", price: 800, rating: 4.5, reviews: 534, image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600", veg: false, description: "Authentic North Indian flavors with a modern twist, famous for their butter chicken and dal makhani." },
  { id: 2, name: "Sushi & Co.", location: "Mumbai", cuisine: "Japanese", price: 2200, rating: 4.7, reviews: 312, image: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=600", veg: false, description: "Premium omakase experience with fish flown in directly from Tsukiji market." },
  { id: 3, name: "Green Leaf Cafe", location: "Bengaluru", cuisine: "Vegan", price: 600, rating: 4.3, reviews: 245, image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600", veg: true, description: "Farm-to-fork vegan cafe with organic smoothies and wholesome plant-based bowls." },
  { id: 4, name: "Biryani Blues", location: "Hyderabad", cuisine: "Hyderabadi", price: 500, rating: 4.8, reviews: 1203, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600", veg: false, description: "The city's most legendary biryani — slow-cooked dum style with saffron and aged basmati." },
  { id: 5, name: "La Piazza", location: "Goa", cuisine: "Italian", price: 1500, rating: 4.4, reviews: 378, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600", veg: false, description: "Beachside Italian with wood-fired pizzas, homemade pasta, and an extensive wine list." },
  { id: 6, name: "Dosa Factory", location: "Chennai", cuisine: "South Indian", price: 300, rating: 4.6, reviews: 876, image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=600", veg: true, description: "Crispy dosas with 30+ varieties, served with authentic coconut chutney and sambar." },
  { id: 7, name: "The Mughal Darbar", location: "Lucknow", cuisine: "Awadhi", price: 900, rating: 4.5, reviews: 445, image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600", veg: false, description: "Royal Awadhi cuisine featuring galawati kebabs, nihari, and the finest Lucknowi biryani." },
  { id: 8, name: "Wok This Way", location: "Kolkata", cuisine: "Chinese-Indian", price: 450, rating: 4.1, reviews: 567, image: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=600", veg: false, description: "Indo-Chinese street food elevated — chilli chicken, hakka noodles, and momos done right." },
  { id: 9, name: "Cafe Bohème", location: "Pune", cuisine: "Continental", price: 1100, rating: 4.3, reviews: 289, image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600", veg: false, description: "Artsy European-style cafe with craft coffee, brunch platters, and live jazz on weekends." },
  { id: 10, name: "Thali Express", location: "Ahmedabad", cuisine: "Gujarati", price: 350, rating: 4.7, reviews: 934, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600", veg: true, description: "Unlimited Gujarati thali with 25+ items — the most authentic flavors of Gujarat." },
  { id: 11, name: "Tandoor Nights", location: "Amritsar", cuisine: "Punjabi", price: 700, rating: 4.6, reviews: 678, image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600", veg: false, description: "Smoky tandoor specialties, creamy curries, and the best lassi in town." },
  { id: 12, name: "Momo Junction", location: "Darjeeling", cuisine: "Tibetan", price: 250, rating: 4.4, reviews: 345, image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600", veg: false, description: "Steamed and fried momos with fiery chili sauce, overlooking the misty Kanchenjunga." },
];

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const { query, sort, cuisine, veg } = req.query;
  let results = [...restaurants];

  if (query) {
    const q = query.toLowerCase();
    results = results.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.location.toLowerCase().includes(q) ||
      r.cuisine.toLowerCase().includes(q)
    );
  }

  if (cuisine && cuisine !== 'all') {
    results = results.filter(r => r.cuisine.toLowerCase() === cuisine.toLowerCase());
  }

  if (veg === 'true') {
    results = results.filter(r => r.veg);
  }

  if (sort === 'rating_desc') results.sort((a, b) => b.rating - a.rating);
  else if (sort === 'rating_asc') results.sort((a, b) => a.rating - b.rating);
  else if (sort === 'price_desc') results.sort((a, b) => b.price - a.price);
  else if (sort === 'price_asc') results.sort((a, b) => a.price - b.price);
  else if (sort === 'reviews') results.sort((a, b) => b.reviews - a.reviews);

  res.status(200).json({ results, total: results.length });
};
