import { db } from "./src/lib/db";

async function seed() {
  console.log("🌱 Seeding database...");

  // Seed Services
  const services = [
    { name: "Classic Manicure", category: "Manicures", description: "Essential nail care with cuticle work, shaping, and your choice of premium polish. A perfect foundation for beautiful nails.", price: "$25", duration: "30 min", featured: true, order: 1 },
    { name: "Gel Manicure", category: "Manicures", description: "UV-cured gel polish for a high-shine, chip-resistant finish that lasts up to 2 weeks. Includes complete nail prep.", price: "$40", duration: "45 min", featured: true, order: 2 },
    { name: "Luxury Manicure", category: "Manicures", description: "An indulgent pampering session featuring a hydrating hand mask, extended massage with aromatherapy oils, and gel polish.", price: "$55", duration: "60 min", featured: true, order: 3 },
    { name: "Classic Pedicure", category: "Pedicures", description: "Relaxing foot soak, callus treatment, cuticle care, and polish application for refreshed, beautiful feet.", price: "$35", duration: "45 min", featured: false, order: 4 },
    { name: "Spa Pedicure", category: "Pedicures", description: "Luxurious treatment including warm stone massage, exfoliating scrub, rejuvenating mask, and hot towel service with gel polish.", price: "$65", duration: "75 min", featured: true, order: 5 },
    { name: "Royal Pedicure", category: "Pedicures", description: "Our signature experience with paraffin wax treatment, extended massage, and premium nail art on toes.", price: "$80", duration: "90 min", featured: false, order: 6 },
    { name: "Simple Nail Art", category: "Nail Art", description: "Elegant designs featuring dots, lines, and minimal patterns. Perfect for subtle sophistication.", price: "$20+", duration: "15 min", featured: false, order: 7 },
    { name: "Designer Nail Art", category: "Nail Art", description: "Intricate hand-painted designs including florals, ombré, and geometric patterns for a statement look.", price: "$45+", duration: "30 min", featured: true, order: 8 },
    { name: "Luxury Nail Art", category: "Nail Art", description: "Breathtaking 3D embellishments, Swarovski crystals, sculpted flowers, and hand-crafted miniature art.", price: "$75+", duration: "60 min", featured: true, order: 9 },
    { name: "Gel Extensions", category: "Enhancements", description: "Lightweight, natural-looking gel extensions for added length and strength. Sculpted to your desired shape.", price: "$70", duration: "75 min", featured: true, order: 10 },
    { name: "Acrylic Full Set", category: "Enhancements", description: "Classic acrylic application for durable, long-lasting nails with your choice of shape and color.", price: "$60", duration: "60 min", featured: false, order: 11 },
    { name: "Nail Repair", category: "Enhancements", description: "Professional repair of broken or damaged nails, maintaining the integrity of your full set.", price: "$12", duration: "15 min", featured: false, order: 12 },
  ];

  for (const service of services) {
    await db.service.upsert({
      where: { id: `svc-${service.order}` },
      update: service,
      create: { id: `svc-${service.order}`, ...service },
    });
  }

  // Seed Gallery Items
  const galleryItems = [
    { title: "Cherry Blossom Dream", description: "Delicate pink cherry blossoms on a sheer blush base with gold accent lines", category: "Floral", imageUrl: "/gallery/cherry-blossom.jpg", featured: true },
    { title: "Chrome Rose Gold", description: "Mirror-finish rose gold chrome with minimalist negative space design", category: "Chrome & Metallic", imageUrl: "/gallery/chrome-rose.jpg", featured: true },
    { title: "3D Bridal Lace", description: "Hand-sculpted 3D lace pattern with pearl accents for the modern bride", category: "3D Embellishments", imageUrl: "/gallery/bridal-lace.jpg", featured: true },
    { title: "Aura Gradient", description: "Soft lavender-to-pink aura gradient with holographic shimmer overlay", category: "Aura & Gradient", imageUrl: "/gallery/aura-gradient.jpg", featured: true },
    { title: "Minimalist Lines", description: "Clean geometric lines on a nude base with a single cherry accent nail", category: "Minimalist", imageUrl: "/gallery/minimal-lines.jpg", featured: false },
    { title: "Galaxy Chrome", description: "Deep purple and midnight blue chrome with scattered star rhinestones", category: "Chrome & Metallic", imageUrl: "/gallery/galaxy-chrome.jpg", featured: true },
    { title: "French Modern", description: "Modern twist on classic French tips with asymmetric lines in cherry red", category: "Minimalist", imageUrl: "/gallery/french-modern.jpg", featured: false },
    { title: "Swarovski Cascade", description: "Cascading Swarovski crystals on a gradient blush-to-cherry ombré base", category: "3D Embellishments", imageUrl: "/gallery/swarovski.jpg", featured: true },
    { title: "Sunset Ombré", description: "Warm sunset gradient from coral to deep cherry with fine gold glitter", category: "Aura & Gradient", imageUrl: "/gallery/sunset-ombre.jpg", featured: false },
    { title: "Tropical Bloom", description: "Vibrant hibiscus flowers with hand-painted leaves on a sheer pink base", category: "Floral", imageUrl: "/gallery/tropical.jpg", featured: true },
    { title: "Winter Frost", description: "Frosted glass effect with silver chrome and tiny snowflake details", category: "Seasonal", imageUrl: "/gallery/winter-frost.jpg", featured: false },
    { title: "Velvet Merlot", description: "Velvet finish in deep merlot with subtle cat-eye magnetic effect", category: "Chrome & Metallic", imageUrl: "/gallery/velvet-merlot.jpg", featured: true },
  ];

  for (let i = 0; i < galleryItems.length; i++) {
    const item = galleryItems[i];
    await db.galleryItem.upsert({
      where: { id: `gal-${i + 1}` },
      update: item,
      create: { id: `gal-${i + 1}`, ...item },
    });
  }

  // Seed Testimonials
  const testimonials = [
    { name: "Sophia Martinez", text: "Absolutely magical experience! The cherry blossom design was more beautiful than I imagined. I get compliments everywhere I go!", rating: 5, service: "Designer Nail Art", featured: true },
    { name: "Emily Chen", text: "The most relaxing pedicure I've ever had. The hot stone massage and aromatherapy made me feel like royalty. Already booked my next visit!", rating: 5, service: "Spa Pedicure", featured: true },
    { name: "Rachel Thompson", text: "My bridal nails were absolutely stunning. The 3D lace with pearl accents perfectly matched my dress. Every photo turned out gorgeous!", rating: 5, service: "Luxury Nail Art", featured: true },
    { name: "Aisha Williams", text: "The chrome rose gold nails lasted over three weeks without a single chip. The attention to detail and hygiene standards are top-notch.", rating: 5, service: "Gel Manicure", featured: true },
    { name: "Mia Johnson", text: "I came in with damaged nails from another salon and left with the healthiest, most beautiful gel extensions. The repair work was incredible.", rating: 5, service: "Gel Extensions", featured: true },
  ];

  for (let i = 0; i < testimonials.length; i++) {
    const t = testimonials[i];
    await db.testimonial.upsert({
      where: { id: `test-${i + 1}` },
      update: t,
      create: { id: `test-${i + 1}`, ...t },
    });
  }

  console.log("✅ Seeding complete!");
}

seed()
  .catch(console.error)
  .finally(() => db.$disconnect());
