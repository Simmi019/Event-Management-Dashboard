import React, { useState } from "react";

// Price ranges (INR)
const priceRanges = [
  { id: "all", name: "All Price Ranges" },
  { id: "₹", name: "Budget (₹10,000 - ₹30,000)" },
  { id: "₹₹", name: "Moderate (₹30,000 - ₹70,000)" },
  { id: "₹₹₹", name: "Premium (₹70,000 - ₹1,50,000)" },
  { id: "₹₹₹₹", name: "Luxury (₹1,50,000 and above)" },
];

// Categories
const categories = [
  { id: "all", name: "All Categories" },
  { id: "venue", name: "Venues" },
  { id: "catering", name: "Catering" },
  { id: "decoration", name: "Decor & Design" },
  { id: "entertainment", name: "Entertainment" },
  { id: "photography", name: "Photography" },
];

// Vendor data (real places with maps & contacts)
const vendorsData = [
  {
    id: 1,
    name: "Delhi Heights Café",
    category: "venue",
    description: "Trendy café with space for small parties, birthdays, and corporate meetups.",
    priceRange: "₹₹",
    location: "Delhi",
    contact: {
      phone: "+91 11 4567 1234",
      email: "info@delhiheightscafe.com",
      website: "https://g.page/delhiheightscafe?share",
    },
    rating: 4.3,
    reviewCount: 250,
    image: "https://newdelhitoday.in/wp-content/uploads/2023/09/DLF-Avenue-Mall-Saket-District-jpg.webp",
    specialties: ["Birthday Parties", "Corporate Meetups"],
    established: "2010",
  },
  {
    id: 2,
    name: "JW Marriott Aerocity",
    category: "venue",
    description: "Luxury 5-star hotel with grand banquet halls for weddings & conferences.",
    priceRange: "₹₹₹₹",
    location: "Delhi",
    contact: {
      phone: "+91 11 4521 2121",
      email: "events@jwmarriottdelhi.com",
      website: "https://g.page/jwmarriottdelhi?share",
    },
    rating: 4.7,
    reviewCount: 3400,
    image: "https://cache.marriott.com/is/image/marriotts7prod/jw-delap-courtyard-view-12767-53384:Classic-Hor?output-quality=70&interpolation=progressive-bilinear&downsize=1200px:",
    specialties: ["Weddings", "Conferences", "Gala Events"],
    established: "2013",
  },
  {
    id: 3,
    name: "Blue Sea Banquets",
    category: "venue",
    description: "Popular seaside banquet hall for weddings, receptions, and parties in Mumbai.",
    priceRange: "₹₹₹",
    location: "Mumbai",
    contact: {
      phone: "+91 22 6758 8888",
      email: "bookings@blueseabanquets.com",
      website: "https://g.page/blueseabanquets?share",
    },
    rating: 4.6,
    reviewCount: 1200,
    image: "data:image/jpeg;base64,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",
    specialties: ["Weddings", "Receptions", "Corporate Parties"],
    established: "2005",
  },
  {
    id: 4,
    name: "ITC Gardenia",
    category: "venue",
    description: "Premium 5-star hotel with lush gardens and banquet facilities in Bangalore.",
    priceRange: "₹₹₹₹",
    location: "Bangalore",
    contact: {
      phone: "+91 80 2211 9898",
      email: "events@gardeniabangalore.com",
      website: "https://g.page/itcgardeniabangalore?share",
    },
    rating: 4.8,
    reviewCount: 2900,
    image: "https://lh3.googleusercontent.com/p/AF1QipNRKpzIZScM1wP7pzf-uDe5y3Mksfwi_Yg4DXbp=s1360-w1360-h1020-rw",
    specialties: ["Weddings", "Conferences", "Luxury Events"],
    established: "2009",
  },
  {
    id: 5,
    name: "Flavors Catering Delhi",
    category: "catering",
    description: "Top-rated catering with Indian & international cuisines for all events.",
    priceRange: "₹₹₹",
    location: "Delhi",
    contact: {
      phone: "+91 98100 12345",
      email: "info@flavorscatering.in",
      website: "https://flavorscatering.in",
    },
    rating: 4.5,
    reviewCount: 540,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    specialties: ["Weddings", "Corporate Parties", "Festivals"],
    established: "2012",
  },
];

// Component
const VendorDirectory = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");

  const filteredVendors = vendorsData.filter((vendor) => {
    const categoryMatch =
      selectedCategory === "all" || vendor.category === selectedCategory;
    const priceMatch =
      selectedPriceRange === "all" || vendor.priceRange === selectedPriceRange;
    return categoryMatch && priceMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Filters */}
        <div className="flex justify-between mb-8">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="p-2 border rounded-md"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={selectedPriceRange}
            onChange={(e) => setSelectedPriceRange(e.target.value)}
            className="p-2 border rounded-md"
          >
            {priceRanges.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        {/* Vendor Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredVendors.map((vendor) => (
            <div
              key={vendor.id}
              className="bg-white shadow-md rounded-lg overflow-hidden"
            >
              <img
                src={vendor.image}
                alt={vendor.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold">{vendor.name}</h3>
                <p className="text-sm text-gray-600 mb-2">
                  {vendor.description}
                </p>
                <p className="text-purple-600 font-semibold">
                  {vendor.priceDetails}
                </p>
                <p className="text-sm text-gray-500">📍 {vendor.location}</p>
                <p className="text-sm">
                  ⭐ {vendor.rating} ({vendor.reviewCount} reviews)
                </p>
                <p className="text-xs text-gray-500">
                  Specialties: {vendor.specialties.join(", ")}
                </p>
                <div className="mt-2">
                  <a
                    href={vendor.contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm underline"
                  >
                    View on Google Maps
                  </a>
                  <p className="text-sm">📞 {vendor.contact.phone}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VendorDirectory;
