/*
 * PRODUCT CATALOG — the one place to manage affiliate links.
 *
 * For each item:
 *   url       -> your affiliate link (Amazon, eBay Partner Network, etc.). "#" = not set yet.
 *   retailer  -> shown on the button ("Check price at Amazon")
 *   image     -> path or URL to a product image you have rights to use
 *                (Amazon requires images come from its API/SiteStripe; leave "" to show the emoji placeholder)
 *   badge     -> optional short label ("Best seller", "New", "Staff pick")
 *   featured  -> true to show in the homepage "Top picks" grid first
 *
 * Prices are intentionally NOT stored here. Retail prices change constantly and
 * Amazon Associates prohibits showing static prices, so buttons say "Check price".
 *
 * These entries are SAMPLES — replace names/links with the real listings you pick.
 */
window.PRODUCTS = [
  { id: "plush-8",        category: "Plush",       name: "Pikachu 8-inch Plush",                    blurb: "The classic sitting Pikachu with embroidered face. Shelf-size, ages 2+, the go-to first plush.", retailer: "Amazon", url: "#", image: "/assets/products/pikachu-plush-8in.jpg", emoji: "🧸", badge: "Best seller", featured: true },
  { id: "fig-6pack",      category: "Figures",     name: "Battle Figure Multi-Pack (6 figures)",    blurb: "Pikachu, Bulbasaur, Charmander, Squirtle, Mimikyu and Toxel. Great starter set for kids 4+.",  retailer: "Amazon", url: "#", image: "/assets/products/battle-figure-6-pack.jpg", emoji: "🗿", badge: "Top gift", featured: true },
  { id: "home-mug",       category: "Home & Decor",name: "Gengar 3D Sculpted Ceramic Mug",          blurb: "Sculpted ears and that grin. A desk mug collectors actually use.",                              retailer: "Amazon", url: "#", image: "/assets/products/gengar-3d-mug.jpg", emoji: "☕", badge: "Staff pick", featured: true },
  { id: "app-cap",        category: "Apparel",     name: "Squirtle Patch Dad Hat",                  blurb: "Light-blue cotton twill cap with an embroidered Squirtle patch. Adjustable fit.",               retailer: "Amazon", url: "#", image: "/assets/products/squirtle-dad-hat.jpg", emoji: "🧢", badge: "", featured: true },
  { id: "acc-watch",      category: "Accessories", name: "Pikachu Kids' LCD Watch",                 blurb: "Digital watch with a Pikachu face and a strap covered in Kanto favorites.",                     retailer: "Amazon", url: "#", image: "/assets/products/pikachu-lcd-watch.jpg", emoji: "⌚", badge: "New", featured: true },
  { id: "plush-jumbo",    category: "Plush",       name: "Jumbo 24-inch plush (sample)",           blurb: "Statement piece for a bedroom or stream backdrop.",                     retailer: "Amazon", url: "#", image: "", emoji: "🧸", badge: "",            featured: false },
  { id: "plush-mini",     category: "Plush",       name: "Mini clip-on plush set (sample)",        blurb: "Backpack-sized minis — collectors buy these by the wave.",              retailer: "Amazon", url: "#", image: "", emoji: "🎒", badge: "",            featured: false },
  { id: "fig-statue",     category: "Figures",     name: "Collector scale statue (sample)",        blurb: "Premium resin statue with display base. Limited runs sell out.",        retailer: "eBay",   url: "#", image: "", emoji: "🏆", badge: "Collector",   featured: false },
  { id: "fig-vinyl",      category: "Figures",     name: "Vinyl figure (sample)",                  blurb: "Stylized vinyl collectible — easy to build a themed shelf.",            retailer: "Amazon", url: "#", image: "", emoji: "🗿", badge: "",            featured: false },
  { id: "app-tee",        category: "Apparel",     name: "Graphic tee (sample)",                   blurb: "Officially licensed cotton tee, unisex sizing.",                        retailer: "Amazon", url: "#", image: "", emoji: "👕", badge: "",            featured: false },
  { id: "app-hoodie",     category: "Apparel",     name: "Pullover hoodie (sample)",               blurb: "Mid-weight fleece hoodie for fall and winter drops.",                   retailer: "Amazon", url: "#", image: "", emoji: "🧥", badge: "New",         featured: false },
  { id: "home-lamp",      category: "Home & Decor",name: "Desk night light (sample)",              blurb: "USB night light that doubles as room decor.",                           retailer: "Amazon", url: "#", image: "", emoji: "💡", badge: "",            featured: false },
  { id: "home-blanket",   category: "Home & Decor",name: "Fleece throw blanket (sample)",          blurb: "50x60 throw, machine washable.",                                        retailer: "Amazon", url: "#", image: "", emoji: "🛋️", badge: "",            featured: false },
  { id: "acc-backpack",   category: "Accessories", name: "Mini backpack (sample)",                 blurb: "School-ready backpack with padded straps.",                             retailer: "Amazon", url: "#", image: "", emoji: "🎒", badge: "",            featured: false },
  { id: "acc-pins",       category: "Accessories", name: "Enamel pin set (sample)",                blurb: "Hard-enamel pins for jackets, bags and pin boards.",                    retailer: "eBay",   url: "#", image: "", emoji: "📌", badge: "Staff pick",  featured: false },
  { id: "acc-case",       category: "Accessories", name: "Display case for figures (sample)",      blurb: "Acrylic case that keeps dust off your best pieces.",                    retailer: "Amazon", url: "#", image: "", emoji: "🗃️", badge: "",            featured: false }
];

window.CATEGORIES = [
  { name: "Plush",        emoji: "🧸", note: "Minis to jumbos" },
  { name: "Figures",      emoji: "🗿", note: "Toys to statues" },
  { name: "Apparel",      emoji: "👕", note: "Tees, hoodies, hats" },
  { name: "Home & Decor", emoji: "💡", note: "Lamps, throws, more" },
  { name: "Accessories",  emoji: "🎒", note: "Bags, pins, cases" }
];
