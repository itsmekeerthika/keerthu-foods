/* 
=========================================
  Keerthu Online Food Delivery - script.js
=========================================
*/

// --- FOOD DATABASE ---
const foodItems = [
  // Tamil Nadu Traditional Specials
  {
    id: "trad-1",
    name: "Madurai Jigarthanda",
    tamilName: "மதுரை ஜிகர்தண்டா",
    category: "traditional",
    isVeg: true,
    price: 120,
    offerPrice: 99,
    rating: 4.9,
    description: "Famous refreshing dessert drink from Madurai made with almond gum, sarsaparilla syrup, milk, and home-made ice cream.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    reviews: [
      { user: "Ramesh Kumar", rating: 5, comment: "Pure heaven! Reminds me of Madurai streets.", date: "2026-06-10" }
    ]
  },
  {
    id: "trad-2",
    name: "Kari Dosa",
    tamilName: "கறி தோசை",
    category: "traditional",
    isVeg: false,
    price: 240,
    offerPrice: 199,
    rating: 4.8,
    description: "Iconic Madurai style thick rice pancake topped with spiced minced mutton, egg, and fried curry leaves.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    reviews: [
      { user: "Priya S", rating: 5, comment: "Incredibly spicy and heavy. Super authentic!", date: "2026-06-08" }
    ]
  },
  {
    id: "trad-3",
    name: "Kothu Parotta",
    tamilName: "கொத்து பரோட்டா",
    category: "traditional",
    isVeg: false,
    price: 180,
    offerPrice: 150,
    rating: 4.7,
    description: "Shredded parotta flakes tossed with eggs, spiced chicken salna gravy, green chilies, and onions on a flat-top grill.",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80",
    reviews: [
      { user: "Karthik R", rating: 4, comment: "Very tasty, requested double spicy. Loved it.", date: "2026-06-11" }
    ]
  },
  {
    id: "trad-4",
    name: "Chettinad Chicken Curry",
    tamilName: "செட்டிநாடு சிக்கன் கறி",
    category: "traditional",
    isVeg: false,
    price: 260,
    offerPrice: 220,
    rating: 4.8,
    description: "Authentic spicy chicken curry prepared with freshly roasted Chettinad spices (kalpasi, star anise, fennel) and coconut paste.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "trad-5",
    name: "Kongunadu Meals",
    tamilName: "கொங்குநாடு சாப்பாடு",
    category: "traditional",
    isVeg: true,
    price: 220,
    offerPrice: 180,
    rating: 4.6,
    description: "Traditional feast from Western Tamil Nadu featuring kambu choru, paruppu sadham, rasam, and specialized local veg curries.",
    image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "trad-6",
    name: "Tirunelveli Halwa",
    tamilName: "திருநெல்வேலி அல்வா",
    category: "traditional",
    isVeg: true,
    price: 150,
    offerPrice: 120,
    rating: 4.9,
    description: "Ghee-dripping wheat halwa prepared using the legendary Thamirabarani river water for its unique sweet texture.",
    image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80",
    reviews: [
      { user: "Vijay Dev", rating: 5, comment: "It melts in the mouth. Best Tirunelveli halwa in town!", date: "2026-06-12" }
    ]
  },
  {
    id: "trad-7",
    name: "Dindigul Biryani",
    tamilName: "திண்டுக்கல் பிரியாணி",
    category: "traditional",
    isVeg: false,
    price: 280,
    offerPrice: 249,
    rating: 4.8,
    description: "Made with aromatic Seeraga Samba rice and tender mutton pieces, flavored with locally grown spices.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "trad-8",
    name: "Ambur Biryani",
    tamilName: "ஆம்பூர் பிரியாணி",
    category: "traditional",
    isVeg: false,
    price: 250,
    offerPrice: 219,
    rating: 4.7,
    description: "Nawab of Arcot style biryani, uses short-grain Seeraga Samba rice and meat cooked with fresh mint and curd.",
    image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "trad-9",
    name: "Kumbakonam Degree Coffee",
    tamilName: "கும்பகோணம் டிகிரி காபி",
    category: "traditional",
    isVeg: true,
    price: 60,
    offerPrice: 45,
    rating: 4.9,
    description: "Premium chicory blend coffee brewed with thick undiluted cow's milk and served in a traditional brass tumbler.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "trad-10",
    name: "Salem Mango Special Dessert",
    tamilName: "சேலம் மாம்பழ ஸ்பெஷல்",
    category: "traditional",
    isVeg: true,
    price: 140,
    offerPrice: 110,
    rating: 4.5,
    description: "Freshly sliced sweet Salem Malgova mango pulp layered with cream, honey, and dry nuts.",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },

  // Veg Items
  {
    id: "veg-1",
    name: "South Indian Meals",
    category: "veg",
    isVeg: true,
    price: 150,
    offerPrice: 130,
    rating: 4.5,
    description: "Classic rice meal served with Sambar, Rasam, Kara Kuzhambu, Poriyal, Kootu, Appalam, and Sweet Payasam.",
    image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "veg-2",
    name: "Dosa Varieties Combo",
    category: "veg",
    isVeg: true,
    price: 130,
    offerPrice: 110,
    rating: 4.6,
    description: "Set of three dosas: Ghee Roast, Onion Podi Dosa, and Masala Dosa served with chutneys.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "veg-3",
    name: "Ghee Sambar Idli",
    category: "veg",
    isVeg: true,
    price: 90,
    offerPrice: 75,
    rating: 4.8,
    description: "Mini soft steamed rice cakes soaked in hot piping sambar and topped with pure melted cow ghee.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "veg-4",
    name: "Venn Pongal",
    category: "veg",
    isVeg: true,
    price: 100,
    offerPrice: 85,
    rating: 4.7,
    description: "Creamy rice and lentil porridge tempered with black pepper, cumin, ginger, ghee, and roasted cashews.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "veg-5",
    name: "Poori Masala",
    category: "veg",
    isVeg: true,
    price: 100,
    offerPrice: 85,
    rating: 4.4,
    description: "Three pieces of puffy golden fried wheat bread served with spiced potato mash and coconut chutney.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "veg-6",
    name: "Chappathi Kurma",
    category: "veg",
    isVeg: true,
    price: 90,
    offerPrice: 75,
    rating: 4.3,
    description: "Soft whole wheat flatbreads (3 pcs) served with rich mixed vegetable kurma gravy.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "veg-7",
    name: "Malabar Parotta (2 pcs)",
    category: "veg",
    isVeg: true,
    price: 80,
    offerPrice: 65,
    rating: 4.6,
    description: "Flaky, layered soft flatbread made of refined flour, served with veg salna curry.",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "veg-8",
    name: "Schezwan Fried Rice",
    category: "veg",
    isVeg: true,
    price: 160,
    offerPrice: 140,
    rating: 4.2,
    description: "Basmati rice wok-tossed with spicy Schezwan sauce, fresh veggies, spring onion, and garlic.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "veg-9",
    name: "Hakka Veg Noodles",
    category: "veg",
    isVeg: true,
    price: 150,
    offerPrice: 130,
    rating: 4.1,
    description: "Indo-Chinese style stirred noodles with capsicum, cabbage, carrots, soy sauce, and white pepper.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },

  // Non-Veg Items
  {
    id: "nv-1",
    name: "Classic Chicken Biryani",
    category: "non-veg",
    isVeg: false,
    price: 220,
    offerPrice: 189,
    rating: 4.7,
    description: "Aromatic Basmati rice cooked with tender chicken pieces, saffron, mint, and secret house spices.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "nv-2",
    name: "Mutton Dum Biryani",
    category: "non-veg",
    isVeg: false,
    price: 320,
    offerPrice: 289,
    rating: 4.9,
    description: "Slow-cooked layered basmati rice with juicy mutton chops, cardamom, and rich ghee gravy.",
    image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "nv-3",
    name: "Spicy Fish Biryani",
    category: "non-veg",
    isVeg: false,
    price: 280,
    offerPrice: 249,
    rating: 4.5,
    description: "Seeraga Samba rice flavored with roasted fish fillets cooked in yogurt and coriander spice marinade.",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "nv-4",
    name: "Chicken 65 (Boneless)",
    category: "non-veg",
    isVeg: false,
    price: 180,
    offerPrice: 150,
    rating: 4.6,
    description: "Deep-fried spicy chicken bites marinated with ginger-garlic paste, curry leaves, and red chilies.",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "nv-5",
    name: "Chicken Lollipop (4 pcs)",
    category: "non-veg",
    isVeg: false,
    price: 190,
    offerPrice: 160,
    rating: 4.4,
    description: "Crispy chicken wings pulled down to resemble lollipops, coated in hot chili garlic glaze.",
    image: "https://images.unsplash.com/photo-1598515214211-89d3e73ae83b?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "nv-6",
    name: "Grill Chicken (Half)",
    category: "non-veg",
    isVeg: false,
    price: 240,
    offerPrice: 210,
    rating: 4.5,
    description: "Tender chicken marinated in yogurt and spices, grilled to perfection on a charcoal spit rotisserie.",
    image: "https://images.unsplash.com/photo-1598103442097-8b743e2b04c6?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "nv-7",
    name: "Tandoori Chicken (Half)",
    category: "non-veg",
    isVeg: false,
    price: 250,
    offerPrice: 220,
    rating: 4.6,
    description: "Chicken marinated in yogurt and Indian spices, cooked at intense temperatures in a clay tandoor oven.",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "nv-8",
    name: "Pepper Chicken Fry",
    category: "non-veg",
    isVeg: false,
    price: 200,
    offerPrice: 170,
    rating: 4.7,
    description: "Dry chicken fry sautéed with freshly crushed black pepper corns, curry leaves, and green chilies.",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "nv-9",
    name: "Special Chicken Shawarma",
    category: "non-veg",
    isVeg: false,
    price: 130,
    offerPrice: 110,
    rating: 4.5,
    description: "Slow-roasted chicken shavings wrapped in soft pita bread with garlic mayonnaise and pickled cucumbers.",
    image: "https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "nv-10",
    name: "BBQ Chicken (Half)",
    category: "non-veg",
    isVeg: false,
    price: 260,
    offerPrice: 229,
    rating: 4.4,
    description: "Flame-grilled chicken glazed with sweet and smoky BBQ sauce.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },

  // Sweets
  {
    id: "sw-1",
    name: "Gulab Jamun (2 pcs)",
    category: "sweets",
    isVeg: true,
    price: 60,
    offerPrice: 50,
    rating: 4.8,
    description: "Deep fried khoya milk balls soaked in sweet cardamom-infused sugar syrup.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "sw-2",
    name: "Special Jangiri (250g)",
    category: "sweets",
    isVeg: true,
    price: 140,
    offerPrice: 120,
    rating: 4.7,
    description: "Traditional flower-shaped sweet made from black gram flour, fried and soaked in sugar syrup.",
    image: "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "sw-3",
    name: "Motichoor Laddu (4 pcs)",
    category: "sweets",
    isVeg: true,
    price: 100,
    offerPrice: 80,
    rating: 4.6,
    description: "Sweet balls made from tiny fried gram flour globules, flavored with saffron and ghee.",
    image: "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "sw-4",
    name: "Ghee Mysore Pak (250g)",
    category: "sweets",
    isVeg: true,
    price: 180,
    offerPrice: 150,
    rating: 4.9,
    description: "Legendary melt-in-your-mouth royal sweet made from chickpea flour, sugar, and generous pure ghee.",
    image: "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "sw-5",
    name: "Milk Rasgulla (4 pcs)",
    category: "sweets",
    isVeg: true,
    price: 90,
    offerPrice: 80,
    rating: 4.5,
    description: "Spongy, white cottage cheese dumplings cooked in light, sweet sugar syrup.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },

  // Ice Cream
  {
    id: "ic-1",
    name: "Premium Vanilla Bean",
    category: "ice-cream",
    isVeg: true,
    price: 90,
    offerPrice: 70,
    rating: 4.3,
    description: "Classic creamy ice cream blended with natural Madagascan vanilla pods.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "ic-2",
    name: "Double Chocolate Fusion",
    category: "ice-cream",
    isVeg: true,
    price: 100,
    offerPrice: 85,
    rating: 4.6,
    description: "Rich dark Belgian chocolate ice cream studded with chocolate fudge chips.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "ic-3",
    name: "Butterscotch Crunch",
    category: "ice-cream",
    isVeg: true,
    price: 100,
    offerPrice: 85,
    rating: 4.4,
    description: "Creamy butterscotch flavored base mixed with crunchy caramelized cashew praline.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "ic-4",
    name: "Rich Kulfi Slice",
    category: "ice-cream",
    isVeg: true,
    price: 80,
    offerPrice: 65,
    rating: 4.7,
    description: "Traditional dense Indian ice cream flavored with saffron, cardamom, pistachio, and almond.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },

  // Juices
  {
    id: "jc-1",
    name: "Fresh Mango Nectar",
    category: "juices",
    isVeg: true,
    price: 80,
    offerPrice: 69,
    rating: 4.7,
    description: "Chilled pulpy juice freshly squeezed from organic Salem mangoes.",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "jc-2",
    name: "Watermelon Cooler",
    category: "juices",
    isVeg: true,
    price: 70,
    offerPrice: 59,
    rating: 4.4,
    description: "Refreshing hydrating summer drink made with fresh watermelon chunks and mint leaves.",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "jc-3",
    name: "Pure Orange Juice",
    category: "juices",
    isVeg: true,
    price: 90,
    offerPrice: 79,
    rating: 4.3,
    description: "Rich in Vitamin C, freshly pressed orange juice with a touch of honey.",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },

  // Snacks
  {
    id: "sn-1",
    name: "Onion Samosa (3 pcs)",
    category: "snacks",
    isVeg: true,
    price: 45,
    offerPrice: 35,
    rating: 4.5,
    description: "Crispy triangular pastry shells stuffed with seasoned onions, spices, and mint.",
    image: "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "sn-2",
    name: "Crispy Medu Vada (2 pcs)",
    category: "snacks",
    isVeg: true,
    price: 50,
    offerPrice: 40,
    rating: 4.6,
    description: "Golden fried donut-shaped lentil fritters spiced with peppercorns, ginger, and curry leaves.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "sn-3",
    name: "Assorted Veg Bajji (4 pcs)",
    category: "snacks",
    isVeg: true,
    price: 60,
    offerPrice: 50,
    rating: 4.4,
    description: "Gram flour batter coated deep-fried fritters of potato, plantain, and onion rings.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "sn-4",
    name: "Crispy French Fries",
    category: "snacks",
    isVeg: true,
    price: 110,
    offerPrice: 90,
    rating: 4.2,
    description: "Salted golden potato fingers, crispy outside and fluffy inside, served with tomato ketchup.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },

  // Desserts
  {
    id: "ds-1",
    name: "Fudge Choco Brownie",
    category: "desserts",
    isVeg: true,
    price: 130,
    offerPrice: 110,
    rating: 4.7,
    description: "Rich, dense chocolate fudge square baked with walnuts and served with a gloss of chocolate syrup.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    reviews: []
  },
  {
    id: "ds-2",
    name: "Royal Falooda",
    category: "desserts",
    isVeg: true,
    price: 160,
    offerPrice: 139,
    rating: 4.8,
    description: "Grand dessert beverage layered with rose syrup, vermicelli, sweet basil seeds, milk, vanilla ice cream, and dry nuts.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    reviews: []
  }
];

// --- MULTILINGUAL TRANSLATION DICTIONARY ---
const translations = {
  en: {
    title: "Keerthu Online Food Delivery",
    tagline: "Vibrant Taste of Tamil Nadu to Your Doorstep",
    search_placeholder: "Search for tasty foods, categories...",
    home: "Home",
    menu: "Menu",
    cart: "Cart",
    offers: "Offers",
    tracking: "Track Order",
    profile: "My Profile",
    admin: "Admin",
    veg: "Pure Veg",
    non_veg: "Non-Veg",
    all: "All Foods",
    add_to_cart: "Add to Cart",
    buy_now: "Buy Now",
    wishlist: "Wishlist",
    cart_total: "Cart Total",
    checkout: "Checkout",
    grand_total: "Grand Total",
    invoice: "Tax Invoice",
    pay_method: "Payment Method",
    cancel_order: "Cancel Order",
    reorder: "Reorder",
    points: "Loyalty Points",
    revenue: "Total Revenue",
    orders: "Active Orders",
    ratings: "Reviews & Ratings",
    delivery_status: "Delivery Status",
    referral: "Referral Link",
    welcome: "Welcome back, Foodie!"
  },
  ta: {
    title: "கீர்த்து ஆன்லைன் உணவு விநியோகம்",
    tagline: "தமிழ்நாட்டின் பாரம்பரிய சுவை உங்கள் வாசலில்",
    search_placeholder: "சுவையான உணவுகள், பிரிவுகளைத் தேடுங்கள்...",
    home: "முகப்பு",
    menu: "பட்டியல்",
    cart: "கூடை",
    offers: "சலுகைகள்",
    tracking: "ஆர்டர் டிராக்கிங்",
    profile: "சுயவிவரம்",
    admin: "நிர்வாகம்",
    veg: "சைவம் மட்டும்",
    non_veg: "அசைவம்",
    all: "அனைத்து உணவுகள்",
    add_to_cart: "கூடையில் சேர்",
    buy_now: "இப்போதே வாங்கு",
    wishlist: "விருப்பப்பட்டியல்",
    cart_total: "கூடையின் மதிப்பு",
    checkout: "பணம் செலுத்து",
    grand_total: "மொத்த தொகை",
    invoice: "வரி விலைப்பட்டியல்",
    pay_method: "கட்டண முறை",
    cancel_order: "ஆர்டரை ரத்து செய்",
    reorder: "மறுஆர்டர் செய்",
    points: "நம்பிக்கை புள்ளிகள்",
    revenue: "மொத்த வருவாய்",
    orders: "செயலில் உள்ள ஆர்டர்கள்",
    ratings: "மதிப்புரைகள் & மதிப்பீடுகள்",
    delivery_status: "விநியோக நிலை",
    referral: "பரிந்துரை இணைப்பு",
    welcome: "மீண்டும் வருக, உணவு பிரியரே!"
  },
  hi: {
    title: "कीर्त्तु ऑनलाइन फ़ूड डिलीवरी",
    tagline: "तमिलनाडु का पारंपरिक स्वाद अब आपके द्वार पर",
    search_placeholder: "स्वादिष्ट भोजन, श्रेणियों की खोज करें...",
    home: "होम",
    menu: "मेन्यू",
    cart: "कार्ट",
    offers: "ऑफ़र",
    tracking: "ऑर्डर ट्रैक करें",
    profile: "मेरी प्रोफ़ाइल",
    admin: "एडमिन",
    veg: "शुद्ध शाकाहारी",
    non_veg: "मांसाहारी",
    all: "सभी भोजन",
    add_to_cart: "कार्ट में जोड़ें",
    buy_now: "अभी खरीदें",
    wishlist: "विशलिस्ट",
    cart_total: "कार्ट मूल्य",
    checkout: "चेकआउट",
    grand_total: "कुल राशि",
    invoice: "टैक्स इनवॉइस",
    pay_method: "भुगतान का प्रकार",
    cancel_order: "ऑर्डर रद्द करें",
    reorder: "पुनः ऑर्डर करें",
    points: "लॉयल्टी पॉइंट्स",
    revenue: "कुल राजस्व",
    orders: "सक्रिय ऑर्डर",
    ratings: "समीक्षा और रेटिंग",
    delivery_status: "वितरण स्थिति",
    referral: "रेफरल लिंक",
    welcome: "आपका स्वागत है, भोजन प्रेमी!"
  },
  ml: {
    title: "കീർത്തു ഓൺലൈൻ ഫുഡ് ഡെലിവറി",
    tagline: "തമിഴ്‌നാടിന്റെ തനത് രുചി നിങ്ങളുടെ പടിവാതിൽക്കൽ",
    search_placeholder: "രുചികരമായ ഭക്ഷണങ്ങൾ തിരയുക...",
    home: "ഹോം",
    menu: "മെനു",
    cart: "കാർട്ട്",
    offers: "ഓഫറുകൾ",
    tracking: "ട്രാക്കിംഗ്",
    profile: "പ്രൊഫൈൽ",
    admin: "അഡ്മിൻ",
    veg: "വെജിറ്റേറിയൻ",
    non_veg: "നോൺ-വെജ്",
    all: "എല്ലാ ഭക്ഷണങ്ങളും",
    add_to_cart: "കാർട്ടിൽ ചേർക്കുക",
    buy_now: "ഇപ്പോൾ വാങ്ങുക",
    wishlist: "ഇഷ്ടവിഭവങ്ങൾ",
    cart_total: "കാർട്ട് തുക",
    checkout: "ചെക്ക്ഔട്ട്",
    grand_total: "ആകെ തുക",
    invoice: "ഇൻവോയ്സ്",
    pay_method: "പേയ്മെന്റ് രീതി",
    cancel_order: "ഓർഡർ റദ്ദാക്കുക",
    reorder: "വീണ്ടും ഓർഡർ ചെയ്യുക",
    points: "ലോയൽറ്റി പോയിന്റുകൾ",
    revenue: "ആകെ വരുമാനം",
    orders: "സജീവ ഓർഡറുകൾ",
    ratings: "റേറ്റിംഗുകൾ",
    delivery_status: "ഡെലിവറി സ്റ്റാറ്റസ്",
    referral: "റഫറൽ ലിങ്ക്",
    welcome: "വീണ്ടും സ്വാഗതം, ഭക്ഷണപ്രിയരേ!"
  },
  te: {
    title: "కీర్తు ఆన్‌లైన్ ఫుడ్ డెలివరీ",
    tagline: "తమిళనాడు సాంప్రదాయ రుచులు మీ ఇంటి వద్దకే",
    search_placeholder: "రుచికరమైన ఆహారాన్ని వెతకండి...",
    home: "హోమ్",
    menu: "మెనూ",
    cart: "కార్ట్",
    offers: "ఆఫర్లు",
    tracking: "ట్రాకింగ్",
    profile: "నా ప్రొఫైల్",
    admin: "అడ్మిన్",
    veg: "వెజిటేరియన్",
    non_veg: "నాన్-వెజ్",
    all: "అన్ని ఆహారాలు",
    add_to_cart: "కార్ట్‌లో చేర్చు",
    buy_now: "ఇప్పుడే కొనండి",
    wishlist: "ఇష్టమైనవి",
    cart_total: "కార్ట్ మొత్తం",
    checkout: "చెక్అవుట్",
    grand_total: "మొత్తం ధర",
    invoice: "ఇన్వాయిస్",
    pay_method: "చెల్లింపు పద్ధతి",
    cancel_order: "ఆరడర్ రద్దు చేయి",
    reorder: "మళ్ళీ ఆర్డర్ చేయి",
    points: "లాయల్టీ పాయింట్లు",
    revenue: "మొత్తం రాబడి",
    orders: "సక్రియ ఆర్డర్లు",
    ratings: "సమీక్షలు",
    delivery_status: "డెలివరీ స్థితి",
    referral: "రెఫరల్ లింక్",
    welcome: "తిరిగి స్వాగతం, ఆహార ప్రియులారా!"
  },
  kn: {
    title: "ಕೀರ್ತು ಆನ್‌ಲೈನ್ ಫುಡ್ ಡೆಲಿವರಿ",
    tagline: "ತಮಿಳುನಾಡಿನ ಸಾಂಪ್ರದಾಯಿಕ ರುಚಿ ನಿಮ್ಮ ಮನೆ ಬಾಗಿಲಿಗೆ",
    search_placeholder: "ರುಚಿಕರವಾದ ಆಹಾರವನ್ನು ಹುಡುಕಿ...",
    home: "ಹೋಮ್",
    menu: "ಮೆನು",
    cart: "ಕಾರ್ಟ್",
    offers: "ಕೊಡುಗೆಗಳು",
    tracking: "ಟ್ರ್ಯಾಕಿಂಗ್",
    profile: "ನನ್ನ ಪ್ರೊಫೈಲ್",
    admin: "ಅಡ್ಮಿನ್",
    veg: "ಸಸ್ಯಾಹಾರಿ",
    non_veg: "ಮಾಂಸಾಹಾರಿ",
    all: "ಎಲ್ಲಾ ಆಹಾರಗಳು",
    add_to_cart: "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ",
    buy_now: "ಈಗಲೇ ಖರೀದಿಸಿ",
    wishlist: "ಅಚ್ಚುಮೆಚ್ಚಿನವುಗಳು",
    cart_total: "ಕಾರ್ಟ್ ಒಟ್ಟು",
    checkout: "ಚೆಕ್ಔಟ್",
    grand_total: "ಒಟ್ಟು ಮೊತ್ತ",
    invoice: "ಸರಕುಪಟ್ಟಿ",
    pay_method: "ಪಾವತಿ ವಿಧಾನ",
    cancel_order: "ಆರ್ಡರ್ ರದ್ದುಮಾಡಿ",
    reorder: "ಮರು ಆರ್ಡರ್ ಮಾಡಿ",
    points: "ಲಾಯಲ್ಟಿ ಪಾಯಿಂಟ್‌ಗಳು",
    revenue: "ಒಟ್ಟು ಆದಾಯ",
    orders: "ಸಕ್ರಿಯ ಆರ್ಡರ್‌ಗಳು",
    ratings: "ವಿಮರ್ಶೆಗಳು",
    delivery_status: "ಡೆಲಿವರಿ ಸ್ಥಿತಿ",
    referral: "ಉಲ್ಲೇಖ ಲಿಂಕ್",
    welcome: "ಸ್ವಾಗತ, ಆಹಾರ ಪ್ರೇಮಿಗಳೇ!"
  },
  ar: {
    title: "توصيل طعام كيرثو عبر الإنترنت",
    tagline: "طعم تاميل نادو الأصيل إلى باب منزلك",
    search_placeholder: "ابحث عن الأطعمة اللذيذة أو التصنيفات...",
    home: "الرئيسية",
    menu: "القائمة",
    cart: "السلة",
    offers: "العروض",
    tracking: "تتبع الطلب",
    profile: "ملفي الشخصي",
    admin: "لوحة التحكم",
    veg: "نباتي فقط",
    non_veg: "غير نباتي",
    all: "كل الأطعمة",
    add_to_cart: "إضافة للسلة",
    buy_now: "شراء الآن",
    wishlist: "المفضلة",
    cart_total: "إجمالي السلة",
    checkout: "الدفع والشراء",
    grand_total: "الإجمالي الكلي",
    invoice: "فاتورة ضريبية",
    pay_method: "طريقة الدفع",
    cancel_order: "إلغاء الطلب",
    reorder: "إعادة الطلب",
    points: "نقاط الولاء",
    revenue: "إجمالي الإيرادات",
    orders: "الطلبات النشطة",
    ratings: "التقييمات والمراجعات",
    delivery_status: "حالة التوصيل",
    referral: "رابط الإحالة",
    welcome: "مرحباً بك مجدداً، يا محب الطعام!"
  }
};

// --- APP GLOBAL STATE ---
let cart = JSON.parse(localStorage.getItem('keerthu_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('keerthu_wishlist')) || [];
let currentLang = localStorage.getItem('keerthu_lang') || 'en';
let activeTheme = localStorage.getItem('keerthu_theme') || 'light';
let userProfile = JSON.parse(localStorage.getItem('keerthu_profile')) || {
  name: "Arun Swaminathan",
  email: "arun.swami@gmail.com",
  phone: "+91 98765 43210",
  address: "Plot 42, 2nd Main Road, Besant Nagar, Chennai - 600090",
  loyaltyPoints: 350
};

// Default Admin orders for initial view
let mockOrders = [
  {
    id: "KFD-9284-A",
    customer: "Arun Swaminathan",
    address: "Besant Nagar, Chennai",
    items: [
      { name: "Dindigul Biryani", qty: 2, price: 249 },
      { name: "Madurai Jigarthanda", qty: 2, price: 99 }
    ],
    total: 696,
    status: "Delivered",
    payment: "UPI (Google Pay)",
    date: "2026-06-12 18:30"
  },
  {
    id: "KFD-5819-B",
    customer: "Priya Sundar",
    address: "Adyar, Chennai",
    items: [
      { name: "Kari Dosa", qty: 1, price: 199 },
      { name: "Tirunelveli Halwa", qty: 1, price: 120 }
    ],
    total: 319,
    status: "Preparing",
    payment: "Cash on Delivery",
    date: "2026-06-13 00:15"
  }
];

let activeOrder = null; // Stored when user makes a checkout
let trackingTimerInterval = null;

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(activeTheme);
  applyLanguage(currentLang);
  setupEventListeners();
  initHeroSlider();
  initAdSlider();
  renderFeaturedSpecials();
  renderCategoriesFilter();
  renderMenu();
  updateCartBadges();
  renderCart();
  renderAdminDashboard();
  renderOrderHistory();

  // Route initial hash or default to home
  handleRouting();
  window.addEventListener("hashchange", handleRouting);
});

// --- THEME ENGINE ---
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  activeTheme = theme;
  localStorage.setItem('keerthu_theme', theme);

  const themeIcon = document.getElementById("theme-toggle-icon");
  if (themeIcon) {
    if (theme === 'dark') {
      themeIcon.className = "fa-solid fa-sun text-warning";
    } else {
      themeIcon.className = "fa-solid fa-moon text-primary";
    }
  }
}

function toggleTheme() {
  const nextTheme = activeTheme === 'light' ? 'dark' : 'light';
  applyTheme(nextTheme);
  showToast("Theme Updated", `Switched to ${nextTheme.toUpperCase()} mode!`, "fa-circle-half-stroke");
}

// --- TRANSLATION ENGINE ---
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('keerthu_lang', lang);

  // Apply RTL for Arabic
  if (lang === 'ar') {
    document.body.classList.add("rtl-mode");
    document.body.dir = "rtl";
  } else {
    document.body.classList.remove("rtl-mode");
    document.body.removeAttribute("dir");
  }

  // Update DOM translation nodes
  const transElements = document.querySelectorAll("[data-translate-key]");
  transElements.forEach(el => {
    const key = el.getAttribute("data-translate-key");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Update input placeholders
  const searchBar = document.getElementById("global-search");
  if (searchBar && translations[lang]["search_placeholder"]) {
    searchBar.placeholder = translations[lang]["search_placeholder"];
  }

  // Update language select active check
  const activeLangLabel = document.getElementById("active-lang-label");
  if (activeLangLabel) {
    activeLangLabel.textContent = lang.toUpperCase();
  }

  // Refresh menu content to handle Tamil Name displays
  renderFeaturedSpecials();
  renderMenu();
}

// --- ROUTER (SPA) ---
function handleRouting() {
  const hash = window.location.hash || "#home";
  const views = document.querySelectorAll(".view-section");
  let targetViewId = hash.replace("#", "view-");

  // Safety fallback
  if (!document.getElementById(targetViewId)) {
    targetViewId = "view-home";
  }

  views.forEach(view => {
    view.classList.remove("active-view");
  });

  const targetView = document.getElementById(targetViewId);
  if (targetView) {
    targetView.classList.add("active-view");
  }

  // Set active nav link
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  navLinks.forEach(link => {
    if (link.getAttribute("href") === hash) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Special hooks
  if (hash === "#offers") {
    initScratchCard();
  }
}

function navigateTo(hash) {
  window.location.hash = hash;
}

// --- EVENT LISTENERS SETUP ---
function setupEventListeners() {
  // Theme toggler
  document.getElementById("theme-toggler")?.addEventListener("click", toggleTheme);

  // Search input handler
  document.getElementById("global-search")?.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (window.location.hash !== "#menu") {
      navigateTo("#menu");
    }
    renderMenu(query);
  });

  // Admin New Food Form
  document.getElementById("admin-add-food-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    addNewFoodItem();
  });

  // Profile Edit Form
  document.getElementById("profile-edit-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    saveProfile();
  });
}

// --- TOAST NOTIFICATIONS (SMS & Push Style) ---
function showToast(title, message, iconClass = "fa-bell") {
  const container = document.getElementById("toast-notifications-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "sms-alert";
  toast.innerHTML = `
    <div class="sms-alert-icon">
      <i class="fa-solid ${iconClass}"></i>
    </div>
    <div class="sms-alert-body">
      <h6>${title}</h6>
      <p>${message}</p>
    </div>
  `;

  container.appendChild(toast);

  // Play a mock sound/vibe inside UI (micro-anim)
  toast.style.transform = "translateX(120%)";
  setTimeout(() => {
    toast.style.transform = "translateX(0)";
  }, 50);

  // Auto remove
  setTimeout(() => {
    toast.classList.add("closing");
    toast.addEventListener("animationend", () => {
      toast.remove();
    });
  }, 4500);
}

// --- HERO SLIDER ---
let currentHeroSlideIndex = 0;
function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  if (!slides.length) return;

  setInterval(() => {
    slides[currentHeroSlideIndex].classList.remove("active");
    currentHeroSlideIndex = (currentHeroSlideIndex + 1) % slides.length;
    slides[currentHeroSlideIndex].classList.add("active");
  }, 5000);
}

// --- ADS SLIDER ---
let currentAdSlideIndex = 0;
function initAdSlider() {
  const slides = document.querySelectorAll(".ad-slide");
  if (!slides.length) return;

  setInterval(() => {
    slides[currentAdSlideIndex].classList.remove("active");
    currentAdSlideIndex = (currentAdSlideIndex + 1) % slides.length;
    slides[currentAdSlideIndex].classList.add("active");
  }, 6000);
}

// --- RENDER TRADITIONAL FOODS SPECIAL GRID ---
function renderFeaturedSpecials() {
  const container = document.getElementById("traditional-specials-grid");
  if (!container) return;

  const specials = foodItems.filter(item => item.category === "traditional").slice(0, 4);
  container.innerHTML = "";

  specials.forEach(item => {
    const isWish = wishlist.includes(item.id) ? "active" : "";
    const nameDisplay = currentLang === 'ta' ? (item.tamilName || item.name) : item.name;
    const itemCard = `
      <div class="col-md-6 col-lg-3">
        <div class="food-card animate-pulse-gold">
          <span class="food-badge" data-translate-key="offers">Specials</span>
          <div class="food-wishlist ${isWish}" onclick="toggleWishlist('${item.id}', this)">
            <i class="fa-regular fa-heart"></i>
          </div>
          <div class="food-card-img-wrapper" onclick="showProductDetails('${item.id}')">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div class="p-3">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="food-type-icon ${item.isVeg ? 'veg' : 'non-veg'}"></span>
              <div class="rating-stars">
                <i class="fa-solid fa-star"></i>
                <span class="text-muted small">(${item.rating})</span>
              </div>
            </div>
            <h5 class="fw-bold text-truncate cursor-pointer" onclick="showProductDetails('${item.id}')">${nameDisplay}</h5>
            <p class="text-secondary small text-truncate mb-2">${item.description}</p>
            <div class="d-flex align-items-center justify-content-between mt-2">
              <div>
                <span class="fw-bold text-primary fs-5">₹${item.offerPrice}</span>
                <span class="text-muted text-decoration-line-through small ms-1">₹${item.price}</span>
              </div>
              <button class="btn btn-sm btn-primary-premium" onclick="addToCart('${item.id}')">
                <i class="fa-solid fa-plus"></i> <span data-translate-key="add_to_cart">Add</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    container.innerHTML += itemCard;
  });
}

// --- RENDER DYNAMIC CATEGORIES FILTER ---
let selectedCategory = 'all';
function renderCategoriesFilter() {
  const container = document.getElementById("categories-scroller-container");
  if (!container) return;

  const categories = [
    { id: 'all', name: 'All Foods', icon: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=100&q=80' },
    { id: 'traditional', name: 'Traditional', icon: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=100&q=80' },
    { id: 'veg', name: 'Pure Veg', icon: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=100&q=80' },
    { id: 'non-veg', name: 'Non Veg', icon: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=100&q=80' },
    { id: 'sweets', name: 'Sweets', icon: 'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=100&q=80' },
    { id: 'ice-cream', name: 'Ice Cream', icon: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=100&q=80' },
    { id: 'juices', name: 'Juices', icon: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=100&q=80' },
    { id: 'snacks', name: 'Snacks', icon: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=100&q=80' },
    { id: 'desserts', name: 'Desserts', icon: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=100&q=80' }
  ];

  container.innerHTML = "";
  categories.forEach(cat => {
    const isActive = cat.id === selectedCategory ? 'active' : '';
    container.innerHTML += `
      <div class="category-pill ${isActive}" onclick="filterByCategory('${cat.id}')">
        <img src="${cat.icon}" alt="${cat.name}">
        <span class="small fw-bold">${cat.name}</span>
      </div>
    `;
  });
}

function filterByCategory(catId) {
  selectedCategory = catId;
  renderCategoriesFilter();
  renderMenu();
}

// --- RENDER MENU VIEW ---
let activeSort = 'default';
function renderMenu(searchQuery = "") {
  const container = document.getElementById("menu-items-grid");
  if (!container) return;

  let filtered = [...foodItems];

  // Apply category filter
  if (selectedCategory !== 'all') {
    filtered = filtered.filter(item => item.category === selectedCategory);
  }

  // Apply search query
  if (searchQuery) {
    filtered = filtered.filter(item => 
      item.name.toLowerCase().includes(searchQuery) || 
      (item.tamilName && item.tamilName.includes(searchQuery)) ||
      item.category.toLowerCase().includes(searchQuery)
    );
  }

  // Apply Veg/Non-Veg Quick Toggle Switch
  const vegToggle = document.getElementById("filter-veg-toggle");
  if (vegToggle && vegToggle.checked) {
    filtered = filtered.filter(item => item.isVeg);
  }

  // Apply Sorting
  if (activeSort === 'low-high') {
    filtered.sort((a, b) => a.offerPrice - b.offerPrice);
  } else if (activeSort === 'high-low') {
    filtered.sort((a, b) => b.offerPrice - a.offerPrice);
  } else if (activeSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  container.innerHTML = "";

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="fa-solid fa-face-frown text-muted fs-1 mb-3"></i>
        <h4 class="text-secondary">No items found matching your filters.</h4>
      </div>
    `;
    return;
  }

  filtered.forEach(item => {
    const isWish = wishlist.includes(item.id) ? "active" : "";
    const nameDisplay = currentLang === 'ta' ? (item.tamilName || item.name) : item.name;
    const discount = Math.round(((item.price - item.offerPrice) / item.price) * 100);

    const card = `
      <div class="col-md-6 col-lg-4 mb-4">
        <div class="food-card">
          ${discount > 0 ? `<span class="food-badge">${discount}% OFF</span>` : ''}
          <div class="food-wishlist ${isWish}" onclick="toggleWishlist('${item.id}', this)">
            <i class="fa-regular fa-heart"></i>
          </div>
          <div class="food-card-img-wrapper" onclick="showProductDetails('${item.id}')">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div class="p-3">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="food-type-icon ${item.isVeg ? 'veg' : 'non-veg'}"></span>
              <div class="rating-stars">
                <i class="fa-solid fa-star"></i>
                <span class="text-muted small">(${item.rating})</span>
              </div>
            </div>
            <h5 class="fw-bold cursor-pointer text-truncate" onclick="showProductDetails('${item.id}')">${nameDisplay}</h5>
            <p class="text-secondary small text-truncate mb-2">${item.description}</p>
            <div class="d-flex align-items-center justify-content-between mt-3">
              <div>
                <span class="fw-bold text-primary fs-5">₹${item.offerPrice}</span>
                <span class="text-muted text-decoration-line-through small ms-1">₹${item.price}</span>
              </div>
              <button class="btn btn-sm btn-primary-premium" onclick="addToCart('${item.id}')">
                <i class="fa-solid fa-cart-plus"></i> <span data-translate-key="add_to_cart">Add</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    container.innerHTML += card;
  });
}

function handleMenuSort(sortType) {
  activeSort = sortType;
  renderMenu();
}

function toggleVegOnly() {
  renderMenu();
}

// --- PRODUCT DETAILS MODULE ---
let activeProductId = null;
function showProductDetails(id) {
  const item = foodItems.find(p => p.id === id);
  if (!item) return;

  activeProductId = id;
  const nameDisplay = currentLang === 'ta' ? (item.tamilName || item.name) : item.name;

  document.getElementById("detail-image").src = item.image;
  document.getElementById("detail-name").textContent = nameDisplay;
  document.getElementById("detail-desc").textContent = item.description;
  document.getElementById("detail-offer-price").textContent = `₹${item.offerPrice}`;
  document.getElementById("detail-orig-price").textContent = `₹${item.price}`;
  document.getElementById("detail-rating").textContent = item.rating;

  // Customization Options Clear/Init
  const addOns = document.querySelectorAll(".customization-option");
  addOns.forEach(o => o.classList.remove("selected"));

  // Reviews Render
  renderReviews(item);

  // Show Details View
  navigateTo("#product-details");
}

function toggleCustomization(el) {
  el.classList.toggle("selected");
}

function renderReviews(product) {
  const container = document.getElementById("reviews-list-container");
  if (!container) return;

  container.innerHTML = "";
  if (!product.reviews || product.reviews.length === 0) {
    container.innerHTML = `<p class="text-muted small">No reviews yet. Be the first to review this dish!</p>`;
    return;
  }

  product.reviews.forEach(r => {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars += i <= r.rating ? `<i class="fa-solid fa-star text-warning small"></i>` : `<i class="fa-regular fa-star text-warning small"></i>`;
    }

    container.innerHTML += `
      <div class="border-bottom pb-2 mb-2">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <strong class="small">${r.user}</strong>
          <span class="text-muted" style="font-size: 0.75rem;">${r.date}</span>
        </div>
        <div class="mb-1">${stars}</div>
        <p class="text-secondary small mb-0">${r.comment}</p>
      </div>
    `;
  });
}

function submitProductReview() {
  const nameInput = document.getElementById("review-user-name");
  const commentInput = document.getElementById("review-comment");
  const ratingSelect = document.getElementById("review-rating");

  if (!nameInput.value.trim() || !commentInput.value.trim()) {
    showToast("Error", "Please fill in all review fields.", "fa-triangle-exclamation");
    return;
  }

  const item = foodItems.find(p => p.id === activeProductId);
  if (!item) return;

  const newReview = {
    user: nameInput.value.trim(),
    rating: parseInt(ratingSelect.value),
    comment: commentInput.value.trim(),
    date: new Date().toISOString().split('T')[0]
  };

  if (!item.reviews) item.reviews = [];
  item.reviews.unshift(newReview);

  // Clear inputs
  nameInput.value = "";
  commentInput.value = "";
  ratingSelect.value = "5";

  showToast("Review Posted", "Thank you for rating our dish!", "fa-circle-check");
  renderReviews(item);
}

// --- WISHLIST SYSTEM ---
function toggleWishlist(id, el) {
  const index = wishlist.indexOf(id);
  if (index === -1) {
    wishlist.push(id);
    el.classList.add("active");
    showToast("Added to Wishlist", "Saved item in your favorites list.", "fa-heart");
  } else {
    wishlist.splice(index, 1);
    el.classList.remove("active");
    showToast("Removed from Wishlist", "Item removed from favorites.", "fa-heart-broken");
  }
  localStorage.setItem('keerthu_wishlist', JSON.stringify(wishlist));
  updateCartBadges();
}

// --- CART STATE MANAGEMENT ---
function addToCart(id, navigate = false) {
  const item = foodItems.find(p => p.id === id);
  if (!item) return;

  // Check if customization was selected in Detail View
  let finalPrice = item.offerPrice;
  let customLabel = "";

  if (activeProductId === id && window.location.hash === "#product-details") {
    const selectedCustoms = document.querySelectorAll(".customization-option.selected");
    if (selectedCustoms.length > 0) {
      selectedCustoms.forEach(c => {
        finalPrice += parseInt(c.getAttribute("data-add-price"));
        customLabel += `+ ${c.querySelector('span').textContent} `;
      });
    }
  }

  const existing = cart.find(c => c.id === id && c.customization === customLabel);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      tamilName: item.tamilName,
      price: finalPrice,
      image: item.image,
      qty: 1,
      customization: customLabel.trim()
    });
  }

  saveCart();
  showToast("Added to Cart", `${item.name} added to your basket.`, "fa-cart-shopping");

  if (navigate) {
    navigateTo("#cart");
  }
}

function buyNow(id) {
  addToCart(id, false);
  navigateTo("#checkout");
}

function saveCart() {
  localStorage.setItem('keerthu_cart', JSON.stringify(cart));
  updateCartBadges();
  renderCart();
}

function updateCartBadges() {
  const badges = document.querySelectorAll(".cart-badge-count");
  badges.forEach(b => {
    b.textContent = cart.reduce((total, item) => total + item.qty, 0);
  });

  const wishBadges = document.querySelectorAll(".wishlist-badge-count");
  wishBadges.forEach(b => {
    b.textContent = wishlist.length;
  });
}

function changeQty(index, amount) {
  cart[index].qty += amount;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveCart();
}

// --- OFFERS & PROMO CODES ENGINE ---
let activePromoDiscount = 0;
let appliedPromoCode = "";

const activePromoCodes = {
  "WELCOME50": { type: "percent", value: 50, desc: "50% off on your first order" },
  "FESTIVAL20": { type: "percent", value: 20, desc: "20% off on Festive Tamil specials" },
  "DAILY10": { type: "fixed", value: 40, desc: "Flat ₹40 off on orders above ₹200" },
  "TAMIL25": { type: "percent", value: 25, desc: "25% off on Traditional Nadu items" }
};

function applyPromoCode() {
  const codeInput = document.getElementById("promo-code-input");
  if (!codeInput) return;

  const code = codeInput.value.toUpperCase().trim();
  if (activePromoCodes[code]) {
    appliedPromoCode = code;
    showToast("Promo Code Applied", `${code} applied successfully!`, "fa-ticket");
    renderCart();
  } else {
    showToast("Invalid Code", "Please enter a valid coupon code.", "fa-ticket-simple");
  }
}

// --- RENDER CART VIEW ---
function renderCart() {
  const container = document.getElementById("cart-items-container");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5">
        <i class="fa-solid fa-basket-shopping text-muted fs-1 mb-3"></i>
        <h4 class="text-secondary">Your basket is empty.</h4>
        <a href="#menu" class="btn btn-primary-premium mt-3">Browse Menu</a>
      </div>
    `;
    updatePricingSummary(0);
    return;
  }

  container.innerHTML = "";
  let subtotal = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;

    const row = `
      <div class="d-flex align-items-center justify-content-between border-bottom py-3">
        <div class="d-flex align-items-center gap-3">
          <img src="${item.image}" alt="${item.name}" style="width: 65px; height: 65px; object-fit: cover; border-radius: 10px;">
          <div>
            <h6 class="fw-bold mb-0">${currentLang === 'ta' ? (item.tamilName || item.name) : item.name}</h6>
            ${item.customization ? `<span class="text-primary small">${item.customization}</span><br>` : ''}
            <span class="text-muted small">₹${item.price} each</span>
          </div>
        </div>
        <div class="d-flex align-items-center gap-3">
          <div class="d-flex align-items-center border rounded-pill overflow-hidden bg-light" style="padding: 2px;">
            <button class="btn btn-sm btn-link text-decoration-none px-2" onclick="changeQty(${index}, -1)">
              <i class="fa-solid fa-minus text-dark" style="font-size: 0.75rem;"></i>
            </button>
            <span class="fw-bold px-2" style="font-size: 0.85rem;">${item.qty}</span>
            <button class="btn btn-sm btn-link text-decoration-none px-2" onclick="changeQty(${index}, 1)">
              <i class="fa-solid fa-plus text-dark" style="font-size: 0.75rem;"></i>
            </button>
          </div>
          <span class="fw-bold min-w-80 text-end">₹${itemTotal}</span>
          <button class="btn btn-sm text-danger" onclick="removeCartItem(${index})">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
    container.innerHTML += row;
  });

  updatePricingSummary(subtotal);
}

function updatePricingSummary(subtotal) {
  const discountAmount = calculateDiscount(subtotal);
  const gst = Math.round((subtotal - discountAmount) * 0.18);
  const deliveryCharge = subtotal > 0 ? 40 : 0;
  const grandTotal = subtotal > 0 ? (subtotal - discountAmount + gst + deliveryCharge) : 0;

  // Render pricing details in checkout forms & Cart
  setValue("cart-subtotal", `₹${subtotal}`);
  setValue("cart-discount", `-₹${discountAmount}`);
  setValue("cart-gst", `₹${gst}`);
  setValue("cart-delivery", `₹${deliveryCharge}`);
  setValue("cart-grand-total", `₹${grandTotal}`);

  // Auto populate Address preset
  const adInput = document.getElementById("delivery-address-input");
  if (adInput && !adInput.value) {
    adInput.value = userProfile.address;
  }
}

function calculateDiscount(subtotal) {
  if (!appliedPromoCode || !activePromoCodes[appliedPromoCode]) return 0;
  const promo = activePromoCodes[appliedPromoCode];
  if (promo.type === 'percent') {
    return Math.round(subtotal * (promo.value / 100));
  } else {
    return promo.value;
  }
}

function setValue(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// --- CHECKOUT & ORDER ACTION ---
function placeOrder() {
  if (cart.length === 0) {
    showToast("Cart Empty", "Please add items to your cart first.", "fa-basket-shopping");
    return;
  }

  const address = document.getElementById("delivery-address-input").value.trim();
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

  if (!address) {
    showToast("Address Required", "Please provide a valid delivery address.", "fa-location-dot");
    return;
  }

  // Calculate pricing values
  const subtotal = cart.reduce((tot, item) => tot + (item.price * item.qty), 0);
  const discountAmount = calculateDiscount(subtotal);
  const gst = Math.round((subtotal - discountAmount) * 0.18);
  const deliveryCharge = 40;
  const grandTotal = subtotal - discountAmount + gst + deliveryCharge;

  // Generate Receipt structure
  activeOrder = {
    id: `KFD-${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
    customer: userProfile.name,
    phone: userProfile.phone,
    address: address,
    items: [...cart],
    subtotal: subtotal,
    discount: discountAmount,
    gst: gst,
    delivery: deliveryCharge,
    total: grandTotal,
    status: "Pending",
    payment: paymentMethod,
    date: new Date().toISOString().replace('T', ' ').slice(0, 16)
  };

  // Push to admin state
  mockOrders.unshift(activeOrder);

  // Award user loyalty points
  userProfile.loyaltyPoints += Math.round(grandTotal * 0.05);
  localStorage.setItem('keerthu_profile', JSON.stringify(userProfile));

  // Reset local cart
  cart = [];
  appliedPromoCode = "";
  saveCart();

  showToast("Order Confirmed", "Your order has been recorded!", "fa-circle-check");
  renderInvoice(activeOrder);
  renderAdminDashboard();
  renderOrderHistory();

  // Jump to order tracking view
  navigateTo("#tracking");
  startLiveTrackingSimulation();
}

// --- BILLING / INVOICE GENERATOR ---
function renderInvoice(order) {
  const invoiceArea = document.getElementById("invoice-bill-container");
  if (!invoiceArea) return;

  let itemsHtml = "";
  order.items.forEach(it => {
    itemsHtml += `
      <tr>
        <td>${it.name} ${it.customization ? `<br><small class="text-muted">${it.customization}</small>` : ''}</td>
        <td class="text-center">${it.qty}</td>
        <td class="text-end">₹${it.price}</td>
        <td class="text-end">₹${it.price * it.qty}</td>
      </tr>
    `;
  });

  // Dynamic dynamic barcode/QR code mapping (UPI payments qr or confirmation receipt verifier)
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=KeerthuFoodInvoice-${order.id}-Total-${order.total}`;

  invoiceArea.innerHTML = `
    <div class="card border-0 p-4 bg-white text-dark shadow-sm">
      <div class="d-flex justify-content-between align-items-start border-bottom pb-3 mb-3">
        <div>
          <h3 class="fw-bold font-premium text-primary m-0">Keerthu</h3>
          <p class="small text-muted mb-0">Premium Online Food Delivery</p>
          <p class="small text-muted mb-0">Chennai, Tamil Nadu, India</p>
        </div>
        <div class="text-end">
          <h5 class="fw-bold text-secondary m-0">TAX INVOICE</h5>
          <span class="badge bg-success mt-1">PAID via ${order.payment}</span>
        </div>
      </div>

      <div class="row mb-3">
        <div class="col-6">
          <p class="small text-muted mb-1">Billed To:</p>
          <strong class="small d-block">${order.customer}</strong>
          <span class="small d-block text-secondary">${order.phone}</span>
          <span class="small d-block text-secondary text-truncate" style="max-width: 200px;">${order.address}</span>
        </div>
        <div class="col-6 text-end">
          <p class="small text-muted mb-1">Invoice Details:</p>
          <span class="small d-block"><strong>Invoice No:</strong> ${order.id}</span>
          <span class="small d-block"><strong>Date:</strong> ${order.date}</span>
        </div>
      </div>

      <div class="table-responsive">
        <table class="table table-bordered table-sm small">
          <thead class="table-light">
            <tr>
              <th>Food Item</th>
              <th class="text-center">Qty</th>
              <th class="text-end">Price</th>
              <th class="text-end">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
      </div>

      <div class="row justify-content-end mb-3">
        <div class="col-md-7 col-6 d-flex align-items-center">
          <img src="${qrUrl}" alt="QR code" style="width: 80px; height: 80px;">
          <p class="small text-muted ms-2 mb-0" style="font-size: 0.65rem;">Scan QR to verify delivery status and invoice records securely.</p>
        </div>
        <div class="col-md-5 col-6 text-end">
          <table class="table table-borderless table-sm small mb-0">
            <tr>
              <td class="text-secondary pb-0">Subtotal:</td>
              <td class="fw-bold pb-0">₹${order.subtotal}</td>
            </tr>
            <tr>
              <td class="text-secondary pb-0">Discount:</td>
              <td class="text-success pb-0">-₹${order.discount}</td>
            </tr>
            <tr>
              <td class="text-secondary pb-0">GST (18%):</td>
              <td class="pb-0">₹${order.gst}</td>
            </tr>
            <tr>
              <td class="text-secondary pb-0">Delivery Charge:</td>
              <td class="pb-0">₹${order.delivery}</td>
            </tr>
            <tr class="border-top">
              <td class="fw-bold">Grand Total:</td>
              <td class="fw-bold text-primary">₹${order.total}</td>
            </tr>
          </table>
        </div>
      </div>
      <div class="text-center pt-3 border-top no-print">
        <button class="btn btn-outline-secondary btn-sm me-2" onclick="printReceipt()"><i class="fa-solid fa-print"></i> Print Invoice</button>
        <button class="btn btn-outline-primary btn-sm" onclick="downloadPDF()"><i class="fa-solid fa-file-pdf"></i> Download PDF</button>
      </div>
    </div>
  `;
}

function printReceipt() {
  const printArea = document.getElementById("billing-print-area");
  const billContent = document.getElementById("invoice-bill-container");
  if (printArea && billContent) {
    printArea.innerHTML = billContent.innerHTML;
  }
  window.print();
}

function downloadPDF() {
  showToast("Downloading", "Generating PDF Invoice download stream...", "fa-file-pdf");
  const printArea = document.getElementById("billing-print-area");
  const billContent = document.getElementById("invoice-bill-container");
  if (printArea && billContent) {
    printArea.innerHTML = billContent.innerHTML;
  }
  setTimeout(() => {
    window.print();
  }, 1000);
}

// --- ORDER LIVE TRACKING SIMULATION ---
function startLiveTrackingSimulation() {
  if (!activeOrder) {
    // Pick first pending if none active
    activeOrder = mockOrders[0];
  }

  if (trackingTimerInterval) {
    clearInterval(trackingTimerInterval);
  }

  const steps = document.querySelectorAll(".tracker-step");
  const progressLine = document.querySelector(".tracker-progress-line");
  const rider = document.getElementById("live-scooter-rider");
  const trackIdEl = document.getElementById("tracking-order-id");
  const trackTimeEl = document.getElementById("tracking-est-time");

  if (trackIdEl) trackIdEl.textContent = activeOrder.id;

  let currentStep = 0;
  activeOrder.status = "Preparing";
  updateTrackerUI(currentStep, steps, progressLine, rider, trackTimeEl);

  trackingTimerInterval = setInterval(() => {
    currentStep++;
    if (currentStep === 1) {
      activeOrder.status = "Cooking";
      showToast("Kitchen Preparing", "Chef Keerthana is preparing your hot meals!", "fa-fire-burner");
      updateTrackerUI(currentStep, steps, progressLine, rider, trackTimeEl);
    } else if (currentStep === 2) {
      activeOrder.status = "Out for Delivery";
      showToast("Out for Delivery", "Rider Selvam has picked up your food package!", "fa-motorcycle");
      updateTrackerUI(currentStep, steps, progressLine, rider, trackTimeEl);
    } else if (currentStep === 3) {
      activeOrder.status = "Delivered";
      showToast("Delivered Successfully", "Enjoy your hot delicious food! Thank you for ordering.", "fa-circle-check");
      updateTrackerUI(currentStep, steps, progressLine, rider, trackTimeEl);
      clearInterval(trackingTimerInterval);
    }
    renderAdminDashboard(); // Sync status to admin
  }, 15000); // Transitions status every 15 seconds
}

function updateTrackerUI(step, steps, progressLine, rider, timeEl) {
  steps.forEach((s, idx) => {
    s.classList.remove("active", "completed");
    if (idx < step) {
      s.classList.add("completed");
    } else if (idx === step) {
      s.classList.add("active");
    }
  });

  // Handle CSS variable widths based on horizontal or vertical alignment
  const percent = step * 33.3;
  if (window.innerWidth <= 768) {
    if (progressLine) progressLine.style.height = `${percent}%`;
  } else {
    if (progressLine) progressLine.style.width = `${percent}%`;
  }

  if (rider) {
    rider.style.left = `${percent}%`;
  }

  if (timeEl) {
    if (step === 0) timeEl.textContent = "35 Mins";
    else if (step === 1) timeEl.textContent = "25 Mins";
    else if (step === 2) timeEl.textContent = "12 Mins";
    else timeEl.textContent = "Delivered";
  }

  // Update tracking details in profile history list
  renderOrderHistory();
}

function cancelOrder() {
  if (activeOrder && activeOrder.status !== "Delivered") {
    clearInterval(trackingTimerInterval);
    activeOrder.status = "Cancelled";
    showToast("Order Cancelled", "Your order has been cancelled successfully.", "fa-circle-xmark");
    
    // Update tracking UI text to reflect cancellation
    const timeEl = document.getElementById("tracking-est-time");
    if (timeEl) timeEl.textContent = "Cancelled";

    // Set tracker steps back
    const steps = document.querySelectorAll(".tracker-step");
    steps.forEach(s => s.classList.remove("active", "completed"));

    renderAdminDashboard();
    renderOrderHistory();
  } else {
    showToast("Error", "Delivered orders cannot be cancelled.", "fa-triangle-exclamation");
  }
}

// --- OFFERS PAGE SCRATCH CARD GAME ---
let scratchCardCanvasInitialized = false;
function initScratchCard() {
  if (scratchCardCanvasInitialized) return;

  const canvas = document.getElementById("scratch-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  canvas.width = 260;
  canvas.height = 260;

  // Fill canvas with premium silver color coating
  ctx.fillStyle = "#a1a1a1";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Add text
  ctx.fillStyle = "#fff";
  ctx.font = "bold 16px Outfit";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Scratch Here to Reveal Offer", canvas.width / 2, canvas.height / 2);

  // Mouse/Touch draw event handlers
  let isScratching = false;

  const getCoordinates = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const scratch = (e) => {
    if (!isScratching) return;
    e.preventDefault();
    const { x, y } = getCoordinates(e);

    // Erase silver layer
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.fill();

    checkScratchPercentage();
  };

  canvas.addEventListener("mousedown", (e) => { isScratching = true; scratch(e); });
  canvas.addEventListener("mousemove", scratch);
  canvas.addEventListener("mouseup", () => { isScratching = false; });
  canvas.addEventListener("mouseleave", () => { isScratching = false; });

  canvas.addEventListener("touchstart", (e) => { isScratching = true; scratch(e); });
  canvas.addEventListener("touchmove", scratch);
  canvas.addEventListener("touchend", () => { isScratching = false; });

  function checkScratchPercentage() {
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentPixels = 0;
    for (let i = 3; i < imgData.data.length; i += 4) {
      if (imgData.data[i] === 0) {
        transparentPixels++;
      }
    }
    const percent = (transparentPixels / (canvas.width * canvas.height)) * 100;
    if (percent > 45) {
      // Clear completely
      canvas.style.opacity = "0";
      setTimeout(() => {
        canvas.remove();
        showToast("Offer Unlocked", "You won a special scratch coupon code: FESTIVAL20", "fa-gift");
      }, 500);
    }
  }

  scratchCardCanvasInitialized = true;
}

// --- PROFILE PAGE MODULE ---
function renderOrderHistory() {
  const container = document.getElementById("profile-history-list");
  if (!container) return;

  container.innerHTML = "";

  mockOrders.forEach(o => {
    let itemsLabel = o.items.map(i => `${i.name} (${i.qty})`).join(", ");
    let badgeColor = "bg-warning";
    if (o.status === "Delivered") badgeColor = "bg-success";
    if (o.status === "Cancelled") badgeColor = "bg-danger";

    container.innerHTML += `
      <div class="border rounded p-3 mb-3 bg-white text-dark shadow-sm">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <span class="fw-bold small text-primary">${o.id}</span>
          <span class="badge ${badgeColor} text-white small">${o.status}</span>
        </div>
        <p class="small text-secondary mb-1"><strong>Items:</strong> ${itemsLabel}</p>
        <p class="small text-secondary mb-1"><strong>Date:</strong> ${o.date}</p>
        <div class="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
          <strong class="text-primary">Total: ₹${o.total}</strong>
          <button class="btn btn-sm btn-outline-premium py-1 px-3" onclick="reorder('${o.id}')">
            <i class="fa-solid fa-rotate-right" style="font-size:0.75rem;"></i> Reorder
          </button>
        </div>
      </div>
    `;
  });
}

function reorder(orderId) {
  const prev = mockOrders.find(o => o.id === orderId);
  if (!prev) return;

  prev.items.forEach(it => {
    cart.push({
      id: it.id,
      name: it.name,
      tamilName: it.tamilName,
      price: it.price,
      image: it.image,
      qty: it.qty,
      customization: it.customization || ""
    });
  });

  saveCart();
  showToast("Items Restored", "Previous items added back to your cart.", "fa-rotate-right");
  navigateTo("#cart");
}

function saveProfile() {
  const name = document.getElementById("profile-name-input").value.trim();
  const email = document.getElementById("profile-email-input").value.trim();
  const phone = document.getElementById("profile-phone-input").value.trim();
  const address = document.getElementById("profile-address-input").value.trim();

  if (!name || !email || !phone || !address) {
    showToast("Error", "Please fill out all user profile details.", "fa-triangle-exclamation");
    return;
  }

  userProfile.name = name;
  userProfile.email = email;
  userProfile.phone = phone;
  userProfile.address = address;

  localStorage.setItem('keerthu_profile', JSON.stringify(userProfile));

  // Sync displayed names on Profile Page
  const profileCardName = document.getElementById("profile-card-name");
  const profileCardEmail = document.getElementById("profile-card-email");
  const profileCardPoints = document.getElementById("profile-card-points");

  if (profileCardName) profileCardName.textContent = name;
  if (profileCardEmail) profileCardEmail.textContent = email;
  if (profileCardPoints) profileCardPoints.textContent = userProfile.loyaltyPoints;

  showToast("Profile Updated", "Profile updates synced successfully.", "fa-user-check");
}

// --- ADMIN DASHBOARD MODULE ---
function renderAdminDashboard() {
  const totalRevEl = document.getElementById("admin-total-revenue");
  const activeOrdEl = document.getElementById("admin-active-orders");
  const orderListContainer = document.getElementById("admin-orders-list");

  if (!totalRevEl || !activeOrdEl || !orderListContainer) return;

  // Compute metrics
  const totalRevenue = mockOrders.filter(o => o.status !== "Cancelled").reduce((acc, o) => acc + o.total, 0);
  const activeOrdersCount = mockOrders.filter(o => o.status !== "Delivered" && o.status !== "Cancelled").length;

  totalRevEl.textContent = `₹${totalRevenue}`;
  activeOrdEl.textContent = activeOrdersCount;

  // Render Orders Table
  orderListContainer.innerHTML = "";
  mockOrders.forEach(o => {
    let itemsLabel = o.items.map(i => `${i.name} (x${i.qty})`).join(", ");
    
    let statusClass = "text-warning";
    if (o.status === "Delivered") statusClass = "text-success fw-bold";
    if (o.status === "Cancelled") statusClass = "text-danger";

    const tr = document.createElement("tr");
    tr.className = "small";
    tr.innerHTML = `
      <td><strong>${o.id}</strong></td>
      <td>${o.customer}</td>
      <td class="text-truncate" style="max-width: 150px;">${itemsLabel}</td>
      <td>₹${o.total}</td>
      <td class="${statusClass}">${o.status}</td>
      <td>
        <select class="form-select form-select-sm" onchange="updateOrderStatus('${o.id}', this.value)">
          <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
          <option value="Preparing" ${o.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
          <option value="Cooking" ${o.status === 'Cooking' ? 'selected' : ''}>Cooking</option>
          <option value="Out for Delivery" ${o.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
          <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
          <option value="Cancelled" ${o.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
        </select>
      </td>
    `;
    orderListContainer.appendChild(tr);
  });

  // Redraw SVG Chart
  drawRevenueChart();
}

function updateOrderStatus(orderId, newStatus) {
  const o = mockOrders.find(order => order.id === orderId);
  if (!o) return;

  o.status = newStatus;
  showToast("Order Status Update", `Order ${orderId} updated to: ${newStatus}`, "fa-truck-ramp-box");

  // Sync if it is the current tracking order
  if (activeOrder && activeOrder.id === orderId) {
    activeOrder.status = newStatus;
    const steps = document.querySelectorAll(".tracker-step");
    const progressLine = document.querySelector(".tracker-progress-line");
    const rider = document.getElementById("live-scooter-rider");
    const trackTimeEl = document.getElementById("tracking-est-time");

    let stepIndex = 0;
    if (newStatus === "Pending" || newStatus === "Preparing") stepIndex = 0;
    else if (newStatus === "Cooking") stepIndex = 1;
    else if (newStatus === "Out for Delivery") stepIndex = 2;
    else if (newStatus === "Delivered") stepIndex = 3;

    updateTrackerUI(stepIndex, steps, progressLine, rider, trackTimeEl);
  }

  renderAdminDashboard();
  renderOrderHistory();
}

function drawRevenueChart() {
  const container = document.getElementById("admin-chart-svg");
  if (!container) return;

  // Dynamic SVG Chart plotting based on mockOrders
  const width = container.clientWidth || 300;
  const height = 180;

  // Take last 5 orders totals as values
  const dataset = mockOrders.slice(0, 5).reverse().map(o => o.total);
  if (dataset.length === 0) return;

  const padding = 30;
  const maxVal = Math.max(...dataset, 500);

  let points = "";
  let grids = "";
  dataset.forEach((val, index) => {
    const x = padding + (index * (width - 2 * padding) / (dataset.length - 1 || 1));
    const y = height - padding - (val * (height - 2 * padding) / maxVal);
    points += `${x},${y} `;

    grids += `
      <circle cx="${x}" cy="${y}" r="5" fill="#ff4e50" stroke="#fff" stroke-width="2"></circle>
      <text x="${x}" y="${y - 10}" font-size="10" fill="var(--text-color)" text-anchor="middle">₹${val}</text>
      <text x="${x}" y="${height - 10}" font-size="9" fill="var(--text-secondary)" text-anchor="middle">Ord ${5-index}</text>
    `;
  });

  container.innerHTML = `
    <svg width="100%" height="100%" viewBox="0 0 ${width} ${height}">
      <!-- Grid Border Lines -->
      <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="var(--border-color)" stroke-width="1"></line>
      <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="var(--border-color)" stroke-width="1"></line>
      
      <!-- Chart Line -->
      <polyline fill="none" stroke="url(#chartGrad)" stroke-width="3" points="${points}"></polyline>
      
      <!-- Gradients -->
      <defs>
        <linearGradient id="chartGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ff4e50" />
          <stop offset="100%" stop-color="#ffb800" />
        </linearGradient>
      </defs>

      ${grids}
    </svg>
  `;
}

function addNewFoodItem() {
  const name = document.getElementById("add-food-name").value.trim();
  const price = parseInt(document.getElementById("add-food-price").value);
  const offerPrice = parseInt(document.getElementById("add-food-offer-price").value) || price;
  const category = document.getElementById("add-food-category").value;
  const isVeg = document.getElementById("add-food-veg").value === "true";
  const image = document.getElementById("add-food-image").value.trim() || "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80";
  const desc = document.getElementById("add-food-desc").value.trim() || "Premium cooked tasty dish.";

  if (!name || !price) {
    showToast("Error", "Name and Base Price are required.", "fa-triangle-exclamation");
    return;
  }

  const newItem = {
    id: `new-${Date.now()}`,
    name: name,
    category: category,
    isVeg: isVeg,
    price: price,
    offerPrice: offerPrice,
    rating: 5.0,
    description: desc,
    image: image,
    reviews: []
  };

  foodItems.unshift(newItem);
  showToast("Food Item Added", `${name} added to the menu!`, "fa-circle-check");

  // Reset Form
  document.getElementById("admin-add-food-form").reset();

  // Refresh Views
  renderFeaturedSpecials();
  renderMenu();
}
