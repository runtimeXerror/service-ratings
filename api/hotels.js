const hotels = [
  { id: 1, name: "The Grand Meridian", location: "Mumbai, Maharashtra", price: 8500, rating: 4.7, reviews: 342, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600", amenities: ["Pool", "Spa", "WiFi", "Gym", "Restaurant"], category: "Luxury", description: "A 5-star luxury retreat overlooking the Arabian Sea with world-class dining and spa facilities." },
  { id: 2, name: "Backpacker's Haven", location: "Manali, Himachal Pradesh", price: 1200, rating: 4.2, reviews: 189, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600", amenities: ["WiFi", "Cafe", "Trek Desk"], category: "Budget", description: "Cozy hostel nestled in the mountains, perfect for adventure seekers and solo travelers." },
  { id: 3, name: "Royal Heritage Palace", location: "Jaipur, Rajasthan", price: 12000, rating: 4.9, reviews: 567, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600", amenities: ["Pool", "Spa", "WiFi", "Heritage Tours", "Fine Dining"], category: "Heritage", description: "A restored 18th-century palace offering a regal stay with authentic Rajasthani hospitality." },
  { id: 4, name: "Sea Breeze Resort", location: "Goa", price: 5500, rating: 4.4, reviews: 421, image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600", amenities: ["Beach Access", "Pool", "Bar", "WiFi"], category: "Resort", description: "Beachfront resort with stunning sunset views and vibrant nightlife at your doorstep." },
  { id: 5, name: "Mountain View Lodge", location: "Shimla, HP", price: 3200, rating: 4.1, reviews: 156, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600", amenities: ["WiFi", "Fireplace", "Restaurant", "Parking"], category: "Mid-Range", description: "Charming hillside lodge with panoramic Himalayan views and cozy wood-fire evenings." },
  { id: 6, name: "Urban Nest Suites", location: "Bengaluru, Karnataka", price: 4800, rating: 4.3, reviews: 278, image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600", amenities: ["WiFi", "Gym", "Co-working", "Rooftop Bar"], category: "Business", description: "Modern suites designed for business travelers with co-working spaces and premium connectivity." },
  { id: 7, name: "Lakeside Retreat", location: "Udaipur, Rajasthan", price: 9500, rating: 4.8, reviews: 445, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600", amenities: ["Lake View", "Spa", "Pool", "Boat Rides", "Fine Dining"], category: "Luxury", description: "Romantic lakeside property with breathtaking views of Lake Pichola and Aravalli hills." },
  { id: 8, name: "Chai & Chill Hostel", location: "Varanasi, UP", price: 800, rating: 3.9, reviews: 134, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600", amenities: ["WiFi", "Rooftop", "Chai Bar", "Ganga View"], category: "Budget", description: "A vibrant hostel on the ghats with rooftop views of the Ganga and endless chai." },
  { id: 9, name: "Pine Forest Cottage", location: "Ooty, Tamil Nadu", price: 3800, rating: 4.5, reviews: 201, image: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?w=600", amenities: ["Garden", "Fireplace", "Breakfast", "Trekking"], category: "Mid-Range", description: "Quaint cottages surrounded by pine forests, ideal for a peaceful hill station getaway." },
  { id: 10, name: "The Oberoi Amarvilas", location: "Agra, UP", price: 25000, rating: 4.9, reviews: 892, image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600", amenities: ["Taj View", "Spa", "Pool", "Butler Service", "Fine Dining"], category: "Ultra Luxury", description: "Each room offers an uninterrupted view of the Taj Mahal, with unparalleled luxury and service." },
  { id: 11, name: "Treehouse Jungle Lodge", location: "Wayanad, Kerala", price: 6200, rating: 4.6, reviews: 167, image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=600", amenities: ["Treehouse", "Nature Walks", "Organic Food", "WiFi"], category: "Eco", description: "Stay in actual treehouses deep in the Western Ghats with organic farm-to-table dining." },
  { id: 12, name: "Desert Camp Royale", location: "Jaisalmer, Rajasthan", price: 4500, rating: 4.3, reviews: 223, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600", amenities: ["Camel Safari", "Cultural Show", "Dinner", "Stargazing"], category: "Experience", description: "Luxury tented camp in the Thar Desert with camel safaris, folk music, and starlit dinners." },
];

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const { query, sort, category } = req.query;
  let results = [...hotels];

  if (query) {
    const q = query.toLowerCase();
    results = results.filter(h =>
      h.name.toLowerCase().includes(q) ||
      h.location.toLowerCase().includes(q) ||
      h.category.toLowerCase().includes(q)
    );
  }

  if (category && category !== 'all') {
    results = results.filter(h => h.category.toLowerCase() === category.toLowerCase());
  }

  if (sort === 'rating_desc') results.sort((a, b) => b.rating - a.rating);
  else if (sort === 'rating_asc') results.sort((a, b) => a.rating - b.rating);
  else if (sort === 'price_desc') results.sort((a, b) => b.price - a.price);
  else if (sort === 'price_asc') results.sort((a, b) => a.price - b.price);
  else if (sort === 'reviews') results.sort((a, b) => b.reviews - a.reviews);

  res.status(200).json({ results, total: results.length });
};
