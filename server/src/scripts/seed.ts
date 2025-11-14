import bcrypt from 'bcryptjs';
import { db } from '../config/database';
import { initializeDatabase } from '../config/database';

async function seed() {
  console.log('🌱 Seeding database...');

  // Drop existing tables to reset auto-increment counters
  db.exec('DROP TABLE IF EXISTS order_items');
  db.exec('DROP TABLE IF EXISTS orders');
  db.exec('DROP TABLE IF EXISTS reviews');
  db.exec('DROP TABLE IF EXISTS products');
  db.exec('DROP TABLE IF EXISTS users');

  // Initialize schema
  initializeDatabase();

  const hashedPassword = await bcrypt.hash('password123', 10);
  const hashedAdminPassword = await bcrypt.hash('admin123', 10);

  // Insert users
  const users = [
    { email: 'astronaut@space.com', password: hashedPassword, name: 'Astro Naut', planet: 'Earth', role: 'customer' },
    { email: 'admin@galactic.com', password: hashedAdminPassword, name: 'Galaxy Admin', planet: 'Mars', role: 'admin' },
    { email: 'pilot@mars.com', password: hashedPassword, name: 'Red Planet Pilot', planet: 'Mars', role: 'customer' },
    { email: 'miner@asteroid.com', password: hashedPassword, name: 'Asteroid Miner', planet: 'Ceres', role: 'customer' },
    { email: 'explorer@europa.com', password: hashedPassword, name: 'Ice Explorer', planet: 'Europa', role: 'customer' }
  ];

  const userStmt = db.prepare('INSERT INTO users (email, password, name, planet, role) VALUES (?, ?, ?, ?, ?)');
  users.forEach(user => userStmt.run(user.email, user.password, user.name, user.planet, user.role));

  // Insert products
  const products = [
    // Spaceship Parts
    {
      name: 'Quantum Flux Capacitor MK-V',
      description: 'State-of-the-art flux capacitor for all your time-bending space travel needs. Compatible with most hyperspace engines.',
      price: 12999.99,
      category: 'spaceship-parts',
      manufacturer: 'QuantumTech Industries',
      image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
      stock_quantity: 15,
      rating: 4.8,
      review_count: 0,
      specs: JSON.stringify({
        'Power Output': '500 GW',
        'Efficiency': '99.7%',
        'Compatibility': 'Universal',
        'Warranty': '10 years'
      }),
      featured: 1
    },
    {
      name: 'Plasma Shield Generator Pro',
      description: 'Military-grade plasma shield that can withstand asteroid impacts and hostile alien weapons.',
      price: 24500.00,
      category: 'spaceship-parts',
      manufacturer: 'Titan Defense Systems',
      image_url: 'https://images.unsplash.com/photo-1707498633827-936bb448b513?q=80&w=1150&auto=format&fit=crop',
      stock_quantity: 8,
      rating: 4.9,
      review_count: 0,
      specs: JSON.stringify({
        'Shield Strength': '1000 TJ',
        'Recharge Time': '30 seconds',
        'Power Consumption': '250 MW',
        'Durability': 'Extreme'
      }),
      featured: 1
    },
    {
      name: 'HyperDrive Navigation Computer',
      description: 'Calculate hyperspace jumps with unprecedented accuracy. Never miss your destination planet again!',
      price: 8750.00,
      category: 'spaceship-parts',
      manufacturer: 'NaviCorp',
      image_url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
      stock_quantity: 22,
      rating: 4.6,
      review_count: 0,
      specs: JSON.stringify({
        'Processing Power': '100 PFLOPS',
        'Accuracy': '99.9999%',
        'Range': 'Unlimited',
        'AI Assisted': 'Yes'
      }),
      featured: 0
    },
    {
      name: 'Anti-Matter Fuel Cells (Pack of 4)',
      description: 'High-density anti-matter fuel cells. Each cell provides enough energy for 10,000 light-years of travel.',
      price: 15600.00,
      category: 'spaceship-parts',
      manufacturer: 'PowerCore Systems',
      image_url: 'https://images.unsplash.com/photo-1592318348310-f31b61a931c8?q=80&w=1170&auto=format&fit=crop',
      stock_quantity: 45,
      rating: 4.7,
      review_count: 0,
      specs: JSON.stringify({
        'Capacity': '10,000 LY per cell',
        'Stability': 'Magnetic Containment',
        'Pack Size': '4 cells',
        'Shelf Life': 'Infinite'
      }),
      featured: 0
    },
    {
      name: 'Graviton Pulse Engine',
      description: 'Revolutionary propulsion system using graviton manipulation for faster-than-light travel.',
      price: 45000.00,
      category: 'spaceship-parts',
      manufacturer: 'Stellar Propulsion Ltd',
      image_url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80',
      stock_quantity: 5,
      rating: 5.0,
      review_count: 0,
      specs: JSON.stringify({
        'Max Speed': '10x light speed',
        'Acceleration': 'Instant',
        'Fuel Type': 'Dark Matter',
        'Noise Level': 'Silent'
      }),
      featured: 1
    },
    {
      name: 'Atmospheric Processor & Life Support',
      description: 'Keep your crew breathing easy with this advanced life support system. Supports up to 50 crew members.',
      price: 18900.00,
      category: 'spaceship-parts',
      manufacturer: 'BioSys Corporation',
      image_url: 'https://images.unsplash.com/photo-1699740549075-0a25d76823ac?q=80&w=1170&auto=format&fit=crop',
      stock_quantity: 12,
      rating: 4.8,
      review_count: 0,
      specs: JSON.stringify({
        'Capacity': '50 crew',
        'Oxygen Production': '100 kg/day',
        'Water Recycling': '99.5%',
        'CO2 Scrubbing': 'Advanced'
      }),
      featured: 0
    },

    // Travel Packages
    {
      name: 'Mars Weekend Getaway',
      description: 'Experience the red planet like never before! Package includes round-trip hyperspace travel, 3 nights at the Olympus Mons Resort, and guided tours of Valles Marineris.',
      price: 5999.99,
      category: 'travel-packages',
      manufacturer: 'Interplanetary Tourism Bureau',
      image_url: 'https://images.unsplash.com/photo-1612892483236-52d32a0e0ac1?q=80&w=1170&auto=format&fit=crop',
      stock_quantity: 30,
      rating: 4.5,
      review_count: 0,
      specs: JSON.stringify({
        'Duration': '4 days / 3 nights',
        'Transport': 'Luxury shuttle',
        'Accommodation': '5-star resort',
        'Meals': 'All inclusive'
      }),
      featured: 1
    },
    {
      name: 'Europa Ice Diving Adventure',
      description: 'Dive beneath the ice of Jupiter\'s moon Europa! Discover alien marine life in underground oceans. Certified guides and thermal suits included.',
      price: 12500.00,
      category: 'travel-packages',
      manufacturer: 'Extreme Space Adventures',
      image_url: 'https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=800&q=80',
      stock_quantity: 15,
      rating: 4.9,
      review_count: 0,
      specs: JSON.stringify({
        'Duration': '7 days / 6 nights',
        'Dives': '4 guided dives',
        'Depth': 'Up to 1km',
        'Experience Level': 'Intermediate'
      }),
      featured: 1
    },
    {
      name: 'Titan Colony Living Experience',
      description: 'Live like a colonist on Saturn\'s largest moon! One month stay in our authentic colony habitat with workshops on terraforming and off-world survival.',
      price: 28000.00,
      category: 'travel-packages',
      manufacturer: 'Colonial Experiences Inc',
      image_url: 'https://images.unsplash.com/photo-1707380636291-54c345a6a7a1?q=80&w=1400&auto=format&fit=crop',
      stock_quantity: 8,
      rating: 4.7,
      review_count: 0,
      specs: JSON.stringify({
        'Duration': '30 days',
        'Accommodation': 'Colony habitat',
        'Activities': '20+ workshops',
        'Group Size': 'Max 10 people'
      }),
      featured: 0
    },
    {
      name: 'Asteroid Belt Mining Tour',
      description: 'Join professional asteroid miners for a thrilling 2-week expedition. Learn mining techniques and keep a sample of rare minerals!',
      price: 9800.00,
      category: 'travel-packages',
      manufacturer: 'AstroMining Tours',
      image_url: 'https://images.unsplash.com/photo-1697325320142-28beaededbf3?q=80&w=1332&auto=format&fit=crop',
      stock_quantity: 20,
      rating: 4.6,
      review_count: 0,
      specs: JSON.stringify({
        'Duration': '14 days',
        'Mining Sites': '5-7 asteroids',
        'Training': 'Included',
        'Souvenirs': 'Mineral samples'
      }),
      featured: 0
    },
    {
      name: 'Venus Cloud City Luxury Escape',
      description: 'Float among the clouds of Venus in our ultra-luxury sky resort. Features gourmet dining, spa, and breathtaking views of sulfuric acid rain.',
      price: 18500.00,
      category: 'travel-packages',
      manufacturer: 'Cloud Nine Resorts',
      image_url: 'https://images.unsplash.com/photo-1630839437035-dac17da580d0?q=80&w=1315&auto=format&fit=crop',
      stock_quantity: 10,
      rating: 5.0,
      review_count: 0,
      specs: JSON.stringify({
        'Duration': '5 days / 4 nights',
        'Altitude': '55km above surface',
        'Suite': 'Premium sky suite',
        'Dining': 'Michelin-starred'
      }),
      featured: 1
    },

    // Exotic Goods
    {
      name: 'Martian Organic Coffee Beans (1kg)',
      description: 'Grown in the biodomes of Utopia Planitia, these coffee beans have a unique flavor profile due to Mars\' lower gravity and CO2-rich atmosphere.',
      price: 299.99,
      category: 'exotic-goods',
      manufacturer: 'Red Planet Farms',
      image_url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80',
      stock_quantity: 150,
      rating: 4.4,
      review_count: 0,
      specs: JSON.stringify({
        'Origin': 'Utopia Planitia, Mars',
        'Weight': '1 kilogram',
        'Roast Level': 'Medium',
        'Organic': 'Yes'
      }),
      featured: 0
    },
    {
      name: 'Asteroid Gold Ingot (100g)',
      description: 'Pure gold mined from the asteroid belt. Perfect for jewelry, electronics, or as a valuable investment. Certified 24-karat space gold.',
      price: 8900.00,
      category: 'exotic-goods',
      manufacturer: 'Asteroid Mining Consortium',
      image_url: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=800&q=80',
      stock_quantity: 35,
      rating: 4.9,
      review_count: 0,
      specs: JSON.stringify({
        'Weight': '100 grams',
        'Purity': '99.99%',
        'Origin': 'Asteroid 16 Psyche',
        'Certificate': 'Included'
      }),
      featured: 1
    },
    {
      name: 'Europan Ice Water (24 bottles)',
      description: 'The purest water in the solar system, sourced from Europa\'s subsurface ocean. Aged for millions of years!',
      price: 450.00,
      category: 'exotic-goods',
      manufacturer: 'Europa Aqua',
      image_url: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800&q=80',
      stock_quantity: 200,
      rating: 4.3,
      review_count: 0,
      specs: JSON.stringify({
        'Volume': '24 x 500ml',
        'pH Level': '7.0',
        'Minerals': 'Trace amounts',
        'Age': '4.5 billion years'
      }),
      featured: 0
    },
    {
      name: 'Titan Hydrocarbon Perfume',
      description: 'Exotic fragrance made from the methane lakes of Titan. Truly out of this world!',
      price: 1200.00,
      category: 'exotic-goods',
      manufacturer: 'Celestial Scents',
      image_url: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800&q=80',
      stock_quantity: 50,
      rating: 4.1,
      review_count: 0,
      specs: JSON.stringify({
        'Volume': '50ml',
        'Notes': 'Methane, Ethane, Propane',
        'Longevity': '12 hours',
        'Unisex': 'Yes'
      }),
      featured: 0
    },
    {
      name: 'Alien Artifact from Alpha Centauri',
      description: 'Mysterious crystalline structure discovered on Proxima Centauri b. Purpose unknown. Definitely authentic, probably.',
      price: 49999.99,
      category: 'exotic-goods',
      manufacturer: 'Xenoarchaeology Association',
      image_url: 'https://images.unsplash.com/photo-1562162115-54cc44600875?q=80&w=1170&auto=format&fit=crop',
      stock_quantity: 3,
      rating: 5.0,
      review_count: 0,
      specs: JSON.stringify({
        'Age': '~500,000 years',
        'Material': 'Unknown crystal',
        'Dimensions': '15x10x8 cm',
        'Authenticated': 'Yes'
      }),
      featured: 1
    },

    // Spacecraft
    {
      name: 'StarSeeker Personal Shuttle',
      description: 'Perfect for your daily commute between planets! Seats 2, with cargo space for groceries or space suits. Easy to park in standard orbital docks.',
      price: 125000.00,
      category: 'spacecraft',
      manufacturer: 'Personal Space Vehicles',
      image_url: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800&q=80',
      stock_quantity: 7,
      rating: 4.6,
      review_count: 0,
      specs: JSON.stringify({
        'Crew Capacity': '2',
        'Passenger Capacity': '2',
        'Max Speed': '0.5c',
        'Range': '50 light years',
        'Fuel Type': 'Fusion',
        'Cargo Capacity': '5 tons',
        'Shield Rating': '6/10',
        'Weapons Systems': 'None'
      }),
      featured: 1
    },
    {
      name: 'Cargo Master Heavy Hauler',
      description: 'Industrial-grade cargo ship for serious space freight. Can haul 500 tons of cargo across the galaxy.',
      price: 890000.00,
      category: 'spacecraft',
      manufacturer: 'Interstellar Logistics',
      image_url: 'https://images.unsplash.com/photo-1460186136353-977e9d6085a1?w=800&q=80',
      stock_quantity: 2,
      rating: 4.8,
      review_count: 0,
      specs: JSON.stringify({
        'Crew Capacity': '4',
        'Passenger Capacity': '6',
        'Max Speed': '0.8c',
        'Range': '100 light years',
        'Fuel Type': 'Anti-Matter',
        'Cargo Capacity': '500 tons',
        'Shield Rating': '8/10',
        'Weapons Systems': 'Basic Defense Turrets'
      }),
      featured: 0
    },
    {
      name: 'Nebula Yacht - Luxury Edition',
      description: 'Travel in style with this ultra-luxurious space yacht. Features include observation deck, spa, gourmet kitchen, and private quarters for 12 guests.',
      price: 2500000.00,
      category: 'spacecraft',
      manufacturer: 'Prestige Space Craft',
      image_url: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=800&q=80',
      stock_quantity: 1,
      rating: 5.0,
      review_count: 0,
      specs: JSON.stringify({
        'Crew Capacity': '8',
        'Passenger Capacity': '12',
        'Max Speed': '0.9c',
        'Range': '200 light years',
        'Fuel Type': 'Dark Matter',
        'Cargo Capacity': '20 tons',
        'Shield Rating': '10/10',
        'Weapons Systems': 'None (Luxury Vessel)'
      }),
      featured: 1
    },

    // New Products - Humorous Luxury Edition
    {
      name: 'Self-Aware AI Companion Module',
      description: 'Tired of lonely space travel? This AI companion has existential crises, makes sarcastic comments, and judges your life choices. Now with 40% less sass!',
      price: 7800.00,
      category: 'spaceship-parts',
      manufacturer: 'Synthetic Personalities Inc.',
      image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
      stock_quantity: 28,
      rating: 4.2,
      review_count: 0,
      specs: JSON.stringify({
        'Personality Types': '127',
        'Wit Level': 'Dangerously High',
        'Therapy Mode': 'Included',
        'Mute Button': 'Unfortunately, no'
      }),
      featured: 0
    },
    {
      name: 'Emergency Cloning Bay Deluxe',
      description: 'Accidentally vaporized? No problem! Our premium cloning bay backs up your consciousness every 6 hours. Terms and conditions: Clone may have slight personality variations.',
      price: 189000.00,
      category: 'spaceship-parts',
      manufacturer: 'LifeCorp Perpetuity Systems',
      image_url: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&q=80',
      stock_quantity: 4,
      rating: 4.9,
      review_count: 0,
      specs: JSON.stringify({
        'Backup Interval': '6 hours',
        'Success Rate': '99.7%',
        'Memory Retention': '99.2%',
        'Soul Included': 'Philosophical debate'
      }),
      featured: 0
    },
    {
      name: 'Luxury Espresso Machine - Zero G Edition',
      description: 'Because even space pirates deserve a perfect macchiato. Features magnetic cup holders and automatic milk frother that works in any gravitational field.',
      price: 4200.00,
      category: 'spaceship-parts',
      manufacturer: 'Barista Interstellar',
      image_url: 'https://images.unsplash.com/photo-1461988091159-192b6df7054f?q=80&w=1172&auto=format&fit=crop',
      stock_quantity: 67,
      rating: 5.0,
      review_count: 0,
      specs: JSON.stringify({
        'Brew Time': '45 seconds',
        'Bean Capacity': '500g',
        'Gravity Required': 'None',
        'Pretentiousness Level': 'Extreme'
      }),
      featured: 1
    },
    {
      name: 'Holographic Disguise Projector',
      description: 'Perfect for evading space traffic tickets or impressing dates. Make your cargo hauler look like a luxury yacht! Legally questionable in 47 systems.',
      price: 15400.00,
      category: 'spaceship-parts',
      manufacturer: 'Mirage Technologies',
      image_url: 'https://images.unsplash.com/photo-1610279226915-638501982bce?q=80&w=1170&auto=format&fit=crop',
      stock_quantity: 19,
      rating: 4.1,
      review_count: 0,
      specs: JSON.stringify({
        'Disguise Options': '500+',
        'Detection Resistance': 'High',
        'Legal Status': 'Gray area',
        'Warranty Void If': 'Used for crime'
      }),
      featured: 0
    },
    {
      name: 'Black Hole Viewing Safari',
      description: 'Experience the ultimate luxury thrill! Cruise within a safe distance of Sagittarius A* while enjoying champagne and canapes. Time dilation means you\'ll only age 3 days!',
      price: 125000.00,
      category: 'travel-packages',
      manufacturer: 'Extreme Luxury Expeditions',
      image_url: 'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=800&q=80',
      stock_quantity: 5,
      rating: 5.0,
      review_count: 0,
      specs: JSON.stringify({
        'Duration': '2 weeks (ship time)',
        'Time Dilation': '~3 days personal',
        'Safety Rating': 'Mostly safe',
        'Insurance Required': 'Extremely comprehensive'
      }),
      featured: 1
    },
    {
      name: 'Sun-Bathing Experience at Mercury Spa',
      description: 'Get that perfect cosmic tan at our Mercury resort! UV protection suit included. Warning: Not recommended for those afraid of 430°C temperatures.',
      price: 8900.00,
      category: 'travel-packages',
      manufacturer: 'Solar Wellness Retreats',
      image_url: 'https://images.unsplash.com/photo-1575881875475-31023242e3f9?q=80&w=1170&auto=format&fit=crop',
      stock_quantity: 25,
      rating: 3.8,
      review_count: 0,
      specs: JSON.stringify({
        'Duration': '3 days / 2 nights',
        'Temperature': '430°C (dayside)',
        'Cooling Suit': 'Premium grade',
        'Sunburn Risk': 'Catastrophic'
      }),
      featured: 0
    },
    {
      name: 'Authentic Moon Cheese (Aged 4.5 Billion Years)',
      description: 'Scientifically proven to NOT be made of cheese, but we\'re selling it anyway. Perfect for the discerning collector who appreciates irony and has too much money.',
      price: 12000.00,
      category: 'exotic-goods',
      manufacturer: 'Lunar Gourmet Co.',
      image_url: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=800&q=80',
      stock_quantity: 42,
      rating: 2.9,
      review_count: 0,
      specs: JSON.stringify({
        'Origin': 'Actual Moon',
        'Edibility': 'Not recommended',
        'Display Case': 'Included',
        'Conversation Starter': 'Guaranteed'
      }),
      featured: 0
    },
    {
      name: 'Designer Spacesuit by Versace Cosmic',
      description: 'Why survive the vacuum of space in an ugly suit? This couture spacesuit features gold-threaded radiation shielding and Swarovski crystal helmet accents.',
      price: 45000.00,
      category: 'exotic-goods',
      manufacturer: 'Versace Cosmic Collection',
      image_url: 'https://images.unsplash.com/photo-1667264920644-b119acc173d5?q=80&w=1174&auto=format&fit=crop',
      stock_quantity: 8,
      rating: 4.7,
      review_count: 0,
      specs: JSON.stringify({
        'Size Range': 'XS to XL',
        'Oxygen Supply': '12 hours',
        'Fashion Rating': 'Impeccable',
        'Survival Rating': 'Also good'
      }),
      featured: 1
    },
    {
      name: 'Pet Miniature Star in Containment Sphere',
      description: 'Own your very own pocket-sized star! Perfect ambient lighting for your cabin. Warning: Surface temperature 5,000K. Do not pet.',
      price: 89000.00,
      category: 'exotic-goods',
      manufacturer: 'Stellar Domestication Inc.',
      image_url: 'https://images.unsplash.com/photo-1599134842279-fe807d23316e?q=80&w=1332&auto=format&fit=crop',
      stock_quantity: 11,
      rating: 4.8,
      review_count: 0,
      specs: JSON.stringify({
        'Star Type': 'Red Dwarf (miniature)',
        'Containment': 'Quantum field',
        'Lifespan': '10 trillion years',
        'Petting Advised': 'Absolutely not'
      }),
      featured: 1
    },
    {
      name: 'Vintage Earth Air (1995 - Pre-Climate Crisis)',
      description: 'Breathe like your grandparents did! Each canister contains authentic air from Earth circa 1995. Nostalgia sold separately. May contain trace pollen.',
      price: 890.00,
      category: 'exotic-goods',
      manufacturer: 'Temporal Atmospherics Ltd.',
      image_url: 'https://images.unsplash.com/photo-1594813591867-02e797aa4581?q=80&w=957&auto=format&fit=crop',
      stock_quantity: 156,
      rating: 4.0,
      review_count: 0,
      specs: JSON.stringify({
        'Year': '1995 CE',
        'Volume': '1 liter',
        'CO2 Levels': 'Historically low',
        'Allergens': 'May contain nostalgia'
      }),
      featured: 0
    },
    {
      name: 'Quantum Probability Manipulator (Luck Edition)',
      description: 'Legally distinct from gambling devices. Subtly adjusts quantum probabilities in your favor. Results may vary. Not responsible for timeline splits.',
      price: 67000.00,
      category: 'exotic-goods',
      manufacturer: 'Heisenberg Uncertainty Corp.',
      image_url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80',
      stock_quantity: 13,
      rating: 3.5,
      review_count: 0,
      specs: JSON.stringify({
        'Luck Increase': '15-20%',
        'Side Effects': 'Occasional déjà vu',
        'Legal Status': '42 system ban',
        'Moral Implications': 'Questionable'
      }),
      featured: 0
    },
    {
      name: 'Diplomatic Immunity Frigate',
      description: 'Registered as an embassy ship of the Micro-Nation of Steve. Comes with diplomatic flags and genuine sense of superiority. Parking tickets optional.',
      price: 3400000.00,
      category: 'spacecraft',
      manufacturer: 'Sovereign Ships International',
      image_url: 'https://images.unsplash.com/photo-1601892782633-675465fa7f3a?q=80&w=1176&auto=format&fit=crop',
      stock_quantity: 1,
      rating: 5.0,
      review_count: 0,
      specs: JSON.stringify({
        'Crew Capacity': '20',
        'Passenger Capacity': '30',
        'Max Speed': '0.7c',
        'Range': '150 light years',
        'Fuel Type': 'Fusion',
        'Cargo Capacity': '50 tons',
        'Shield Rating': '9/10',
        'Weapons Systems': 'Diplomatic Countermeasures'
      }),
      featured: 1
    },
    {
      name: 'X-Wing Starfighter',
      description: 'Military-grade attack craft built for speed and firepower. Features S-foils that split into attack position, advanced targeting computer, and proven combat effectiveness. Perfect for rebel alliances or anyone with a bounty hunter problem.',
      price: 875000.00,
      category: 'spacecraft',
      manufacturer: 'Incom Corporation',
      image_url: 'https://images.unsplash.com/photo-1579713899713-bcd3efe713aa?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      stock_quantity: 4,
      rating: 4.9,
      review_count: 0,
      specs: JSON.stringify({
        'Crew Capacity': '1',
        'Passenger Capacity': '0',
        'Max Speed': '0.85c',
        'Range': '75 light years',
        'Fuel Type': 'Fusion',
        'Cargo Capacity': '2 tons',
        'Shield Rating': '7/10',
        'Weapons Systems': 'Quad Laser Cannons, Proton Torpedoes'
      }),
      featured: 0
    }
  ];

  const productStmt = db.prepare(`
    INSERT INTO products (name, description, price, category, manufacturer, image_url, stock_quantity, rating, review_count, specs, featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  products.forEach(product => {
    productStmt.run(
      product.name,
      product.description,
      product.price,
      product.category,
      product.manufacturer,
      product.image_url,
      product.stock_quantity,
      product.rating,
      product.review_count,
      product.specs,
      product.featured
    );
  });

  // Generate reviews for all products
  const reviewTitles = [
    'Exceeded expectations',
    'Solid purchase',
    'Worth every credit',
    'Highly recommend',
    'Amazing quality',
    'Not bad',
    'Pretty good',
    'Love it',
    'Great value',
    'Works perfectly',
    'Fantastic',
    'Could be better',
    'Impressive',
    'Does the job',
    'Very satisfied',
    'Disappointed',
    'Better than expected',
    'Decent product'
  ];

  const reviewComments = [
    'Works exactly as described.',
    'Great quality, would buy again.',
    'Shipping was fast.',
    'Good value for the price.',
    'Installation was straightforward.',
    'Better than my old one.',
    'No complaints.',
    'Exactly what I needed.',
    'Solid build quality.',
    'Does what it says.',
    'Happy with this purchase.',
    'Works well so far.',
    'Good product overall.',
    'Met my expectations.',
    'Reliable and sturdy.',
    'A bit pricey but worth it.',
    'Great addition to my ship.',
    'Would recommend to others.'
  ];

  const reviews = [];

  // Generate 5-8 reviews for each product
  products.forEach((_, productIndex) => {
    const productId = productIndex + 1;
    const numReviews = 5 + Math.floor(Math.random() * 4); // 5-8 reviews

    for (let i = 0; i < numReviews; i++) {
      const userId = (i % users.length) + 1;
      // Weighted towards higher ratings
      const rand = Math.random();
      let rating;
      if (rand < 0.5) rating = 5;
      else if (rand < 0.8) rating = 4;
      else if (rand < 0.95) rating = 3;
      else rating = 2;

      reviews.push({
        product_id: productId,
        user_id: userId,
        rating: rating,
        title: reviewTitles[Math.floor(Math.random() * reviewTitles.length)],
        comment: reviewComments[Math.floor(Math.random() * reviewComments.length)]
      });
    }
  });

  const reviewStmt = db.prepare(`
    INSERT INTO reviews (product_id, user_id, rating, title, comment)
    VALUES (?, ?, ?, ?, ?)
  `);

  reviews.forEach(review => {
    reviewStmt.run(review.product_id, review.user_id, review.rating, review.title, review.comment);
  });

  // Update product ratings based on reviews
  db.exec(`
    UPDATE products
    SET rating = (
      SELECT AVG(rating)
      FROM reviews
      WHERE reviews.product_id = products.id
    ),
    review_count = (
      SELECT COUNT(*)
      FROM reviews
      WHERE reviews.product_id = products.id
    )
    WHERE id IN (SELECT DISTINCT product_id FROM reviews)
  `);

  console.log('✅ Database seeded successfully!');
  console.log(`   - ${users.length} users created`);
  console.log(`   - ${products.length} products created`);
  console.log(`   - ${reviews.length} reviews created`);
  console.log('\n📧 Test accounts:');
  console.log('   Customer: astronaut@space.com / password123');
  console.log('   Admin: admin@galactic.com / admin123');
}

seed().catch(console.error).finally(() => process.exit(0));
