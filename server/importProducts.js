const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const products = [
  // ===================== FASHION =====================
  { id: 1, name: "Men's Cotton T-Shirt", brand: "Nike", category: "fashion", price: 499, rating: 4.5, stock: true, description: "Premium cotton round neck t-shirt.", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
  { id: 2, name: "Women's Floral Dress", brand: "Zara", category: "fashion", price: 1499, rating: 4.7, stock: true, description: "Elegant floral dress for casual wear.", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500" },
  { id: 3, name: "Denim Jacket", brand: "Levi's", category: "fashion", price: 2499, rating: 4.6, stock: true, description: "Classic blue denim jacket.", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500" },
  { id: 4, name: "Men's Hoodie", brand: "Puma", category: "fashion", price: 1799, rating: 4.4, stock: true, description: "Soft fleece winter hoodie.", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500" },
  { id: 5, name: "Women's Kurti", brand: "Biba", category: "fashion", price: 999, rating: 4.3, stock: true, description: "Traditional cotton printed kurti.", image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=500" },
  { id: 6, name: "Casual Jeans", brand: "Wrangler", category: "fashion", price: 1399, rating: 4.5, stock: true, description: "Slim fit stretch jeans.", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500" },
  { id: 7, name: "Formal Shirt", brand: "Louis Philippe", category: "fashion", price: 1199, rating: 4.4, stock: true, description: "Premium office wear shirt.", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500" },
  { id: 8, name: "Women's Top", brand: "H&M", category: "fashion", price: 799, rating: 4.2, stock: true, description: "Comfortable everyday top.", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500" },

  // ===================== SHOES =====================
  { id: 9, name: "Nike Air Max", brand: "Nike", category: "shoes", price: 4999, rating: 4.8, stock: true, description: "Lightweight running shoes.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { id: 10, name: "Adidas Ultraboost", brand: "Adidas", category: "shoes", price: 6999, rating: 4.9, stock: true, description: "Premium sports shoes.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500" },
  { id: 11, name: "Puma Sneakers", brand: "Puma", category: "shoes", price: 3299, rating: 4.6, stock: true, description: "Comfortable casual sneakers.", image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=500" },
  { id: 12, name: "Woodland Boots", brand: "Woodland", category: "shoes", price: 5599, rating: 4.7, stock: true, description: "Durable leather boots.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500" },
  { id: 13, name: "Campus Running Shoes", brand: "Campus", category: "shoes", price: 2499, rating: 4.3, stock: true, description: "Daily running shoes.", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500" },
  { id: 14, name: "Red Tape Shoes", brand: "Red Tape", category: "shoes", price: 2999, rating: 4.5, stock: true, description: "Stylish casual shoes.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=500" },
  { id: 15, name: "Skechers Walking Shoes", brand: "Skechers", category: "shoes", price: 4599, rating: 4.8, stock: true, description: "Memory foam comfort.", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500" },
  { id: 16, name: "Reebok Sports Shoes", brand: "Reebok", category: "shoes", price: 3799, rating: 4.4, stock: true, description: "Perfect for gym workouts.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500" },

  // ===================== MOBILES =====================
  { id: 17, name: "iPhone 16", brand: "Apple", category: "mobiles", price: 79999, rating: 4.9, stock: true, description: "Latest Apple flagship smartphone.", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
  { id: 18, name: "Samsung Galaxy S25", brand: "Samsung", category: "mobiles", price: 74999, rating: 4.8, stock: true, description: "Powerful Android flagship.", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500" },
  { id: 19, name: "OnePlus 13", brand: "OnePlus", category: "mobiles", price: 59999, rating: 4.7, stock: true, description: "Fast and smooth performance.", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500" },
  { id: 20, name: "Google Pixel 9", brand: "Google", category: "mobiles", price: 68999, rating: 4.8, stock: true, description: "Excellent AI camera phone.", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500" },
  { id: 21, name: "Xiaomi 15", brand: "Xiaomi", category: "mobiles", price: 42999, rating: 4.5, stock: true, description: "High performance flagship.", image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500" },
  { id: 22, name: "Nothing Phone (3)", brand: "Nothing", category: "mobiles", price: 44999, rating: 4.6, stock: true, description: "Unique transparent design.", image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500" },
  { id: 23, name: "Realme GT", brand: "Realme", category: "mobiles", price: 32999, rating: 4.4, stock: true, description: "Gaming smartphone.", image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=500" },
  { id: 24, name: "Vivo X200", brand: "Vivo", category: "mobiles", price: 38999, rating: 4.5, stock: true, description: "Professional camera smartphone.", image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500" },

  // ===================== LAPTOPS =====================
  { id: 25, name: "Apple MacBook Air M4", brand: "Apple", category: "laptops", price: 99999, rating: 4.9, stock: true, description: "13-inch Retina display with Apple M4 chip and all-day battery.", image: "https://i.pinimg.com/736x/34/ff/a7/34ffa7bb875bc8a39cab79057b0229c2.jpg" },
  { id: 26, name: "Dell XPS 13", brand: "Dell", category: "laptops", price: 114999, rating: 4.8, stock: true, description: "Premium ultrabook with Intel Core Ultra processor.", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
  { id: 27, name: "HP Pavilion 15", brand: "HP", category: "laptops", price: 64999, rating: 4.6, stock: true, description: "15.6-inch Full HD laptop for work and entertainment.", image: "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?w=500" },
  { id: 28, name: "Lenovo IdeaPad Slim 5", brand: "Lenovo", category: "laptops", price: 58999, rating: 4.7, stock: true, description: "Slim and lightweight laptop with Ryzen processor.", image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500" },
  { id: 29, name: "ASUS ROG Strix G16", brand: "ASUS", category: "laptops", price: 124999, rating: 4.9, stock: true, description: "Gaming laptop with RTX graphics and 165Hz display.", image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500" },
  { id: 30, name: "Acer Aspire 7", brand: "Acer", category: "laptops", price: 56999, rating: 4.5, stock: true, description: "Powerful laptop for students and professionals.", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500" },
  { id: 31, name: "MSI Thin 15", brand: "MSI", category: "laptops", price: 72999, rating: 4.6, stock: true, description: "Gaming laptop with high-speed performance.", image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500" },
  { id: 32, name: "Samsung Galaxy Book 5", brand: "Samsung", category: "laptops", price: 84999, rating: 4.7, stock: true, description: "Premium Galaxy ecosystem laptop with AMOLED display.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500" },

  // ===================== WATCHES =====================
  { id: 33, name: "Apple Watch Series 10", brand: "Apple", category: "watches", price: 45999, rating: 4.9, stock: true, description: "Advanced smartwatch with fitness tracking.", image: "https://i.pinimg.com/736x/87/54/15/875415d35f736285ec9add220255dea5.jpg" },
  { id: 34, name: "Samsung Galaxy Watch Ultra", brand: "Samsung", category: "watches", price: 39999, rating: 4.8, stock: true, description: "Premium smartwatch with AMOLED display.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 35, name: "Noise ColorFit Pro 6", brand: "Noise", category: "watches", price: 3999, rating: 4.4, stock: true, description: "Affordable smartwatch with Bluetooth calling.", image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500" },
  { id: 36, name: "boAt Wave Sigma", brand: "boAt", category: "watches", price: 2499, rating: 4.3, stock: true, description: "Stylish smartwatch with health monitoring.", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500" },
  { id: 37, name: "Fire-Boltt Ninja Call", brand: "Fire-Boltt", category: "watches", price: 1999, rating: 4.2, stock: true, description: "Bluetooth calling smartwatch with HD display.", image: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=500" },
  { id: 38, name: "Titan Neo Analog Watch", brand: "Titan", category: "watches", price: 5499, rating: 4.7, stock: true, description: "Elegant analog watch for everyday wear.", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500" },
  { id: 39, name: "Fastrack Reflex Smartwatch", brand: "Fastrack", category: "watches", price: 3499, rating: 4.3, stock: true, description: "Youthful smartwatch with fitness features.", image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=500" },
  { id: 40, name: "Casio G-Shock GA-2100", brand: "Casio", category: "watches", price: 8999, rating: 4.8, stock: true, description: "Shock-resistant watch with iconic design.", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500" },

  // ===================== ELECTRONICS =====================
  { id: 41, name: "Sony WH-1000XM5 Headphones", brand: "Sony", category: "electronics", price: 29999, rating: 4.9, stock: true, description: "Industry-leading noise cancellation wireless headphones.", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 42, name: "JBL Flip 6 Bluetooth Speaker", brand: "JBL", category: "electronics", price: 9999, rating: 4.8, stock: true, description: "Portable waterproof Bluetooth speaker with powerful bass.", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500" },
  { id: 43, name: "Canon EOS R50 Camera", brand: "Canon", category: "electronics", price: 72999, rating: 4.8, stock: true, description: "Mirrorless camera with 24.2MP sensor and 4K video.", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500" },
  { id: 44, name: "Apple AirPods Pro (2nd Gen)", brand: "Apple", category: "electronics", price: 24999, rating: 4.9, stock: true, description: "Active Noise Cancellation with Spatial Audio.", image: "https://i.pinimg.com/1200x/88/c7/62/88c762b2106e11db90894f4dba4039e8.jpg" },
  { id: 45, name: "Logitech MX Master 3S Mouse", brand: "Logitech", category: "electronics", price: 9995, rating: 4.8, stock: true, description: "Premium wireless productivity mouse.", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500" },
  { id: 46, name: "Samsung 32-inch Smart Monitor", brand: "Samsung", category: "electronics", price: 22999, rating: 4.7, stock: true, description: "Full HD smart monitor with built-in streaming apps.", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500" },
  { id: 47, name: "Amazon Echo Dot (5th Gen)", brand: "Amazon", category: "electronics", price: 5499, rating: 4.6, stock: true, description: "Smart speaker with Alexa voice assistant.", image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=500" },
  { id: 48, name: "SanDisk 1TB Portable SSD", brand: "SanDisk", category: "electronics", price: 8999, rating: 4.8, stock: true, description: "High-speed USB-C portable solid state drive.", image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500" },

  // ===================== BEAUTY =====================
  { id: 49, name: "Lakme Absolute Foundation", brand: "Lakme", category: "beauty", price: 799, rating: 4.6, stock: true, description: "Long-lasting liquid foundation with natural finish.", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500" },
  { id: 50, name: "Maybelline Sky High Mascara", brand: "Maybelline", category: "beauty", price: 699, rating: 4.8, stock: true, description: "Volumizing waterproof mascara.", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500" },
  { id: 51, name: "L'Oréal Paris Shampoo", brand: "L'Oréal", category: "beauty", price: 499, rating: 4.5, stock: true, description: "Hair fall repair shampoo for healthy hair.", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500" },
  { id: 52, name: "Minimalist Vitamin C Serum", brand: "Minimalist", category: "beauty", price: 649, rating: 4.7, stock: true, description: "Brightens skin and reduces pigmentation.", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500" },
  { id: 53, name: "Nivea Soft Moisturizer", brand: "Nivea", category: "beauty", price: 299, rating: 4.6, stock: true, description: "Light moisturizing cream for soft skin.", image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=500" },
  { id: 54, name: "Mamaearth Face Wash", brand: "Mamaearth", category: "beauty", price: 349, rating: 4.5, stock: true, description: "Gentle face wash with Vitamin C.", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500" },
  { id: 55, name: "MAC Matte Lipstick", brand: "MAC", category: "beauty", price: 1950, rating: 4.9, stock: true, description: "Premium matte lipstick with rich color.", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500" },
  { id: 56, name: "The Body Shop Body Butter", brand: "The Body Shop", category: "beauty", price: 1299, rating: 4.8, stock: true, description: "Deep moisturizing body butter.", image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500" },

  // ===================== BAGS =====================
  { id: 57, name: "Wildcraft Backpack", brand: "Wildcraft", category: "bags", price: 1499, rating: 4.6, stock: true, description: "Water-resistant backpack for daily use.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
  { id: 58, name: "American Tourister Travel Bag", brand: "American Tourister", category: "bags", price: 2999, rating: 4.7, stock: true, description: "Durable travel duffle bag.", image: "https://i.pinimg.com/1200x/9b/3b/0c/9b3b0c243afb3e3489eb76e7a0e30d99.jpg" },
  { id: 59, name: "Skybags College Backpack", brand: "Skybags", category: "bags", price: 1699, rating: 4.5, stock: true, description: "Spacious backpack for students.", image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=500" },
  { id: 60, name: "Lavie Women's Handbag", brand: "Lavie", category: "bags", price: 2199, rating: 4.7, stock: true, description: "Stylish handbag for women.", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
  { id: 61, name: "Safari Laptop Bag", brand: "Safari", category: "bags", price: 1899, rating: 4.5, stock: true, description: "15.6-inch laptop backpack with USB charging port.", image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=500" },
  { id: 62, name: "Puma Gym Bag", brand: "Puma", category: "bags", price: 1499, rating: 4.4, stock: true, description: "Sports gym duffle bag.", image: "https://i.pinimg.com/1200x/22/d4/d4/22d4d4d4e803bff1954e9bc12c9cc509.jpg" },
  { id: 63, name: "Tommy Hilfiger Bag", brand: "Tommy Hilfiger", category: "bags", price: 4999, rating: 4.8, stock: true, description: "Premium shoulder bag with elegant finish.", image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=500" },
  { id: 64, name: "VIP Trolley Suitcase", brand: "VIP", category: "bags", price: 5999, rating: 4.7, stock: true, description: "Hard-shell trolley luggage with wheels.", image: "https://i.pinimg.com/1200x/50/bd/ed/50bded834d7b9c44c24d488c5fc6b2c0.jpg" },

  // ===================== HOME =====================
  { id: 65, name: "Modern Wooden Coffee Table", brand: "IKEA", category: "home", price: 5999, rating: 4.6, stock: true, description: "Elegant wooden coffee table for your living room.", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500" },
  { id: 66, name: "Ergonomic Office Chair", brand: "Green Soul", category: "home", price: 8999, rating: 4.7, stock: true, description: "Comfortable office chair with lumbar support.", image: "https://i.pinimg.com/1200x/35/5a/99/355a998143a2c5ebe20663e2c12f6b2a.jpg" },
  { id: 67, name: "Ceramic Coffee Mug Set", brand: "Cello", category: "home", price: 599, rating: 4.5, stock: true, description: "Set of 6 premium ceramic coffee mugs.", image: "https://i.pinimg.com/1200x/0f/62/12/0f6212cfd376b2d6e628c91a24187668.jpg" },
  { id: 68, name: "LED Table Lamp", brand: "Philips", category: "home", price: 1499, rating: 4.6, stock: true, description: "Energy-efficient LED study table lamp.", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" },
  { id: 69, name: "Non-Stick Cookware Set", brand: "Prestige", category: "home", price: 3499, rating: 4.8, stock: true, description: "5-piece non-stick cookware set for everyday cooking.", image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500" },
  { id: 70, name: "Wall Clock", brand: "Ajanta", category: "home", price: 799, rating: 4.4, stock: true, description: "Modern silent wall clock for home décor.", image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500" },
  { id: 71, name: "Luxury Bed Sheet Set", brand: "Bombay Dyeing", category: "home", price: 1999, rating: 4.7, stock: true, description: "Soft cotton king-size bed sheet with pillow covers.", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500" },
  { id: 72, name: "Indoor Plant Pot Set", brand: "Ugaoo", category: "home", price: 1299, rating: 4.6, stock: true, description: "Decorative ceramic indoor plant pots (set of 3).", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500" },

  // ===================== BOOKS =====================
  { id: 73, name: "Atomic Habits", brand: "James Clear", category: "books", price: 599, rating: 4.9, stock: true, description: "Build good habits and break bad ones.", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500" },
  { id: 74, name: "Rich Dad Poor Dad", brand: "Robert Kiyosaki", category: "books", price: 450, rating: 4.8, stock: true, description: "A bestselling personal finance book.", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500" },
  { id: 75, name: "The Psychology of Money", brand: "Morgan Housel", category: "books", price: 550, rating: 4.9, stock: true, description: "Learn how money and behavior are connected.", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500" },
  { id: 76, name: "The Alchemist", brand: "Paulo Coelho", category: "books", price: 399, rating: 4.8, stock: true, description: "A timeless novel about dreams and destiny.", image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500" },
  { id: 77, name: "Think and Grow Rich", brand: "Napoleon Hill", category: "books", price: 499, rating: 4.7, stock: true, description: "Classic success and motivation book.", image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=500" },
  { id: 78, name: "Deep Work", brand: "Cal Newport", category: "books", price: 699, rating: 4.8, stock: true, description: "Improve productivity through focused work.", image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500" },
  { id: 79, name: "Ikigai", brand: "Francesc Miralles", category: "books", price: 499, rating: 4.7, stock: true, description: "Discover the Japanese secret to a long life.", image: "https://images.unsplash.com/photo-1526243741027-444d633d7365?w=500" },
  { id: 80, name: "Can't Hurt Me", brand: "David Goggins", category: "books", price: 799, rating: 4.9, stock: true, description: "A powerful story of resilience and mental strength.", image: "https://images.unsplash.com/photo-1511108690759-009324a90311?w=500" },

  // ===================== TOYS =====================
  { id: 81, name: "LEGO Classic Building Blocks", brand: "LEGO", category: "toys", price: 2499, rating: 4.9, stock: true, description: "Creative building blocks for kids.", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500" },
  { id: 82, name: "Remote Control Racing Car", brand: "Hot Wheels", category: "toys", price: 1999, rating: 4.7, stock: true, description: "Fast RC racing car with rechargeable battery.", image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=500" },
  { id: 83, name: "Barbie Dream Doll", brand: "Barbie", category: "toys", price: 1499, rating: 4.8, stock: true, description: "Classic Barbie doll with accessories.", image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=500" },
  { id: 84, name: "Teddy Bear", brand: "Funskool", category: "toys", price: 899, rating: 4.6, stock: true, description: "Soft plush teddy bear.", image: "https://i.pinimg.com/736x/e0/01/44/e0014442916f8d6dfb72d17eb87c276d.jpg" },
  { id: 85, name: "Magnetic Puzzle Set", brand: "Skillmatics", category: "toys", price: 999, rating: 4.7, stock: true, description: "Educational puzzle game for children.", image: "https://i.pinimg.com/736x/9f/e8/13/9fe813e0402048fbb25680c178d5da2b.jpg" },
  { id: 86, name: "Toy Kitchen Set", brand: "PlayGo", category: "toys", price: 2999, rating: 4.8, stock: true, description: "Complete pretend-play kitchen set.", image: "https://i.pinimg.com/1200x/7a/44/5e/7a445e885f87bb6faeaa8716e3ff0bfd.jpg" },
  { id: 87, name: "Nerf Elite Blaster", brand: "Nerf", category: "toys", price: 1799, rating: 4.7, stock: true, description: "Foam dart blaster for indoor fun.", image: "https://i.pinimg.com/1200x/34/1b/ef/341befb3593c7165fa3aed58030a2630.jpg" },
  { id: 88, name: "Wooden Train Set", brand: "Melissa & Doug", category: "toys", price: 2299, rating: 4.8, stock: true, description: "Classic wooden train set for kids.", image: "https://i.pinimg.com/736x/9b/c7/17/9bc71746203d7468c8d29735fee1d507.jpg" },

  // ===================== SPORTS =====================
  { id: 89, name: "Adidas Football", brand: "Adidas", category: "sports", price: 1299, rating: 4.8, stock: true, description: "Official size 5 football for training and matches.", image: "https://i.pinimg.com/736x/73/6e/d9/736ed979cc1ddfb38671834e0c3a56b1.jpg" },
  { id: 90, name: "Cosco Cricket Bat", brand: "Cosco", category: "sports", price: 2499, rating: 4.7, stock: true, description: "Premium English willow cricket bat.", image: "https://i.pinimg.com/736x/d8/27/11/d8271150f4f20662e214ca707910c116.jpg" },
  { id: 91, name: "Yonex Badminton Racket", brand: "Yonex", category: "sports", price: 1899, rating: 4.8, stock: true, description: "Lightweight badminton racket for professional play.", image: "https://i.pinimg.com/736x/06/24/15/0624158680405a938656e2c599b2e0ec.jpg" },
  { id: 92, name: "Nike Basketball", brand: "Nike", category: "sports", price: 1799, rating: 4.6, stock: true, description: "Indoor and outdoor basketball with superior grip.", image: "https://i.pinimg.com/736x/33/df/07/33df07ebcbde680c7881d5aee1021e6c.jpg" },
  { id: 93, name: "Yoga Mat", brand: "Boldfit", category: "sports", price: 999, rating: 4.7, stock: true, description: "Anti-slip yoga mat for workouts and meditation.", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500" },
  { id: 94, name: "Dumbbell Set (10kg)", brand: "Kore", category: "sports", price: 2999, rating: 4.8, stock: true, description: "Adjustable dumbbell set for strength training.", image: "https://i.pinimg.com/736x/5a/e8/d6/5ae8d6f157fe91f066e6dd058090cc65.jpg" },
  { id: 95, name: "Skipping Rope", brand: "Strauss", category: "sports", price: 399, rating: 4.5, stock: true, description: "Speed skipping rope for cardio workouts.", image: "https://i.pinimg.com/736x/a6/71/43/a67143d227b6f8f20a044237a74fb6b0.jpg" },
  { id: 96, name: "Sports Water Bottle", brand: "Milton", category: "sports", price: 499, rating: 4.6, stock: true, description: "Leak-proof BPA-free water bottle.", image: "https://i.pinimg.com/736x/7b/03/d4/7b03d45b630e1b70e9c102a85a514846.jpg" },
];

mongoose.connect(process.env.MONGO_URI)
.then(async () => {

    await Product.deleteMany();

    await Product.insertMany(products);

    console.log(`✅ ${products.length} Products Imported Successfully`);

    mongoose.connection.close();

})
.catch(err => console.log(err));