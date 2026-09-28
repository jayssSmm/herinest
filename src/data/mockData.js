export const lookingForItems = [
  { title: "Cheapest", subtitle: "Low on budget", icon: "Tag", bg: "bg-success-light", color: "text-success" },
  { title: "Closest to College", subtitle: "Save time & travel", icon: "MapPin", bg: "bg-skyfill", color: "text-link" },
  { title: "Best Food", subtitle: "Tasty & healthy", icon: "UtensilsCrossed", bg: "bg-orange-light", color: "text-orange" },
  { title: "Best Rated", subtitle: "Top rated by students", icon: "Star", bg: "bg-purple-light", color: "text-purple" },
  { title: "Best Facilities", subtitle: "Comfort & more", icon: "Sofa", bg: "bg-pink-light", color: "text-pink" },
];

export const hostels = [
  { name: "Green Valley Hostel", rating: 4.4, reviews: 128, distance: "0.6 km", price: 7500, sharing: "2/3 Sharing", food: true, verified: true, image: "/hostel-1.jpg" },
  { name: "Shree Ram Boys Hostel", rating: 4.2, reviews: 96, distance: "0.9 km", price: 6500, sharing: "3/4 Sharing", food: true, verified: true, image: "/hostel-2.jpg" },
  { name: "Heritage Girls PG", rating: 4.6, reviews: 112, distance: "0.4 km", price: 8000, sharing: "2/3 Sharing", food: true, verified: true, image: "/hostel-3.jpg" },
  { name: "Campus Stay", rating: 4.1, reviews: 78, distance: "1.1 km", price: 7000, sharing: "2/3 Sharing", food: true, verified: true, image: "/hostel-4.jpg" },
];

export const messes = [
  { name: "Maa Annapurna Mess", lunch: 60, dinner: 60, monthly: 3000, rating: 4.3, reviews: 89, distance: "600m", type: "Veg", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop" },
  { name: "Student Choice Mess", lunch: 50, dinner: 50, monthly: 2800, rating: 4.1, reviews: 64, distance: "750m", type: "Veg", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop" },
  { name: "Food Villa", lunch: 70, dinner: 70, monthly: 3200, rating: 4.0, reviews: 48, distance: "1.0 km", type: "Veg & Non-Veg", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200&h=200&fit=crop" },
];

export const whyItems = [
  { title: "Verified Listings", subtitle: "Only verified by Heritage students", icon: "ShieldCheck", bg: "bg-success-light", color: "text-success" },
  { title: "Real Reviews", subtitle: "Honest reviews from real students", icon: "Users", bg: "bg-skyfill", color: "text-link" },
  { title: "Best Prices", subtitle: "Compare and find the best deals", icon: "BadgePercent", bg: "bg-success-light", color: "text-success" },
  { title: "Save Time", subtitle: "All information in one place", icon: "Clock", bg: "bg-gray-100 dark:bg-slate-700", color: "text-gray-500 dark:text-slate-300" },
];

export const reviews = [
  { name: "Rohit Kumar", course: "B.Tech CSE, 3rd Year", rating: 4.5, text: "Very helpful platform! Found a great hostel near college with good food at reasonable price.", avatar: "https://i.pravatar.cc/100?img=12" },
  { name: "Anjali Singh", course: "B.Tech ECE, 2nd Year", rating: 4.2, text: "Mess prices and reviews are very detailed. Saved me a lot of time.", avatar: "https://i.pravatar.cc/100?img=47" },
];

export const footerLinks = {
  quickLinks: ["Home", "Hostels", "Food & Mess", "Map", "Reviews", "Compare"],
  forStudents: ["Add Review", "Suggest Hostel/Mess", "Report Issue", "FAQs", "Contact Us"],
  legal: ["Terms & Conditions", "Privacy Policy", "Disclaimer"],
};

export const popularTags = ["Boys Hostel", "Girls Hostel", "Mess Near Campus", "PG", "Tiffin Service"];

export const navItems = [
  { label: "Home", icon: "Home", active: true },
  { label: "Hostels", icon: "Building2" },
  { label: "Food & Mess", icon: "Utensils" },
  { label: "Map", icon: "MapPin" },
  { label: "Reviews", icon: "Star" },
  { label: "List your Hostel/Flat", icon: "Repeat", to: "/list-hostel" },
];
