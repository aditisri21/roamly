// Mock data for Roamly

export const destinations = [
  {
    id: "paris",
    title: "Paris",
    country: "France",
    rating: 4.8,
    reviewCount: 1240,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    description: "The City of Light is a global center for art, fashion, gastronomy, and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine.",
    packageCount: 12,
    bestTime: "April to October",
    attractions: ["Eiffel Tower", "Louvre Museum", "Notre-Dame Cathedral", "Arc de Triomphe", "Champs-Élysées"],
    activities: ["Seine River Cruises", "Wine Tasting in Montmartre", "Café Hopping in Saint-Germain", "Art Gallery Walks"],
    tips: ["Buy museum passes in advance to skip lines.", "Learn basic French phrases like 'Bonjour' and 'Merci'.", "Use the Paris Métro - it is fast, efficient, and cheap."],
    stays: [
      { name: "Hotel Regina Louvre", price: 320, rating: 4.7, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
      { name: "Le Bristol Paris", price: 850, rating: 4.9, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80" },
      { name: "Hôtel Plaza Athénée", price: 920, rating: 4.9, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" }
    ],
    experiences: [
      { name: "Seine River Dinner Cruise", price: 140, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80" },
      { name: "Macaron Baking Class", price: 75, image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=400&q=80" }
    ],
    faqs: [
      { q: "What is the best way to get around Paris?", a: "The Paris Métro is the easiest and most affordable way to travel. Walking is also highly recommended as Paris is very pedestrian-friendly." },
      { q: "Is Paris safe for solo travelers?", a: "Yes, Paris is generally very safe, but travelers should keep an eye on belongings in crowded tourist spots due to pickpocketing." }
    ]
  },
  {
    id: "bali",
    title: "Bali",
    country: "Indonesia",
    rating: 4.9,
    reviewCount: 2310,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    description: "Known as the Island of the Gods, Bali offers forested volcanic mountains, iconic rice paddies, beaches, and coral reefs, combined with warm hospitality and unique culture.",
    packageCount: 15,
    bestTime: "April to October",
    attractions: ["Ubud Sacred Monkey Forest", "Uluwatu Temple", "Mount Batur", "Tegallalang Rice Terraces", "Seminyak Beach"],
    activities: ["Scuba Diving in Nusa Penida", "Yoga Retreats in Ubud", "Surfing in Canggu", "Sunrise Volcano Trekking"],
    tips: ["Drink bottled water only (avoid 'Bali Belly').", "Dress respectfully when entering temples (cover shoulders and knees).", "Rent a scooter if you are an experienced rider; otherwise use Grab/Gojek."],
    stays: [
      { name: "Ubud Hanging Gardens", price: 380, rating: 4.9, image: "https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?auto=format&fit=crop&w=600&q=80" },
      { name: "The Seminyak Beach Resort", price: 210, rating: 4.8, image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80" },
      { name: "Alila Villas Uluwatu", price: 740, rating: 4.9, image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=600&q=80" }
    ],
    experiences: [
      { name: "Traditional Balinese Cooking School", price: 45, image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=400&q=80" },
      { name: "Ayung River White Water Rafting", price: 60, image: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=400&q=80" }
    ],
    faqs: [
      { q: "Do I need a visa for Bali?", a: "Many nationalities are eligible for a Visa on Arrival (VoA) which is valid for 30 days and can be extended once." },
      { q: "What is the local currency?", a: "The local currency is the Indonesian Rupiah (IDR). Credit cards are accepted in hotels/restaurants, but cash is king for local markets." }
    ]
  },
  {
    id: "dubai",
    title: "Dubai",
    country: "United Arab Emirates",
    rating: 4.7,
    reviewCount: 980,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    description: "Dubai is a city and emirate in the UAE known for luxury shopping, ultramodern architecture, and a lively nightlife scene. Burj Khalifa dominates the skyscraper-filled skyline.",
    packageCount: 9,
    bestTime: "November to March",
    attractions: ["Burj Khalifa", "The Dubai Mall", "Palm Jumeirah", "Dubai Miracle Garden", "Al Fahidi Historical District"],
    activities: ["Desert Safari with Dune Bashing", "Skydive over Palm Jumeirah", "Luxury Yacht Charter", "Dhow Dinner Cruise"],
    tips: ["Dress modestly in public places like malls.", "Avoid visiting during the summer (June to August) as temperatures regularly exceed 40°C.", "Taxis are safe and relatively inexpensive."],
    stays: [
      { name: "Burj Al Arab Jumeirah", price: 1400, rating: 5.0, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80" },
      { name: "Atlantis The Palm", price: 420, rating: 4.8, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=600&q=80" }
    ],
    experiences: [
      { name: "Premium Red Dunes Desert Safari", price: 95, image: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=400&q=80" },
      { name: "Helicopter Ride over Dubai Skyline", price: 180, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80" }
    ],
    faqs: [
      { q: "Is alcohol allowed in Dubai?", a: "Yes, alcohol is served in licensed venues such as hotel bars, lounges, and clubs. Drinking in public streets is strictly prohibited." }
    ]
  },
  {
    id: "switzerland",
    title: "Switzerland",
    country: "Europe",
    rating: 4.9,
    reviewCount: 1540,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
    description: "Switzerland is a mountainous Central European country, home to numerous lakes, villages, and the high peaks of the Alps. Its cities contain medieval quarters and famous landmarks.",
    packageCount: 11,
    bestTime: "June to September (Hiking) / December to March (Skiing)",
    attractions: ["The Matterhorn", "Interlaken", "Lake Geneva", "Jungfraujoch", "Lucerne Old Town"],
    activities: ["Skiing and Snowboarding", "Alpine Hiking Trails", "Scenic Train Journeys (Glacier Express)", "Chocolate Tasting Tours"],
    tips: ["Buy a Swiss Travel Pass for unlimited train, bus, and boat rides.", "Tap water is drinkable and tastes fresh everywhere.", "Switzerland is expensive; buy groceries at Migros or Coop to save on dining."],
    stays: [
      { name: "The Chedi Andermatt", price: 650, rating: 4.9, image: "https://images.unsplash.com/photo-1518733057094-95b53143d2a7?auto=format&fit=crop&w=600&q=80" },
      { name: "Hotel Schweizerhof Luzern", price: 290, rating: 4.7, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80" }
    ],
    experiences: [
      { name: "Mount Titlis Cable Car Ticket", price: 110, image: "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=400&q=80" },
      { name: "Geneva Swiss Chocolate Workshop", price: 80, image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=400&q=80" }
    ],
    faqs: [
      { q: "What languages are spoken in Switzerland?", a: "Switzerland has four official languages: German, French, Italian, and Romansh. English is widely spoken in tourist destinations." }
    ]
  },
  {
    id: "maldives",
    title: "Maldives",
    country: "South Asia",
    rating: 4.9,
    reviewCount: 1890,
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    description: "The Maldives is a nation of islands in the Indian Ocean, known for its beaches, blue lagoons, and extensive reefs. It offers ultimate luxury overwater villas and pristine seclusion.",
    packageCount: 8,
    bestTime: "November to April",
    attractions: ["Male City", "Maafushi Island", "Banana Reef", "Ari Atoll", "Vaadhoo Island (Glowing Beach)"],
    activities: ["Scuba Diving & Snorkeling", "Sunset Dolphin Cruises", "Overwater Spa Treatments", "Private Sandbank Dinners"],
    tips: ["Resort islands allow alcohol and bikinis, but local inhabited islands have strict Islamic laws.", "Pack light summer wear and lots of sunscreen.", "Transfer to resorts is via speedboat or seaplane. Double-check schedules."],
    stays: [
      { name: "Soneva Jani", price: 1800, rating: 5.0, image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=600&q=80" },
      { name: "Conrad Maldives Rangali Island", price: 950, rating: 4.9, image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80" }
    ],
    experiences: [
      { name: "Coral Reef Snorkeling Cruise", price: 85, image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=400&q=80" },
      { name: "Undersea Fine Dining Experience", price: 250, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80" }
    ],
    faqs: [
      { q: "Do I need to carry cash to resorts?", a: "Generally no. Resorts bill all expenses to your room, which you pay at checkout using a credit card. Small cash (USD) is useful for tips." }
    ]
  },
  {
    id: "tokyo",
    title: "Tokyo",
    country: "Japan",
    rating: 4.9,
    reviewCount: 2150,
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
    description: "Tokyo, Japan’s bustling capital, mixes ultra-modern skyscrapers with historic temples. The city is renowned for its food, efficiency, pop culture, and shopping districts.",
    packageCount: 14,
    bestTime: "March to May (Cherry Blossoms) / September to November (Autumn Leaves)",
    attractions: ["Shibuya Crossing", "Senso-ji Temple", "Tokyo Skytree", "Meiji Jingu Shrine", "Akihabara"],
    activities: ["Sushi Making Workshop", "Ghibli Museum Visit", "Robot Restaurant Show", "Real-Life Street Go-Karting"],
    tips: ["Buy a Pasmo or Suica IC card for easy train transfers.", "Tipping is not customary in Japan and can be seen as impolite.", "Carry a small bag for trash, as public bins are extremely rare."],
    stays: [
      { name: "Aman Tokyo", price: 890, rating: 4.9, image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=600&q=80" },
      { name: "Park Hyatt Tokyo", price: 580, rating: 4.8, image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80" }
    ],
    experiences: [
      { name: "Toyosu Market Tuna Auction & Sushi Breakfast", price: 110, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80" },
      { name: "Traditional Tea Ceremony in Kimono", price: 65, image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80" }
    ],
    faqs: [
      { q: "Is English widely spoken in Tokyo?", a: "Signs are in both Japanese and English. While many Japanese speak basic English, using translation apps like Google Translate is very helpful." }
    ]
  },
  {
    id: "london",
    title: "London",
    country: "United Kingdom",
    rating: 4.8,
    reviewCount: 1100,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?auto=format&fit=crop&w=1200&q=80",
    description: "London, the capital of England and the United Kingdom, is a 21st-century city with history stretching back to Roman times. At its center stand the imposing Houses of Parliament.",
    packageCount: 10,
    bestTime: "May to September",
    attractions: ["Big Ben & Parliament", "London Eye", "Tower of London", "British Museum", "Buckingham Palace"],
    activities: ["West End Theatre Show", "Afternoon Tea at The Ritz", "Vintage Market Shopping in Portobello", "Double Decker Bus Tour"],
    tips: ["Use contactless credit cards or Apple/Google Pay for public transport.", "Stand on the right side of escalators on the Tube.", "Most major museums (British Museum, Tate Modern) are completely free."],
    stays: [
      { name: "The Savoy", price: 520, rating: 4.8, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80" },
      { name: "Rosewood London", price: 460, rating: 4.7, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" }
    ],
    experiences: [
      { name: "Tower of London VIP Beefeater Tour", price: 55, image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=400&q=80" },
      { name: "Classic Afternoon Tea in Mayfair", price: 80, image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80" }
    ],
    faqs: [
      { q: "How is the weather in London?", a: "London has a reputation for rain, but it is often light showers. Carry a compact umbrella or rain jacket regardless of the season." }
    ]
  },
  {
    id: "santorini",
    title: "Santorini",
    country: "Greece",
    rating: 4.8,
    reviewCount: 1420,
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    description: "Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged landscape.",
    packageCount: 7,
    bestTime: "May to October",
    attractions: ["Oia Caldera Viewpoint", "Red Beach", "Akrotiri Archaeological Site", "Fira Old Port", "Amoudi Bay"],
    activities: ["Wine Tasting of Assyrtiko", "Caldera Catamaran Cruise", "Hiking from Fira to Oia", "Watching sunsets in Oia"],
    tips: ["Book accommodation in Oia or Fira months in advance.", "Wear comfortable sneakers as the paths are steep and cobblestoned.", "Use the local KTEL bus system to get around easily."],
    stays: [
      { name: "Grace Hotel Auberge Resorts", price: 790, rating: 4.9, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80" },
      { name: "Katikies Santorini", price: 680, rating: 4.8, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" }
    ],
    experiences: [
      { name: "Luxury Sunset Catamaran Cruise with Dinner", price: 150, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80" },
      { name: "Boutique Winery Tour & Tastings", price: 90, image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=400&q=80" }
    ],
    faqs: [
      { q: "Is Santorini suitable for family trips?", a: "Yes, but due to steep stairs and cliffside paths, it is more popular with couples and families with older children." }
    ]
  }
];

export const trips = [
  {
    id: 1,
    title: "Romantic Seine & Paris Highlights",
    destination: "Paris",
    destinationId: "paris",
    duration: "5 Days",
    rating: 4.8,
    reviewCount: 42,
    price: 1200,
    tags: ["Romantic", "Culture", "City Break"],
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1499856138863-71a179ee7d86?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509067186674-91f5397e684a?auto=format&fit=crop&w=800&q=80"
    ],
    inclusions: [
      "4 Nights accommodation in 4-star boutique hotel",
      "Daily breakfast buffet",
      "Airport transfers (CDG Airport)",
      "Priority Skip-the-Line Louvre Museum tickets",
      "Evening Seine Dinner Cruise"
    ],
    exclusions: [
      "International flight tickets",
      "Lunch and non-cruise dinners",
      "Personal travel insurance",
      "Public transport metro passes"
    ],
    highlights: [
      "Enjoy premium skip-the-line access to the Louvre's masterpiece collections.",
      "Sip French champagne while cruising past illuminated monuments on the Seine.",
      "Take a guided pastry walking tour around the artistic Montmartre neighborhood."
    ],
    meetingPoint: "Charles de Gaulle Airport (Terminal 2E arrivals hall near Starbucks)",
    cancellationPolicy: "Free cancellation up to 7 days before departure. 50% refund between 7 days and 48 hours.",
    dates: ["2026-09-12", "2026-09-26", "2026-10-10", "2026-10-24"],
    itinerary: [
      { day: 1, title: "Welcome to Paris & Afternoon at Leisure", desc: "Arrive in Paris CDG and take a private transfer to your hotel. Spend the afternoon exploring the neighborhood cafes at your own pace." },
      { day: 2, title: "Skip-the-Line Louvre Tour & Montmartre Walk", desc: "Start the day with a small-group guided tour of the Louvre. In the afternoon, climb the steps of Sacré-Cœur for breathtaking views of Paris." },
      { day: 3, title: "Day Trip to Palace of Versailles", desc: "Take a short train ride to Versailles. Tour the magnificent Hall of Mirrors and wander through the grand royal gardens." },
      { day: 4, title: "Seine River Cruise & Fine Dining", desc: "Free morning for shopping on Champs-Élysées. In the evening, dress up for a luxury 3-course dinner cruise along the Seine." },
      { day: 5, title: "Departure", desc: "Enjoy your final French croissant before your private transfer to the airport for your flight home." }
    ]
  },
  {
    id: 2,
    title: "Bali Adventure: Volcano & Beaches",
    destination: "Bali",
    destinationId: "bali",
    duration: "8 Days",
    rating: 4.9,
    reviewCount: 88,
    price: 850,
    tags: ["Adventure", "Beach", "Nature"],
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80"
    ],
    inclusions: [
      "7 Nights accommodation in luxury villas (Ubud & Seminyak)",
      "Daily breakfast, 3 lunches, 2 dinners",
      "Private air-conditioned transport",
      "English speaking Balinese local guide",
      "All temple and volcano entry fees"
    ],
    exclusions: [
      "Flights to Denpasar (DPS)",
      "Optional spa sessions",
      "Gratuities for guides and drivers",
      "Personal items"
    ],
    highlights: [
      "Trek to the summit of active volcano Mount Batur at sunrise.",
      "Swing over beautiful rice terraces and explore mystical waterfall canyons.",
      "Swim with majestic manta rays off the coast of Nusa Penida island."
    ],
    meetingPoint: "Ngurah Rai International Airport (DPS arrivals desk)",
    cancellationPolicy: "Free cancellation up to 14 days before departure.",
    dates: ["2026-09-05", "2026-09-19", "2026-10-03", "2026-10-17"],
    itinerary: [
      { day: 1, title: "Arrival & Transfer to Ubud", desc: "Welcome to Bali! Transfer to your resort in Ubud. Attend a traditional welcome dinner in the evening." },
      { day: 2, title: "Ubud Culture & Rice Terraces", desc: "Visit the Sacred Monkey Forest, Tegallalang Rice Terraces, and participate in a cleansing ritual at Tirta Empul temple." },
      { day: 3, title: "Mount Batur Sunrise Trekking", desc: "Wake up at 2 AM for an exciting trek up Mount Batur. Watch a glorious sunrise from the peak while eating volcanic steam-cooked eggs." },
      { day: 4, title: "Tegenungan Waterfall & Organic Cooking", desc: "Visit a hidden forest waterfall and participate in a hands-on farm-to-table Balinese cooking class." },
      { day: 5, title: "Transfer to Seminyak & Surf Lesson", desc: "Travel to coastal Seminyak. Take a private afternoon surf lesson on the soft sands of Kuta beach." },
      { day: 6, title: "Nusa Penida Island Day Tour", desc: "Take a speed boat to Nusa Penida. Visit Kelingking Cliff (T-Rex beach) and snorkel in Crystal Bay." },
      { day: 7, title: "Uluwatu Sunset & Kecak Dance", desc: "Spend the morning shopping. In the afternoon, visit Uluwatu Temple on a cliffside and watch a traditional Kecak fire dance." },
      { day: 8, title: "Departure", desc: "Relax by the pool before checking out and transferring to the airport." }
    ]
  },
  {
    id: 3,
    title: "Dubai Luxury & Desert Safari",
    destination: "Dubai",
    destinationId: "dubai",
    duration: "6 Days",
    rating: 4.7,
    reviewCount: 31,
    price: 1800,
    tags: ["Luxury", "Shopping", "Adventure"],
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=800&q=80"
    ],
    inclusions: [
      "5 Nights in a 5-star hotel near Dubai Marina",
      "Daily breakfast and premium desert safari banquet dinner",
      "Private transfers throughout the tour",
      "Burj Khalifa 124th & 125th floor tickets",
      "Half-day private luxury yacht charter"
    ],
    exclusions: [
      "International flights",
      "Meals not specified in the itinerary",
      "Tourism Dirham fee (paid directly to hotel)",
      "Optional adventure sports (skydiving, flyboarding)"
    ],
    highlights: [
      "Stand on top of the world on the Burj Khalifa observation decks.",
      "Bash giant red sand dunes in a 4x4 Land Cruiser with expert drivers.",
      "Cruise past iconic skyscrapers on a private 44-foot luxury yacht."
    ],
    meetingPoint: "Dubai International Airport (DXB Terminal 3 arrivals lobby)",
    cancellationPolicy: "Cancel up to 10 days in advance for full refund.",
    dates: ["2026-11-05", "2026-11-20", "2026-12-05", "2026-12-20"],
    itinerary: [
      { day: 1, title: "Arrival & Hotel Check-in", desc: "Private driver transfers you from DXB to your luxury hotel. Enjoy a evening walk along Dubai Marina." },
      { day: 2, title: "Modern Dubai & Burj Khalifa", desc: "Explore the Dubai Mall, view the famous fountain show, and ride the high-speed elevators up the Burj Khalifa." },
      { day: 3, title: "Historic Gold Souk & Heritage Tour", desc: "Cross the Dubai Creek in a wooden abra boat. Shop for spices and jewelry in the Gold and Spice Souks." },
      { day: 4, title: "Red Dune Safari & Arabian Night", desc: "Head into the desert for dune bashing, sandboarding, camel rides, and a traditional buffet dinner under the stars." },
      { day: 5, title: "Yacht Cruise & Palm Jumeirah", desc: "Spend the morning on a private luxury yacht. In the afternoon, explore Palm Jumeirah and the Lost Chambers Aquarium." },
      { day: 6, title: "Departure", desc: "Indulge in a final high tea before your private driver takes you to the airport." }
    ]
  },
  {
    id: 4,
    title: "Swiss Alps Scenic Train & Skiing",
    destination: "Switzerland",
    destinationId: "switzerland",
    duration: "7 Days",
    rating: 4.9,
    reviewCount: 65,
    price: 2200,
    tags: ["Nature", "Skiing", "Scenic"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518733057094-95b53143d2a7?auto=format&fit=crop&w=800&q=80"
    ],
    inclusions: [
      "6 Nights accommodation in traditional alpine chalets",
      "1st Class Swiss Travel Pass for all trains",
      "Daily gourmet breakfasts",
      "2-Day lift ticket in Zermatt or Jungfrau",
      "Guided Swiss fondue culinary experience"
    ],
    exclusions: [
      "Ski gear rental (can be added on request)",
      "Lunch and dinners (except fondue night)",
      "Airport luggage porter services"
    ],
    highlights: [
      "Ride the world-famous Glacier Express across scenic canyons and mountain passes.",
      "Ski or snowboard on pristine slopes with the iconic Matterhorn as your backdrop.",
      "Ride the cable car to Jungfraujoch - the highest railway station in Europe."
    ],
    meetingPoint: "Zurich Airport (ZRH Train Station Travel Center)",
    cancellationPolicy: "Free cancellation up to 30 days before departure.",
    dates: ["2026-12-15", "2027-01-12", "2027-02-09", "2027-03-02"],
    itinerary: [
      { day: 1, title: "Arrival in Zurich & Transfer to Lucerne", desc: "Collect your Swiss Travel Pass and board the scenic train to Lucerne. Walk across the wooden Chapel Bridge." },
      { day: 2, title: "Mount Pilatus Dragon Ride", desc: "Ride the world's steepest cogwheel railway to the summit of Mt. Pilatus. Return by boat across Lake Lucerne." },
      { day: 3, title: "Glacier Express to Zermatt", desc: "Board the panoramic train for a gorgeous journey to the car-free mountain village of Zermatt." },
      { day: 4, title: "Skiing under the Matterhorn", desc: "Enjoy your first day on the slopes. Over 360km of slopes await you. In the evening, eat authentic cheese fondue." },
      { day: 5, title: "Gornergrat Panorama Cogwheel", desc: "Ride the open-air cogwheel train to Gornergrat for unmatched panoramic views of the Swiss Alps glaciers." },
      { day: 6, title: "Transfer to Interlaken", desc: "Travel to Interlaken. Take a leisurely walk around the city or enjoy optional paragliding over the lakes." },
      { day: 7, title: "Departure via Zurich", desc: "Board your return train to Zurich Airport for your departure flight." }
    ]
  },
  {
    id: 5,
    title: "Maldives Overwater Villa Escape",
    destination: "Maldives",
    destinationId: "maldives",
    duration: "6 Days",
    rating: 4.9,
    reviewCount: 92,
    price: 3100,
    tags: ["Luxury", "Beach", "Relaxation"],
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80"
    ],
    inclusions: [
      "5 Nights in a Deluxe Overwater Villa with private pool",
      "Full Board meal plan (Breakfast, Lunch, Dinner, Drinks)",
      "Return seaplane transfers from Male (MLE)",
      "Private butler service",
      "Complimentary non-motorized water sports"
    ],
    exclusions: [
      "International flights to Male",
      "Premium imported alcoholic brands",
      "Motorized water sports (jetski, flyboard)",
      "Spa therapy services"
    ],
    highlights: [
      "Step directly from your private villa deck into crystal-clear turquoise lagoons.",
      "Dine in an award-winning underwater restaurant watching sharks swim by.",
      "Experience a private movie screening on a sandbank under the night sky."
    ],
    meetingPoint: "Velana International Airport (MLE Male - Airport Resort Counter 12)",
    cancellationPolicy: "Non-refundable booking. Date changes allowed up to 30 days prior.",
    dates: ["2026-10-18", "2026-11-15", "2026-12-10", "2027-01-15"],
    itinerary: [
      { day: 1, title: "Seaplane Flight & Resort Arrival", desc: "Board your seaplane to the resort. Check into your overwater villa and meet your personal butler." },
      { day: 2, title: "Snorkeling & Coral Restoration Tour", desc: "Join the resident marine biologist for a tour of the house reef and help plant a new coral segment." },
      { day: 3, title: "Sunset Dolphin Cruise", desc: "Board a traditional Dhoni boat for a cruise. Watch dozens of spinner dolphins jumping in the waves." },
      { day: 4, title: "Private Spa & Sandbank Lunch", desc: "Enjoy a couple's massage at the overwater spa, followed by a picnic lunch on an empty sandbar." },
      { day: 5, title: "Water Sports & Farewell Undersea Dinner", desc: "Kayaking and paddleboarding in the lagoon. Celebrate your last evening at the underwater dining hall." },
      { day: 6, title: "Departure", desc: "Take a final swim before your seaplane transfer back to Male Airport." }
    ]
  },
  {
    id: 6,
    title: "Tokyo Lights & Traditional Kyoto",
    destination: "Tokyo",
    destinationId: "tokyo",
    duration: "9 Days",
    rating: 4.9,
    reviewCount: 112,
    price: 1950,
    tags: ["Culture", "Gourmet", "Historic"],
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"
    ],
    inclusions: [
      "8 Nights in high-end design hotels (Tokyo & Kyoto)",
      "Daily breakfast and 2 Michelin-starred dinners",
      "7-Day Japan Rail Pass (Green Car / First Class)",
      "Private local cultural guides",
      "All entry tickets and tea ceremony experience"
    ],
    exclusions: [
      "Flights to Tokyo (NRT/HND)",
      "Daily lunches and personal snacks",
      "Luggage forwarding service fees"
    ],
    highlights: [
      "Witness Shibuya Crossing and the glowing futuristic skyline of Tokyo.",
      "Walk through thousands of red torii gates at Fushimi Inari Shrine.",
      "Attend an authentic, private tea ceremony hosted by a Kyoto tea master."
    ],
    meetingPoint: "Narita Airport (NRT Terminal 1 Travel Desk) or Haneda Airport (HND)",
    cancellationPolicy: "Free cancellation up to 21 days before departure.",
    dates: ["2026-09-10", "2026-10-08", "2026-11-05", "2026-11-19"],
    itinerary: [
      { day: 1, title: "Arrival & Neon Lights Walk", desc: "Arrive in Tokyo. Check in and head out for a evening neon walking tour in Shinjuku." },
      { day: 2, title: "Senso-ji Temple & Akihabara Geek Culture", desc: "Explore Tokyo's oldest Buddhist temple in Asakusa. Then transition into the high-tech electronics capital, Akihabara." },
      { day: 3, title: "Sushi Class & Meiji Shrine", desc: "Learn the art of sushi rolling from a retired sushi chef. In the afternoon, find peace under the giant trees of Meiji Shrine." },
      { day: 4, title: "Shinkansen Bullet Train to Kyoto", desc: "Board the ultra-fast Shinkansen train. Watch Mt. Fuji zoom by from your first-class Green Car seat." },
      { day: 5, title: "Arashiyama Bamboo Grove & Golden Pavilion", desc: "Walk through towering bamboo forests and visit the stunning gold-leaf-covered Kinkaku-ji temple." },
      { day: 6, title: "Fushimi Inari Torii Gates Trek", desc: "Hike up the mountain paths of Fushimi Inari under thousands of bright orange gates." },
      { day: 7, title: "Kyoto Tea Ceremony & Gion Walk", desc: "Participate in a private tea ceremony. At dusk, take a guided walk in search of Geishas in the historic Gion district." },
      { day: 8, title: "Nara Deer Park Day Trip", desc: "Take a local train to Nara. Feed friendly bowing deer and stand in awe of the giant Great Buddha statue at Todai-ji." },
      { day: 9, title: "Return to Tokyo & Departure", desc: "Return to Tokyo by train and transfer to the airport for your flight home." }
    ]
  },
  {
    id: 7,
    title: "London Historic Explorer",
    destination: "London",
    destinationId: "london",
    duration: "5 Days",
    rating: 4.8,
    reviewCount: 22,
    price: 950,
    tags: ["Historic", "Culture", "Museums"],
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80"
    ],
    inclusions: [
      "4 Nights accommodation in Central London hotel",
      "Daily breakfast and traditional pub lunch",
      "Oyster Travel Card preloaded with £30 credit",
      "Tower of London entrance with Crown Jewels access",
      "Tickets for a West End Musical show"
    ],
    exclusions: [
      "Flights to London Heathrow (LHR) or Gatwick (LGW)",
      "Daily dinner meals",
      "Airport transfers"
    ],
    highlights: [
      "Tour the Tower of London and view the dazzling crown jewels collection.",
      "See a award-winning musical performance live in the iconic West End.",
      "Enjoy traditional afternoon tea inside a high-end Mayfair tea salon."
    ],
    meetingPoint: "St. Pancras International Station (Outside Eurostar Arrival Gates)",
    cancellationPolicy: "Free cancellation up to 7 days before departure.",
    dates: ["2026-09-15", "2026-10-06", "2026-10-27"],
    itinerary: [
      { day: 1, title: "Arrival & London Eye Ride", desc: "Check in to your hotel. Ride the London Eye at sunset for a bird's-eye view of Westminster and Big Ben." },
      { day: 2, title: "Royal London & British Museum", desc: "Watch the Changing of the Guard at Buckingham Palace. In the afternoon, explore antiquity at the British Museum." },
      { day: 3, title: "Tower of London & Borough Food Market", desc: "Learn about royal execution history at the Tower. Afterward, eat lunch at London's oldest gourmet food market." },
      { day: 4, title: "Westminster Abbey & West End Show", desc: "Visit the coronation church of British royalty. In the evening, attend a hit musical show in Piccadilly Circus." },
      { day: 5, title: "Departure", desc: "Enjoy your morning shopping at Harrods and Oxford Street before catching your flight home." }
    ]
  },
  {
    id: 8,
    title: "Santorini Sunset & Wine Tasting",
    destination: "Santorini",
    destinationId: "santorini",
    duration: "4 Days",
    rating: 4.8,
    reviewCount: 54,
    price: 1400,
    tags: ["Romantic", "Gourmet", "Scenic"],
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80"
    ],
    inclusions: [
      "3 Nights in a cave suite with private caldera-view plunge pool",
      "Daily breakfast and multi-course sunset yacht dinner",
      "Private luxury Mercedes van transfers",
      "Sommelier-guided volcanic winery tour",
      "Traditional Greek cooking class"
    ],
    exclusions: [
      "Ferry or flights to Santorini (JTR)",
      "Personal items",
      "Gratuities"
    ],
    highlights: [
      "Sail the Caldera on a luxury catamaran, swimming in hot volcanic springs.",
      "Watch the famous Oia sunset from your private suite balcony or yacht deck.",
      "Sample crisp, volcanic white wines at a cliffside boutique vineyard."
    ],
    meetingPoint: "Santorini Thira Airport (JTR) or Athinios Port arrivals gate",
    cancellationPolicy: "Free cancellation up to 14 days before departure.",
    dates: ["2026-09-08", "2026-09-22", "2026-10-06"],
    itinerary: [
      { day: 1, title: "Arrival & Cave Suite Check-in", desc: "Private transfer to your cliffside suite in Oia. Swim in your private infinity plunge pool looking over the sea." },
      { day: 2, title: "Catamaran Sailing & Volcanic Hot Springs", desc: "Board a luxury catamaran. Snorkel in warm bays, swim in the hot springs, and enjoy a Greek BBQ lunch onboard." },
      { day: 3, title: "Winery Tour & Greek Cooking Class", desc: "Visit two family-owned wineries. Later, cook your own dinner under the guidance of a local chef." },
      { day: 4, title: "Hike to Fira & Departure", desc: "Take a scenic morning hike along the volcanic rim to Fira before your transfer to the airport or ferry port." }
    ]
  }
];

export const experiences = [
  {
    id: "adventure",
    title: "Adventure",
    image: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80",
    description: "Heart-pounding excursions, scaling peaks, and deep diving into the unknown.",
    items: [
      { name: "Sunrise Volcano Trekking", location: "Mount Batur, Bali", price: 80 },
      { name: "Skydiving over Palm Jumeirah", location: "Dubai, UAE", price: 540 },
      { name: "White Water Rafting", location: "Ayung River, Bali", price: 55 }
    ]
  },
  {
    id: "luxury",
    title: "Luxury",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80",
    description: "Exclusive penthouses, private yachts, fine dining, and customized personal butler services.",
    items: [
      { name: "Private Yacht Charter", location: "Dubai Marina, UAE", price: 650 },
      { name: "Underwater Fine Dining", location: "Ari Atoll, Maldives", price: 290 },
      { name: "5-Star Spa Treatment", location: "Grace Hotel, Santorini", price: 180 }
    ]
  },
  {
    id: "beach",
    title: "Beach",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    description: "Sun-drenched white sands, tropical cocktails, overwater bungalows, and snorkeling in blue lagoons.",
    items: [
      { name: "Overwater Villa Sunset", location: "Soneva Jani, Maldives", price: 1200 },
      { name: "Coral Reef Snorkeling", location: "Ari Atoll, Maldives", price: 90 },
      { name: "Beachfront Dinner", location: "Seminyak Beach, Bali", price: 110 }
    ]
  },
  {
    id: "cultural",
    title: "Cultural",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
    description: "Walk down historic streets, explore ancient castles, and experience centuries-old local traditions.",
    items: [
      { name: "Kimono Tea Ceremony", location: "Gion, Kyoto", price: 75 },
      { name: "Louvre Museum Curator Tour", location: "Paris, France", price: 150 },
      { name: "Ancient Temple Cleanse", location: "Tirta Empul, Bali", price: 40 }
    ]
  },
  {
    id: "food",
    title: "Food",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    description: "Indulge in Michelin stars, traditional cooking schools, organic wine, and street food markets.",
    items: [
      { name: "Macaron Baking Masterclass", location: "Montmartre, Paris", price: 85 },
      { name: "Volcanic Wine Tasting", location: "Oia, Santorini", price: 120 },
      { name: "Tuna Auction & Sushi Breakfast", location: "Toyosu Market, Tokyo", price: 95 }
    ]
  },
  {
    id: "nature",
    title: "Nature",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
    description: "Stunning mountain ranges, majestic waterfalls, bamboo forests, and close animal encounters.",
    items: [
      { name: "Alpine Glacier Express Pass", location: "Zermatt, Switzerland", price: 160 },
      { name: "Nara Deer Park Feeding", location: "Nara, Japan", price: 30 },
      { name: "Monkey Forest Sanctuary Walk", location: "Ubud, Bali", price: 25 }
    ]
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Adventure Enthusiast",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    rating: 5,
    review: "Roamly made our trip to Bali unforgettable. The sunrise trek on Mount Batur was perfectly guided, and the luxury stays were stunning. Will definitely book again!"
  },
  {
    id: 2,
    name: "David Chen",
    role: "Gourmet Traveler",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    rating: 5,
    review: "The food tours in Paris and tea ceremonies in Kyoto were curated beautifully. The attention to cultural detail and luxury accommodations is top tier."
  },
  {
    id: 3,
    name: "Emma Watson",
    role: "Family Vacationer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
    rating: 4.8,
    review: "Exceptional customer support! We had to change our dates in Switzerland due to flight issues, and the team handled it in minutes. Highly professional."
  }
];

export const blogPosts = [
  {
    slug: "traveling-smart-packing-tips",
    title: "How to Travel Smart: Packing Tips for Minimalist Adventurers",
    category: "Travel Tips",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
    author: "Elena Petrova",
    date: "August 1, 2026",
    readTime: "5 min read",
    summary: "Learn how to pack light, choose versatile clothing, and fit your life into a single carry-on bag for a stress-free travel experience.",
    content: [
      "Packing light is an art form. Over-packing is the number one mistake travelers make, leading to heavy bags, extra fees, and unnecessary stress. The secret lies in choosing a versatile, cohesive color palette so that every piece of clothing can be mixed and matched.",
      "Focus on quick-drying and wrinkle-resistant materials like merino wool and lightweight synthetics. Rolling your clothes instead of folding them saves massive space and prevents severe creases. Use packing cubes to compress and categorize your items efficiently.",
      "Limit yourself to only two pairs of shoes: one comfortable walking sneaker and one slightly dressier alternative. Wear your heaviest items—like boots and jackets—on the plane to save bag weight.",
      "Remember: almost anything you forget can be purchased at your destination. Leave the 'just in case' items behind and experience the freedom of traveling with only a single carry-on."
    ],
    tags: ["Packing", "Minimalism", "Smart Travel"]
  },
  {
    slug: "bali-hidden-waterfalls",
    title: "7 Hidden Waterfalls in Bali You Won't Find in Guidebooks",
    category: "Destinations",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80",
    author: "Wayan Sudarta",
    date: "July 24, 2026",
    readTime: "7 min read",
    summary: "Escape the crowds of Seminyak and explore the lush jungle canyons, cascading waters, and mystical swimming pools hidden in Bali's hills.",
    content: [
      "While Bali is famous for its beaches and temples, the island's interior holds a secret: a spectacular network of jungle canyons and hidden waterfalls. Away from the tourist hubs, these untouched pools offer pure tranquility.",
      "One such gem is Leke Leke Waterfall. Nestled deep inside a lush green valley, a thin stream of water plunges into a circular swimming pool. Getting there requires walking down a dirt path and crossing bamboo bridges, which is half the fun.",
      "Another masterpiece is Sekumpul Waterfall. Frequently referred to as the most beautiful waterfall in Bali, it consists of a cluster of seven narrow falls slicing through a towering 80-meter green cliff. The mist and raw power are mesmerizing.",
      "Always hire a local guide if trekking during the rainy season, wear sturdy water shoes, and respect nature by bringing your trash back out with you."
    ],
    tags: ["Bali", "Nature", "Hidden Gems"]
  },
  {
    slug: "swiss-trains-panoramic-guide",
    title: "The Ultimate Guide to Switzerland's Panoramic Train Routes",
    category: "Guides",
    image: "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=800&q=80",
    author: "Marc Werner",
    date: "June 18, 2026",
    readTime: "8 min read",
    summary: "From the Glacier Express to the Bernina Express, discover how to navigate the world's most scenic rail network like a Swiss local.",
    content: [
      "Switzerland possesses the most efficient and beautiful rail network in the world. Rather than renting a car, boarding a train allows you to relax and watch mountains, glaciers, and historic castles glide past giant panoramic windows.",
      "The Glacier Express, known as the 'world's slowest express train', runs between Zermatt and St. Moritz. The 8-hour journey takes you across 291 bridges, through 91 tunnels, and climbs over the Oberalp Pass at 2,033 meters.",
      "The Bernina Express runs from Chur to Tirano (Italy), crossing spectacular glaciers and looping down historic spiral stone viaducts. It is so architecturally unique that it is a designated UNESCO World Heritage route.",
      "Make sure to purchase a Swiss Travel Pass before arriving, which provides unlimited access to trains, buses, boats, and free entry to over 500 museums nationwide."
    ],
    tags: ["Switzerland", "Trains", "Alps"]
  }
];
