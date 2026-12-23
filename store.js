/* ==========================================================================
   C-PRINT — Local Storage Catalog & Quote Cart Store
   Powers Home, Products, Quick View, Quote Drawer, and Admin Item Manager
   ========================================================================== */

(function () {
  const CATALOG_KEY = 'cprint_catalog_v1';
  const CART_KEY = 'cprint_quote_cart_v1';
  const DOCS_KEY = 'cprint_documents_v1';
  const AUTH_PASS_KEY = 'cprint_admin_pass_v1';
  const AUTH_SESSION_KEY = 'cprint_admin_auth_v1';

  const COMPANY_INFO = {
    name: 'C-PRINT',
    legalName: 'C PRINT PVT LTD',
    tagline: 'Complete Printing Solutions',
    subTagline: 'Smart Solutions. Reliable Service. Better Printing.',
    phone: '076 083 9977',
    phoneIntl: '+94 76 083 9977',
    whatsappUrl: 'https://wa.me/94760839977',
    email: 'grpc.print@gmail.com',
    address: '101/4, Prathibimbarama Rd, Kalubowila, Dehiwala',
    shortAddress: 'Dehiwala, Kalubowila.'
  };

  const CATEGORY_META = {
    'new-printers': {
      label: 'New Printers',
      short: 'Printers',
      defaultImage: 'assets/images/cat-new-printers.jpg'
    },
    'printer-parts': {
      label: 'Printer Parts',
      short: 'Parts',
      defaultImage: 'assets/images/cat-printer-parts.jpg'
    },
    'rental-printers': {
      label: 'Rental Printers',
      short: 'Rentals',
      defaultImage: 'assets/images/prod-laser-printer.jpg'
    },
    'printer-accessories': {
      label: 'Printer Accessories',
      short: 'Accessories',
      defaultImage: 'assets/images/cat-accessories.jpg'
    }
  };

  const PRESET_IMAGES = [
    { label: 'Hero 3D Unit', path: 'assets/images/hero-printer.jpg' },
    { label: 'EcoTank Printer', path: 'assets/images/cat-new-printers.jpg' },
    { label: 'Laser Printer', path: 'assets/images/prod-laser-printer.jpg' },
    { label: 'Wide Plotter', path: 'assets/images/prod-plotter.jpg' },
    { label: 'Printer Parts', path: 'assets/images/cat-printer-parts.jpg' },
    { label: 'Accessories', path: 'assets/images/cat-accessories.jpg' }
  ];

  const DEFAULT_PRODUCTS = [
    {
      id: 'cp-101',
      name: 'Epson EcoTank L3250 Wi-Fi All-in-One Ink Tank',
      category: 'new-printers',
      brand: 'Epson',
      price: 68500,
      comparePrice: 74900,
      unit: '',
      badge: 'Best Seller',
      status: 'In Stock',
      featured: true,
      image: 'assets/images/cat-new-printers.jpg',
      description: 'Ultra-low-cost wireless color multifunction ink tank printer engineered for home offices, schools, and growing small businesses with borderless photo printing.',
      specs: [
        'Print, Scan & Copy (Wi-Fi Direct)',
        'Up to 4,500 black / 7,500 color pages per refill',
        'Heat-Free Micro Piezo printhead',
        '1-Year C-PRINT Hardware Warranty'
      ]
    },
    {
      id: 'cp-102',
      name: 'Canon PIXMA G3010 Wireless Ink Tank Printer',
      category: 'new-printers',
      brand: 'Canon',
      price: 59900,
      comparePrice: 66000,
      unit: '',
      badge: 'New Arrival',
      status: 'In Stock',
      featured: true,
      image: 'assets/images/hero-printer.jpg',
      description: 'Integrated high-yield refillable ink tank printer offering crisp text documents, vibrant borderless prints, and effortless mobile app printing.',
      specs: [
        'Functions: Print / Scan / Copy',
        'Built-in Wi-Fi & 1.2" LCD status display',
        'Page yield up to 7,000 color pages',
        'Spill-resistant ink bottle system'
      ]
    },
    {
      id: 'cp-103',
      name: 'HP LaserJet Pro M404dn Monochrome Laser',
      category: 'new-printers',
      brand: 'HP',
      price: 112000,
      comparePrice: 124500,
      unit: '',
      badge: 'Office Pro',
      status: 'In Stock',
      featured: true,
      image: 'assets/images/prod-laser-printer.jpg',
      description: 'High-speed workgroup monochrome laser printer with automatic two-sided printing, Gigabit Ethernet, and built-in enterprise security safeguards.',
      specs: [
        'Print speed up to 40 ppm (A4)',
        'Automatic Duplex (2-sided) printing',
        '350-sheet standard input capacity',
        'Gigabit Ethernet & USB 2.0'
      ]
    },
    {
      id: 'cp-104',
      name: 'Canon imagePROGRAF Wide-Format A1 Plotter',
      category: 'new-printers',
      brand: 'Canon',
      price: 385000,
      comparePrice: 0,
      unit: '',
      badge: 'CAD Studio',
      status: 'Pre-Order',
      featured: true,
      image: 'assets/images/prod-plotter.jpg',
      description: 'Precision 24-inch wide-format inkjet plotter tailored for architectural CAD drawings, engineering blueprints, posters, and high-resolution studio presentations.',
      specs: [
        '24-inch (A1) roll & cut-sheet feed',
        '5-color pigment ink for razor-sharp lines',
        'Sub-millimeter line accuracy (±0.1%)',
        'Includes matte black floor stand'
      ]
    },
    {
      id: 'cp-201',
      name: 'Enterprise Color MFP A3 — Monthly Rental Plan',
      category: 'rental-printers',
      brand: 'Ricoh / Kyocera',
      price: 22500,
      comparePrice: 0,
      unit: '/ month',
      badge: 'Popular Rental',
      status: 'Available for Rent',
      featured: true,
      image: 'assets/images/cat-rental-printers.jpg',
      description: 'Zero-capital-expenditure floor-standing A3 color multifunction printer rental. Ideal for corporate offices, law firms, and agencies needing predictable monthly print costs.',
      specs: [
        '35 ppm A4 / A3 Color & Mono Print/Scan/Copy',
        'Free toner, drums & preventative maintenance',
        '4-hour on-site technician SLA (Colombo)',
        'Backup replacement machine guaranteed'
      ]
    },
    {
      id: 'cp-202',
      name: 'Compact Office Laser Fleet Rental — Starter',
      category: 'rental-printers',
      brand: 'Brother / HP',
      price: 9800,
      comparePrice: 0,
      unit: '/ month',
      badge: 'Flexible Term',
      status: 'Available for Rent',
      featured: false,
      image: 'assets/images/prod-laser-printer.jpg',
      description: 'Affordable desktop network laser printer rental for startups, clinics, and event desks with flexible 3, 6, or 12-month agreements.',
      specs: [
        'Up to 3,000 mono prints included monthly',
        'Automatic duplex & Wi-Fi / LAN networking',
        'All service & wear-part costs covered',
        'Instant upgrade as your team grows'
      ]
    },
    {
      id: 'cp-301',
      name: 'OEM Precision Printhead Assembly (Series L / G)',
      category: 'printer-parts',
      brand: 'C-PRINT OEM',
      price: 26500,
      comparePrice: 29900,
      unit: '',
      badge: 'Genuine Part',
      status: 'In Stock',
      featured: true,
      image: 'assets/images/cat-printer-parts.jpg',
      description: 'Factory-tested replacement Micro Piezo and thermal printhead assemblies to restore crisp nozzle output and eliminate banding or missing color channels.',
      specs: [
        'Compatible with leading Epson & Canon tank series',
        'Individually pressure & nozzle-tested',
        'Anti-static protective packaging',
        'Installation available at C-PRINT workshop'
      ]
    },
    {
      id: 'cp-302',
      name: 'Laser Fuser Roller & Imaging Drum Kit',
      category: 'printer-parts',
      brand: 'C-PRINT ProParts',
      price: 18900,
      comparePrice: 0,
      unit: '',
      badge: 'Tech Grade',
      status: 'In Stock',
      featured: false,
      image: 'assets/images/cat-printer-parts.jpg',
      description: 'Durable high-temperature fuser unit and OPC imaging drum kit engineered to solve smudging, ghosting, paper curls, and jam errors on heavy-duty laser printers.',
      specs: [
        'Rated for up to 50,000 impressions',
        'Precision ceramic heating element & sleeve',
        'Direct drop-in replacement hardware',
        '90-day replacement guarantee'
      ]
    },
    {
      id: 'cp-303',
      name: 'Paper Feed Pickup Roller & Separation Pad Set',
      category: 'printer-parts',
      brand: 'Universal OEM',
      price: 4200,
      comparePrice: 0,
      unit: '',
      badge: 'Fast Moving',
      status: 'In Stock',
      featured: false,
      image: 'assets/images/cat-printer-parts.jpg',
      description: 'High-grip rubber pickup rollers and friction separation pads to stop multi-sheet misfeeds and frustrating paper jam alerts.',
      specs: [
        'High-friction wear-resistant compound',
        'Fits common HP, Canon, Epson & Brother trays',
        'Complete kit with spring & clip',
        'Same-day dispatch available'
      ]
    },
    {
      id: 'cp-401',
      name: '4-Color High-Yield Dye Ink Refill Bottle Set (CMYK)',
      category: 'printer-accessories',
      brand: 'C-PRINT Ink',
      price: 6800,
      comparePrice: 7800,
      unit: '',
      badge: 'Value Pack',
      status: 'In Stock',
      featured: true,
      image: 'assets/images/cat-accessories.jpg',
      description: 'Vibrant UV-resistant Cyan, Magenta, Yellow, and deep pigment-balanced Black refill ink bottles formulated to protect printheads from clogging.',
      specs: [
        '4 × 70 ml / 100 ml spill-free nozzle bottles',
        'True-tone deep black & vivid color gamut',
        'Safe for continuous ink tank printers',
        'Vacuum-sealed for extended shelf life'
      ]
    },
    {
      id: 'cp-402',
      name: 'Premium High-Yield Black Toner Cartridge',
      category: 'printer-accessories',
      brand: 'C-PRINT Select',
      price: 8900,
      comparePrice: 0,
      unit: '',
      badge: 'Sharp Black',
      status: 'In Stock',
      featured: true,
      image: 'assets/images/cat-accessories.jpg',
      description: 'ISO-certified high-yield monochrome laser toner cartridge with fresh smart chip delivering dark, crisp typography and uniform page density.',
      specs: [
        'Yield: up to 3,100 pages (5% coverage)',
        'Plug-and-print smart recognition chip',
        'Low-dust eco-sealed cartridge body',
        'Available for HP, Canon & Brother models'
      ]
    },
    {
      id: 'cp-403',
      name: 'Glossy Photo Paper A4 (230 GSM) + Braided USB Cable',
      category: 'printer-accessories',
      brand: 'C-PRINT Essentials',
      price: 3450,
      comparePrice: 0,
      unit: '',
      badge: 'Bundle',
      status: 'Low Stock',
      featured: false,
      image: 'assets/images/cat-accessories.jpg',
      description: 'Instant-dry cast-coated glossy photo paper pack (50 sheets) paired with a shielded 2m high-speed braided USB 2.0 printer data cable.',
      specs: [
        '50 Sheets A4 Heavyweight 230 GSM',
        'Smudge-proof instant-dry coating',
        '2m shielded gold-plated USB-A to USB-B cable',
        'Ideal for studio proofs & brochures'
      ]
    }
  ];

  function loadProducts() {
    try {
      const raw = localStorage.getItem(CATALOG_KEY);
      if (!raw) {
        localStorage.setItem(CATALOG_KEY, JSON.stringify(DEFAULT_PRODUCTS));
        return DEFAULT_PRODUCTS.slice();
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : DEFAULT_PRODUCTS.slice();
    } catch (e) {
      return DEFAULT_PRODUCTS.slice();
    }
  }

  function saveProducts(products) {
    try {
      localStorage.setItem(CATALOG_KEY, JSON.stringify(products));
      window.dispatchEvent(new CustomEvent('cprint:catalog-updated', { detail: products }));
      return true;
    } catch (e) {
      console.error('Failed to save catalog:', e);
      return false;
    }
  }

  function addProduct(item) {
    const products = loadProducts();
    const newItem = {
      id: 'cp-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 5),
      name: String(item.name || '').trim(),
      category: CATEGORY_META[item.category] ? item.category : 'new-printers',
      brand: String(item.brand || 'C-PRINT').trim(),
      price: Math.max(0, Number(item.price) || 0),
      comparePrice: Math.max(0, Number(item.comparePrice) || 0),
      unit: String(item.unit || '').trim(),
      badge: String(item.badge || '').trim(),
      status: String(item.status || 'In Stock').trim(),
      featured: Boolean(item.featured),
      image: String(item.image || '').trim() || CATEGORY_META[item.category]?.defaultImage || PRESET_IMAGES[0].path,
      description: String(item.description || '').trim(),
      specs: Array.isArray(item.specs)
        ? item.specs.map(s => String(s).trim()).filter(Boolean)
        : String(item.specs || '').split('\n').map(s => s.trim()).filter(Boolean)
    };
    products.unshift(newItem);
    saveProducts(products);
    return newItem;
  }

  function updateProduct(id, patch) {
    const products = loadProducts();
    const idx = products.findIndex(p => p.id === id);
    if (idx === -1) return null;
    const prev = products[idx];
    const nextCategory = CATEGORY_META[patch.category] ? patch.category : prev.category;
    products[idx] = {
      ...prev,
      ...patch,
      category: nextCategory,
      price: Math.max(0, Number(patch.price ?? prev.price) || 0),
      comparePrice: Math.max(0, Number(patch.comparePrice ?? prev.comparePrice) || 0),
      specs: Array.isArray(patch.specs)
        ? patch.specs.map(s => String(s).trim()).filter(Boolean)
        : typeof patch.specs === 'string'
          ? patch.specs.split('\n').map(s => s.trim()).filter(Boolean)
          : prev.specs
    };
    saveProducts(products);
    return products[idx];
  }

  function deleteProduct(id) {
    const products = loadProducts().filter(p => p.id !== id);
    saveProducts(products);
    // Remove from cart if present
    const cart = loadCart().filter(c => c.id !== id);
    saveCart(cart);
  }

  function resetProducts() {
    saveProducts(DEFAULT_PRODUCTS.slice());
    return DEFAULT_PRODUCTS.slice();
  }

  function importProducts(jsonList) {
    if (!Array.isArray(jsonList)) throw new Error('JSON must be an array of products.');
    const cleaned = jsonList.map((item, i) => ({
      id: item.id || ('cp-imp-' + Date.now().toString(36) + '-' + i),
      name: String(item.name || 'Untitled Item').trim(),
      category: CATEGORY_META[item.category] ? item.category : 'new-printers',
      brand: String(item.brand || 'C-PRINT').trim(),
      price: Math.max(0, Number(item.price) || 0),
      comparePrice: Math.max(0, Number(item.comparePrice) || 0),
      unit: String(item.unit || '').trim(),
      badge: String(item.badge || '').trim(),
      status: String(item.status || 'In Stock').trim(),
      featured: Boolean(item.featured),
      image: String(item.image || CATEGORY_META['new-printers'].defaultImage).trim(),
      description: String(item.description || '').trim(),
      specs: Array.isArray(item.specs) ? item.specs.map(String) : []
    }));
    saveProducts(cleaned);
    return cleaned;
  }

  /* Quote / Inquiry Cart */
  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('cprint:cart-updated', { detail: cart }));
  }

  function addToCart(productId, qty = 1) {
    const product = loadProducts().find(p => p.id === productId);
    if (!product) return;
    const cart = loadCart();
    const existing = cart.find(c => c.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: product.id, qty });
    }
    saveCart(cart);
    return product;
  }

  function updateCartQty(productId, delta) {
    const cart = loadCart();
    const idx = cart.findIndex(c => c.id === productId);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart(cart);
  }

  function removeFromCart(productId) {
    saveCart(loadCart().filter(c => c.id !== productId));
  }

  function clearCart() {
    saveCart([]);
  }

  function formatPrice(value) {
    const n = Number(value) || 0;
    return 'LKR ' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  function formatRs(value) {
    const n = Number(value) || 0;
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  /* Admin Access Control (Owner passcode, client-side) */
  function getAdminPass() {
    return localStorage.getItem(AUTH_PASS_KEY) || '1234';
  }

  function setAdminPass(nextPass) {
    const cleaned = String(nextPass || '').trim();
    if (cleaned.length < 4) throw new Error('Passcode must be at least 4 characters.');
    localStorage.setItem(AUTH_PASS_KEY, cleaned);
  }

  function isAdminAuthenticated() {
    return sessionStorage.getItem(AUTH_SESSION_KEY) === '1' || localStorage.getItem(AUTH_SESSION_KEY) === '1';
  }

  function loginAdmin(pass, remember = true) {
    if (String(pass || '') === getAdminPass()) {
      if (remember) localStorage.setItem(AUTH_SESSION_KEY, '1');
      else sessionStorage.setItem(AUTH_SESSION_KEY, '1');
      window.dispatchEvent(new CustomEvent('cprint:auth-changed', { detail: { authenticated: true } }));
      return true;
    }
    return false;
  }

  function logoutAdmin() {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    localStorage.removeItem(AUTH_SESSION_KEY);
    window.dispatchEvent(new CustomEvent('cprint:auth-changed', { detail: { authenticated: false } }));
  }

  /* Saved Quotations & Invoices */
  function loadDocs() {
    try {
      const raw = localStorage.getItem(DOCS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveDoc(doc) {
    const docs = loadDocs();
    const record = {
      ...doc,
      savedId: doc.savedId || ('doc-' + Date.now().toString(36)),
      savedAt: new Date().toISOString()
    };
    const idx = docs.findIndex(d => d.savedId === record.savedId);
    if (idx >= 0) docs[idx] = record;
    else docs.unshift(record);
    localStorage.setItem(DOCS_KEY, JSON.stringify(docs.slice(0, 40)));
    return record;
  }

  function deleteDoc(savedId) {
    const docs = loadDocs().filter(d => d.savedId !== savedId);
    localStorage.setItem(DOCS_KEY, JSON.stringify(docs));
  }

  window.CPrintStore = {
    COMPANY_INFO,
    CATEGORY_META,
    PRESET_IMAGES,
    DEFAULT_PRODUCTS,
    loadProducts,
    saveProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProducts,
    importProducts,
    loadCart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    formatPrice,
    formatRs,
    getAdminPass,
    setAdminPass,
    isAdminAuthenticated,
    loginAdmin,
    logoutAdmin,
    loadDocs,
    saveDoc,
    deleteDoc
  };
})();
