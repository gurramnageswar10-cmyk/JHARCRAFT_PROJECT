import React, { useState, useEffect } from 'react';

// Translations in English and Hindi
const translations = {
  en: { 
    home: "Home", categories: "Categories", artisans: "Artisans", government: "Government", support: "Support", 
    title: "Local Art to Global Market", subtitle: "Discover handcrafted products made with love by rural artisans.", 
    shop: "Shop Now", meet: "Meet Artisans", profile: "Profile", search: "Search", searchPlaceholder: "Search...",
    newsletter: "Newsletter", subscribe: "Subscribe", subscribeSub: "Subscribe for updates, offers & new arrivals.",
    downloadApp: "Download App", getItOn: "Get it on", downloadOn: "Download on the", scanToDownload: "Scan to download Jharcraft App",
    shopTitle: "Shop", allCategories: "All Categories", handicrafts: "Handicrafts", handloom: "Handloom", tribalCrafts: "Tribal Crafts", shgProducts: "SHG Products", ruralEnterprise: "Rural Enterprise", newArrivals: "New Arrivals", bestSellers: "Best Sellers", giProducts: "GI Tagged Products", giftCards: "Gift Cards",
    artisanTitle: "Artisans", directory: "Artisan Directory", shgDirectory: "SHG Directory", giArtisans: "GI Tagged Artisans", districts: "Districts", craftStories: "Craft Stories", successStories: "Success Stories", becomeArtisan: "Become an Artisan",
    customerService: "Customer Service", helpCenter: "Help Center", shipping: "Shipping & Delivery", returns: "Returns & Refunds", cancellation: "Cancellation Policy", trackOrder: "Track Your Order", paymentOptions: "Payment Options", bulkOrders: "Bulk Orders", contactUs: "Contact Us",
    aboutTitle: "About", aboutUs: "About Us", initiative: "Government Initiative", vision: "Vision & Mission", terms: "Terms & Conditions", privacy: "Privacy Policy", refundPolicy: "Refund Policy", cookiePolicy: "Cookie Policy", sitemap: "Sitemap",
    getInTouch: "Get In Touch", address: "Industries Department, Government of Jharkhand, Ranchi - 834001", tollFree: "Toll Free", monSat: "Mon - Sat: 9:00 AM - 6:00 PM",
    features: { verified: "Verified Artisans", verifiedSub: "100% verified & trusted sellers", gi: "GI Tagged Products", giSub: "Authentic & certified crafts", delivery: "Secure Delivery", deliverySub: "Safe & on-time delivery", secure: "Secure Payments", secureSub: "100% safe & secure", support: "24x7 Support", supportSub: "We're here to help" },
    rights: "© 2026 Jharcraft Global Mart. All rights reserved.", govInit: "A Government of Jharkhand Initiative", dept: "Industries Department, Government of Jharkhand",
    safe: "Safe", secureLabel: "Secure", official: "Official"
  },
  hi: { 
    home: "होम", categories: "श्रेणियाँ", artisans: "कारीगर", government: "सरकार", support: "सहायता", 
    title: "स्थानीय कला से वैश्विक बाजार", subtitle: "ग्रामीण कारीगरों द्वारा प्यार से बनाए गए हस्तनिर्मित उत्पादों की खोज करें।", 
    shop: "अभी खरीदें", meet: "कारीगरों से मिलें", profile: "प्रोफ़ाइल", search: "खोजें", searchPlaceholder: "खोजें...",
    newsletter: "न्यूज़लेटर", subscribe: "सदस्यता लें", subscribeSub: "अपडेट, ऑफ़र और नए उत्पादों के लिए सदस्यता लें।",
    downloadApp: "ऐप डाउनलोड करें", getItOn: "गूगल प्ले", downloadOn: "ऐप स्टोर", scanToDownload: "झारक्राफ्ट ऐप डाउनलोड करने के लिए स्कैन करें",
    shopTitle: "शॉप", allCategories: "सभी श्रेणियाँ", handicrafts: "हस्तशिल्प", handloom: "हथकरघा", tribalCrafts: "आदिवासी शिल्प", shgProducts: "एसएचजी उत्पाद", ruralEnterprise: "ग्रामीण उद्यम", newArrivals: "नए उत्पाद", bestSellers: "बेस्ट सेलर्स", giProducts: "जीआई टैग वाले उत्पाद", giftCards: "गिफ्ट कार्ड",
    artisanTitle: "कारीगर", directory: "कारीगर निर्देशिका", shgDirectory: "एसएचजी निर्देशिका", giArtisans: "जीआई टैग वाले कारीगर", districts: "ज़िले", craftStories: "शिल्प कहानियाँ", successStories: "सफलता की कहानियाँ", becomeArtisan: "कारीगर बनें",
    customerService: "ग्राहक सेवा", helpCenter: "सहायता केंद्र", shipping: "शिपिंग और डिलीवरी", returns: "रिटर्न और रिफंड", cancellation: "रद्द करने की नीति", trackOrder: "अपना ऑर्डर ट्रैक करें", paymentOptions: "भुगतान के विकल्प", bulkOrders: "थोक ऑर्डर", contactUs: "हमसे संपर्क करें",
    aboutTitle: "हमारे बारे में", aboutUs: "हमारे बारे में", initiative: "सरकारी पहल", vision: "विजन और मिशन", terms: "नियम और शर्तें", privacy: "गोपनीयता नीति", refundPolicy: "रिफंड नीति", cookiePolicy: "कुकी नीति", sitemap: "साइटमैप",
    getInTouch: "संपर्क करें", address: "उद्योग विभाग, झारखंड सरकार, रांची - 834001", tollFree: "टोल फ्री", monSat: "सोम - शनि: सुबह 9:00 बजे - शाम 6:00 बजे",
    features: { verified: "सत्यापित कारीगर", verifiedSub: "100% सत्यापित और विश्वसनीय विक्रेता", gi: "जीआई टैग वाले उत्पाद", giSub: "प्रामाणिक और प्रमाणित शिल्प", delivery: "सुरक्षित डिलीवरी", deliverySub: "सुरक्षित और समय पर डिलीवरी", secure: "सुरक्षित भुगतान", secureSub: "100% सुरक्षित और संरक्षित", support: "24x7 सहायता", supportSub: "हम आपकी मदद के लिए यहां हैं" },
    rights: "© 2026 झारक्राफ्ट ग्लोबल मार्ट। सर्वाधिकार सुरक्षित।", govInit: "झारखंड सरकार की एक पहल", dept: "उद्योग विभाग, झारखंड सरकार",
    safe: "सुरक्षित", secureLabel: "सुरक्षित", official: "आधिकारिक"
  }
};

export default function App() {
  const [lang, setLang] = useState('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [signInError, setSignInError] = useState('');
  const [user, setUser] = useState({ name: 'Guest', email: '' });
  // Sign Up state
  const [showSignUp, setShowSignUp] = useState(false);
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirm, setSignUpConfirm] = useState('');
  const [signUpError, setSignUpError] = useState('');

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') || 'en';
    setLang(savedLang);
    const savedUser = localStorage.getItem('jharcraft_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  const handleLanguageChange = (e) => {
    const selectedLang = e.target.value;
    setLang(selectedLang);
    localStorage.setItem('lang', selectedLang);
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    if (!signInEmail || !signInPassword) {
      setSignInError('Please fill in all fields.');
      return;
    }
    if (signInPassword.length < 6) {
      setSignInError('Password must be at least 6 characters.');
      return;
    }
    const newUser = { name: signInEmail.split('@')[0], email: signInEmail };
    setUser(newUser);
    setIsLoggedIn(true);
    localStorage.setItem('jharcraft_user', JSON.stringify(newUser));
    setShowSignIn(false);
    setSignInEmail('');
    setSignInPassword('');
    setSignInError('');
    setProfileOpen(false);
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setUser({ name: 'Guest', email: '' });
    localStorage.removeItem('jharcraft_user');
    setProfileOpen(false);
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    if (!signUpName || !signUpEmail || !signUpPassword || !signUpConfirm) {
      setSignUpError('Please fill in all fields.');
      return;
    }
    if (signUpPassword.length < 6) {
      setSignUpError('Password must be at least 6 characters.');
      return;
    }
    if (signUpPassword !== signUpConfirm) {
      setSignUpError('Passwords do not match.');
      return;
    }
    const newUser = { name: signUpName.trim(), email: signUpEmail.trim() };
    setUser(newUser);
    setIsLoggedIn(true);
    localStorage.setItem('jharcraft_user', JSON.stringify(newUser));
    setShowSignUp(false);
    setSignUpName('');
    setSignUpEmail('');
    setSignUpPassword('');
    setSignUpConfirm('');
    setSignUpError('');
    setProfileOpen(false);
  };

  const t = translations[lang] || translations.en;

  return (
    <div className="min-h-screen text-[#1E1612] antialiased flex flex-col justify-between" style={{fontFamily: "'Inter', system-ui, sans-serif", backgroundColor: '#FBF7F2'}}>
      
      {/* ========================================================= */}
      {/* 1. HEADER SECTION                                         */}
      {/* ========================================================= */}
      <header className="sticky top-0 z-50 bg-[#FFFFFF] shadow-sm border-b border-[#F0E6D8]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <h1
            className="text-2xl font-bold font-serif tracking-tight shrink-0"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            <span className="text-[#8B3A2A]">JHARCRAFT</span>{' '}
            <span className="text-[#D4A24C]">GLOBAL MART</span>
          </h1>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 mx-8 max-w-2xl">
            <input 
              type="text"
              className="w-full border border-[#F0E6D8] px-4 py-2 rounded-l-lg focus:outline-none focus:border-[#D4A24C] text-[#1E1612] text-sm" 
              placeholder={t.searchPlaceholder} 
            />
            <button className="bg-[#8B3A2A] hover:bg-[#6D2D22] text-white px-6 rounded-r-lg transition-colors duration-200 font-medium text-sm shrink-0">
              {t.search}
            </button>
          </div>

          {/* Actions & Language Switcher */}
          <div className="flex items-center gap-5 shrink-0">
            <select 
              id="languageSwitcher" 
              value={lang}
              onChange={handleLanguageChange}
              className="border border-[#F0E6D8] bg-white text-[#4B5563] px-3 py-1.5 rounded-md focus:outline-none focus:border-[#D4A24C] text-sm cursor-pointer"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
            </select>

            <button className="text-[#4B5563] hover:text-[#8B3A2A] text-xl transition-colors">
              <i className="fa-regular fa-heart"></i>
            </button>
            
            <button className="text-[#4B5563] hover:text-[#8B3A2A] font-medium flex items-center gap-1 transition-colors text-sm">
              <i className="fa-solid fa-cart-shopping"></i> (0)
            </button>

            {/* Profile Menu */}
            <div className="relative" id="profileMenuWrapper">
              <button
                id="profileMenuBtn"
                onClick={() => setProfileOpen(o => !o)}
                className="flex items-center gap-2 border border-[#F0E6D8] hover:border-[#D4A24C] px-4 py-2 rounded-full bg-white transition-all duration-200 shadow-sm focus:outline-none"
              >
                {isLoggedIn ? (
                  <>
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#8B3A2A] to-[#D4A24C] flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-semibold text-[#1E1612] max-w-[80px] truncate">{user.name}</span>
                  </>
                ) : (
                  <>
                    <i className="fa-regular fa-circle-user text-[#4B5563] text-base"></i>
                    <span className="text-sm font-semibold text-[#1E1612]">Sign In</span>
                  </>
                )}
                <i className={`fa-solid fa-chevron-down text-xs text-[#4B5563] transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`}></i>
              </button>

              {/* Dropdown */}
              {profileOpen && (
                <>
                  {/* Backdrop */}
                  <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)}></div>
                  <div
                    id="profileDropdown"
                    className="absolute right-0 mt-2 w-56 bg-white border border-[#F0E6D8] rounded-2xl shadow-2xl z-50 overflow-hidden"
                    style={{ animation: 'fadeSlideDown 0.18s ease' }}
                  >
                    {isLoggedIn ? (
                      <>
                        {/* User info header */}
                        <div className="px-4 py-3 bg-gradient-to-br from-[#FBF7F2] to-[#F0E6D8] border-b border-[#F0E6D8]">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B3A2A] to-[#D4A24C] flex items-center justify-center text-white font-bold text-sm shrink-0">
                              {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#1E1612] truncate capitalize">{user.name}</p>
                              <p className="text-xs text-[#4B5563] truncate">{user.email}</p>
                            </div>
                          </div>
                        </div>
                        {/* Menu items */}
                        <div className="py-1">
                          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#4B5563] hover:bg-[#FBF7F2] hover:text-[#8B3A2A] transition-colors">
                            <i className="fa-regular fa-user w-4 text-center"></i> My Profile
                          </a>
                          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#4B5563] hover:bg-[#FBF7F2] hover:text-[#8B3A2A] transition-colors">
                            <i className="fa-regular fa-heart w-4 text-center"></i> Wishlist
                          </a>
                          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#4B5563] hover:bg-[#FBF7F2] hover:text-[#8B3A2A] transition-colors">
                            <i className="fa-solid fa-box-open w-4 text-center"></i> My Orders
                          </a>
                          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#4B5563] hover:bg-[#FBF7F2] hover:text-[#8B3A2A] transition-colors">
                            <i className="fa-solid fa-gear w-4 text-center"></i> Settings
                          </a>
                        </div>
                        <div className="border-t border-[#F0E6D8] py-1">
                          <button
                            id="signOutBtn"
                            onClick={handleSignOut}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                          >
                            <i className="fa-solid fa-arrow-right-from-bracket w-4 text-center"></i> Sign Out
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="p-4 space-y-3">
                        <p className="text-xs text-[#4B5563] text-center">Sign in to access your orders and wishlist</p>
                        <button
                          id="openSignInBtn"
                          onClick={() => { setShowSignIn(true); setProfileOpen(false); }}
                          className="w-full bg-[#8B3A2A] hover:bg-[#6D2D22] text-white py-2.5 rounded-xl text-sm font-semibold transition-colors"
                        >
                          Sign In
                        </button>
                        <button
                          id="openSignUpBtn"
                          onClick={() => { setShowSignUp(true); setProfileOpen(false); }}
                          className="w-full border border-[#8B3A2A] text-[#8B3A2A] hover:bg-[#FBF7F2] py-2.5 rounded-xl text-sm font-semibold transition-colors"
                        >
                          Create Account
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

        </div>

        {/* Secondary Navigation Ribbon */}
        <div className="border-t border-[#F0E6D8] bg-[#FFFFFF]">
          <div className="max-w-7xl mx-auto px-4 py-3 flex gap-8 text-sm font-medium text-[#4B5563]">
            <a className="hover:text-[#8B3A2A] cursor-pointer transition-colors">{t.home}</a>
            <a className="hover:text-[#8B3A2A] cursor-pointer transition-colors">{t.categories}</a>
            <a className="hover:text-[#8B3A2A] cursor-pointer transition-colors">{t.artisans}</a>
            <a className="hover:text-[#8B3A2A] cursor-pointer transition-colors">{t.government}</a>
            <a className="hover:text-[#8B3A2A] cursor-pointer transition-colors">{t.support}</a>
          </div>
        </div>
      </header>

      {/* ========================================================= */}
      {/* 2. HERO SECTION                                           */}
      {/* ========================================================= */}
      <main className="flex-grow">
        <section className="hero-gradient px-6 py-24">
          <div className="max-w-7xl mx-auto text-center md:text-left">
            <h2
              className="text-5xl font-bold font-serif text-[#1E1612] leading-tight max-w-2xl"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {t.title}
            </h2>
            <p
              className="mt-5 text-lg text-[#4B5563] max-w-xl leading-relaxed"
              style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              {t.subtitle}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                className="bg-[#8B3A2A] hover:bg-[#6D2D22] text-white font-semibold px-8 py-3.5 rounded-xl shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
              >
                {t.shop}
              </button>
              <button
                className="border-2 border-[#8B3A2A] text-[#8B3A2A] hover:bg-[#8B3A2A] hover:text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
              >
                {t.meet}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ========================================================= */}
      {/* 3. FOOTER SECTION (Redesigned)                            */}
      {/* ========================================================= */}
      <footer className="relative bg-[#1A0F0A] text-[#E6DFD5] mt-20 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12">
          
          {/* Row 1: Brand Info & Newsletter subscription block */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-10 border-b border-white/10">
            {/* Brand Showcase */}
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center gap-3">
                <div className="text-[#D4A24C] text-4xl">
                  <i className="fa-solid fa-wheat-awn"></i>
                </div>
                <div>
                  <h2
                    className="text-2xl font-bold tracking-wider leading-none text-white font-serif"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >JHARCRAFT</h2>
                  <p className="text-[11px] font-bold text-[#D4A24C] tracking-widest uppercase mt-1">Global Mart</p>
                </div>
              </div>
              <p className="text-sm text-[#C5BDB2] leading-relaxed max-w-md">
                Empowering artisans & SHGs of Jharkhand. Bringing rich local art, heritage, and hand-carved excellence to the global market.
              </p>
              {/* Social Media Icons */}
              <div className="flex gap-3 pt-2">
                <a href="#fb" aria-label="Facebook" className="w-9 h-9 rounded-full border border-white/10 text-[#E6DFD5] flex items-center justify-center text-sm hover:bg-[#D4A24C] hover:text-[#1E110B] hover:border-[#D4A24C] hover:-translate-y-1 transition-all duration-300">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#ig" aria-label="Instagram" className="w-9 h-9 rounded-full border border-white/10 text-[#E6DFD5] flex items-center justify-center text-sm hover:bg-[#D4A24C] hover:text-[#1E110B] hover:border-[#D4A24C] hover:-translate-y-1 transition-all duration-300">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#yt" aria-label="YouTube" className="w-9 h-9 rounded-full border border-white/10 text-[#E6DFD5] flex items-center justify-center text-sm hover:bg-[#D4A24C] hover:text-[#1E110B] hover:border-[#D4A24C] hover:-translate-y-1 transition-all duration-300">
                  <i className="fab fa-youtube"></i>
                </a>
                <a href="#tw" aria-label="Twitter" className="w-9 h-9 rounded-full border border-white/10 text-[#E6DFD5] flex items-center justify-center text-sm hover:bg-[#D4A24C] hover:text-[#1E110B] hover:border-[#D4A24C] hover:-translate-y-1 transition-all duration-300">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#ln" aria-label="LinkedIn" className="w-9 h-9 rounded-full border border-white/10 text-[#E6DFD5] flex items-center justify-center text-sm hover:bg-[#D4A24C] hover:text-[#1E110B] hover:border-[#D4A24C] hover:-translate-y-1 transition-all duration-300">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            {/* Newsletter Group */}
            <div className="w-full lg:max-w-md bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D4A24C] flex items-center gap-2">
                <i className="fa-regular fa-envelope text-lg"></i> {t.newsletter}
              </h3>
              <p className="text-xs text-[#C5BDB2] leading-relaxed">{t.subscribeSub}</p>
              <div className="flex w-full rounded-xl overflow-hidden border border-white/10 bg-white p-1 focus-within:ring-2 focus-within:ring-[#D4A24C] transition-all">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="w-full px-3 py-2 text-sm text-[#1E1612] bg-transparent focus:outline-none placeholder-gray-400" 
                />
                <button className="bg-[#8B3A2A] hover:bg-[#6D2D22] text-white px-5 rounded-lg text-sm font-semibold transition-colors shrink-0">
                  {t.subscribe}
                </button>
              </div>
            </div>
          </div>

          {/* Row 2: 6 Structured Columns Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-12 border-b border-white/10">
            {/* Column 1: Shop */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-[#D4A24C] uppercase tracking-wider font-serif flex items-center gap-2">
                <i className="fa-solid fa-bag-shopping"></i> {t.shopTitle}
              </h3>
              <ul className="space-y-3 text-sm text-[#E6DFD5]">
                <li>
                  <a href="#all" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.allCategories}</span>
                  </a>
                </li>
                <li>
                  <a href="#handicrafts" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.handicrafts}</span>
                  </a>
                </li>
                <li>
                  <a href="#handloom" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.handloom}</span>
                  </a>
                </li>
                <li>
                  <a href="#tribal" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.tribalCrafts}</span>
                  </a>
                </li>
                <li>
                  <a href="#shg" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.shgProducts}</span>
                  </a>
                </li>
                <li>
                  <a href="#rural" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.ruralEnterprise}</span>
                  </a>
                </li>
                <li>
                  <a href="#new" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.newArrivals}</span>
                  </a>
                </li>
                <li>
                  <a href="#best" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.bestSellers}</span>
                  </a>
                </li>
                <li>
                  <a href="#gi" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.giProducts}</span>
                  </a>
                </li>
                <li>
                  <a href="#gifts" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.giftCards}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Artisans */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-[#D4A24C] uppercase tracking-wider font-serif flex items-center gap-2">
                <i className="fa-solid fa-palette"></i> {t.artisanTitle}
              </h3>
              <ul className="space-y-3 text-sm text-[#E6DFD5]">
                <li>
                  <a href="#directory" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.directory}</span>
                  </a>
                </li>
                <li>
                  <a href="#shg-dir" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.shgDirectory}</span>
                  </a>
                </li>
                <li>
                  <a href="#gi-art" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.giArtisans}</span>
                  </a>
                </li>
                <li>
                  <a href="#districts" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.districts}</span>
                  </a>
                </li>
                <li>
                  <a href="#stories" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.craftStories}</span>
                  </a>
                </li>
                <li>
                  <a href="#success" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.successStories}</span>
                  </a>
                </li>
                <li>
                  <a href="#become" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.becomeArtisan}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Customer Service */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-[#D4A24C] uppercase tracking-wider font-serif flex items-center gap-2">
                <i className="fa-solid fa-handshake-angle"></i> {t.customerService}
              </h3>
              <ul className="space-y-3 text-sm text-[#E6DFD5]">
                <li>
                  <a href="#help" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.helpCenter}</span>
                  </a>
                </li>
                <li>
                  <a href="#shipping" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.shipping}</span>
                  </a>
                </li>
                <li>
                  <a href="#returns" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.returns}</span>
                  </a>
                </li>
                <li>
                  <a href="#cancel" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.cancellation}</span>
                  </a>
                </li>
                <li>
                  <a href="#track" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.trackOrder}</span>
                  </a>
                </li>
                <li>
                  <a href="#pay" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.paymentOptions}</span>
                  </a>
                </li>
                <li>
                  <a href="#bulk" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.bulkOrders}</span>
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.contactUs}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: About */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-[#D4A24C] uppercase tracking-wider font-serif flex items-center gap-2">
                <i className="fa-solid fa-circle-info"></i> {t.aboutTitle}
              </h3>
              <ul className="space-y-3 text-sm text-[#E6DFD5]">
                <li>
                  <a href="#about" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.aboutUs}</span>
                  </a>
                </li>
                <li>
                  <a href="#initiative" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.initiative}</span>
                  </a>
                </li>
                <li>
                  <a href="#vision" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.vision}</span>
                  </a>
                </li>
                <li>
                  <a href="#terms" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.terms}</span>
                  </a>
                </li>
                <li>
                  <a href="#privacy" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.privacy}</span>
                  </a>
                </li>
                <li>
                  <a href="#refund" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.refundPolicy}</span>
                  </a>
                </li>
                <li>
                  <a href="#cookies" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.cookiePolicy}</span>
                  </a>
                </li>
                <li>
                  <a href="#sitemap" className="hover:text-[#D4A24C] transition-all duration-300 flex items-start gap-1.5 group hover:translate-x-1">
                    <i className="fa-solid fa-chevron-right text-[8px] text-[#D4A24C]/40 mt-1.5 transition-transform group-hover:translate-x-0.5"></i> 
                    <span>{t.sitemap}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 5: Contact / Get In Touch */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-[#D4A24C] uppercase tracking-wider font-serif flex items-center gap-2">
                <i className="fa-solid fa-address-book"></i> {t.getInTouch}
              </h3>
              <div className="space-y-4 text-sm text-[#E6DFD5]">
                <div className="flex gap-2.5 items-start">
                  <i className="fas fa-location-dot text-[#D4A24C] mt-1 text-sm shrink-0"></i>
                  <p className="leading-relaxed text-[#C5BDB2]">{t.address}</p>
                </div>
                <div className="flex gap-2.5 items-center">
                  <i className="fas fa-envelope text-[#D4A24C] text-sm shrink-0"></i>
                  <a href="mailto:support@jharcraft.gov.in" className="hover:text-[#D4A24C] break-all leading-normal">support@jharcraft.gov.in</a>
                </div>
                <div className="flex gap-2.5 items-start">
                  <i className="fas fa-phone text-[#D4A24C] mt-1 text-sm shrink-0"></i>
                  <div>
                    <p className="font-semibold text-white leading-none">1800-XXX-XXXX</p>
                    <p className="text-xs text-[#C5BDB2] mt-1">({t.tollFree})</p>
                  </div>
                </div>
                <div className="flex gap-2.5 items-center">
                  <i className="fas fa-clock text-[#D4A24C] text-sm shrink-0"></i>
                  <p className="text-[#C5BDB2]">{t.monSat}</p>
                </div>
              </div>
            </div>

            {/* Column 6: Download App */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-[#D4A24C] uppercase tracking-wider font-serif flex items-center gap-2">
                <i className="fa-solid fa-mobile-screen-button"></i> {t.downloadApp}
              </h3>
              <div className="space-y-3">
                <div className="flex flex-col gap-2">
                  <a href="#play" className="flex items-center gap-2 bg-black/60 border border-white/10 hover:border-[#D4A24C]/60 px-3 py-2 rounded-xl text-left hover:bg-black/80 transition-all group">
                    <i className="fab fa-google-play text-[#E6DFD5] group-hover:text-[#D4A24C] text-lg"></i>
                    <div>
                      <p className="text-[8px] uppercase text-[#C5BDB2] leading-none">{t.getItOn}</p>
                      <p className="text-[11px] font-bold text-white leading-none mt-1">Google Play</p>
                    </div>
                  </a>
                  <a href="#apple" className="flex items-center gap-2 bg-black/60 border border-white/10 hover:border-[#D4A24C]/60 px-3 py-2 rounded-xl text-left hover:bg-black/80 transition-all group">
                    <i className="fab fa-apple text-[#E6DFD5] group-hover:text-[#D4A24C] text-lg"></i>
                    <div>
                      <p className="text-[8px] uppercase text-[#C5BDB2] leading-none">{t.downloadOn}</p>
                      <p className="text-[11px] font-bold text-white leading-none mt-1">App Store</p>
                    </div>
                  </a>
                </div>
                
                <div className="w-full h-[1px] bg-white/10 my-3"></div>

                <div className="flex items-center gap-3">
                  <p className="text-[11px] text-[#C5BDB2] leading-tight">{t.scanToDownload}</p>
                  <div className="bg-white p-1.5 rounded-lg shadow-md shrink-0 border border-white/10 hover:scale-105 transition-transform duration-300">
                    <svg width="42" height="42" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 0h7v7H0V0zm1 1v5h5V1H1zm2 2h1v1H3V3zm19-3h7v7h-7V0zm1 1v5h5V1h-5zm2 2h1v1h-1V3zM0 22h7v7H0v-7zm1 1v5h5v-5H1zm2 2h1v1H3v-1zm13-14h1v1h-1v-1zm3 0h2v1h-2v-1zm4 0h1v2h-1v-2zm-7 3h1v1h-1v-1zm2 0h2v1h-2v-1zm1 2h2v1h-2v-1zm-4 2h1v1h-1v-1zm5 0h2v1h-2v-1zm-3 2h1v2h-1v-2zm4 1h2v1h-2v-1zm-9 2h1v1h-1v-1zm2 0h1v2h-1v-2zm3 0h1v1h-1v-1zm4 0h2v1h-2v-1z" fill="#000"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Core Feature Ribbon Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 py-8 border-b border-white/10 text-sm text-[#E6DFD5]">
            <div className="flex items-start gap-3 bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 p-4 rounded-2xl transition-all duration-300 hover:-translate-y-0.5">
              <div className="text-[#D4A24C] text-2xl mt-0.5 shrink-0"><i className="fa-solid fa-circle-check"></i></div>
              <div>
                <h4 className="font-semibold text-white">{t.features.verified}</h4>
                <p className="text-[11px] text-[#C5BDB2] mt-0.5">{t.features.verifiedSub}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 p-4 rounded-2xl transition-all duration-300 hover:-translate-y-0.5">
              <div className="text-[#D4A24C] text-2xl mt-0.5 shrink-0"><i className="fa-solid fa-award"></i></div>
              <div>
                <h4 className="font-semibold text-white">{t.features.gi}</h4>
                <p className="text-[11px] text-[#C5BDB2] mt-0.5">{t.features.giSub}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 p-4 rounded-2xl transition-all duration-300 hover:-translate-y-0.5">
              <div className="text-[#D4A24C] text-2xl mt-0.5 shrink-0"><i className="fa-solid fa-truck-fast"></i></div>
              <div>
                <h4 className="font-semibold text-white">{t.features.delivery}</h4>
                <p className="text-[11px] text-[#C5BDB2] mt-0.5">{t.features.deliverySub}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 p-4 rounded-2xl transition-all duration-300 hover:-translate-y-0.5">
              <div className="text-[#D4A24C] text-2xl mt-0.5 shrink-0"><i className="fa-solid fa-lock"></i></div>
              <div>
                <h4 className="font-semibold text-white">{t.features.secure}</h4>
                <p className="text-[11px] text-[#C5BDB2] mt-0.5">{t.features.secureSub}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 p-4 rounded-2xl transition-all duration-300 hover:-translate-y-0.5">
              <div className="text-[#D4A24C] text-2xl mt-0.5 shrink-0"><i className="fa-solid fa-headset"></i></div>
              <div>
                <h4 className="font-semibold text-white">{t.features.support}</h4>
                <p className="text-[11px] text-[#C5BDB2] mt-0.5">{t.features.supportSub}</p>
              </div>
            </div>
          </div>

          {/* Row 4: Subfooter Row */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-xs text-[#C5BDB2] gap-6">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-3 text-center md:text-left">
              <span>{t.rights}</span>
              <span className="hidden md:inline text-white/10">|</span>
              <span className="text-white font-medium">{t.govInit}</span>
              <span className="hidden md:inline text-white/10">|</span>
              <span>{t.dept}</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 justify-center">
              <span className="flex items-center gap-1.5 bg-emerald-950/40 text-emerald-400 border border-emerald-900/30 px-3 py-1 rounded-full text-[11px] font-medium">
                <i className="fa-solid fa-shield-halved"></i> {t.safe}
              </span>
              <span className="flex items-center gap-1.5 bg-emerald-950/40 text-emerald-400 border border-emerald-900/30 px-3 py-1 rounded-full text-[11px] font-medium">
                <i className="fa-solid fa-circle-check"></i> {t.secureLabel}
              </span>
              <span className="flex items-center gap-1.5 bg-emerald-950/40 text-emerald-400 border border-emerald-900/30 px-3 py-1 rounded-full text-[11px] font-medium">
                <i className="fa-solid fa-building-columns"></i> {t.official}
              </span>
            </div>
          </div>

        </div>
      </footer>

      {/* =========================================================== */}
      {/* SIGN IN MODAL                                               */}
      {/* =========================================================== */}
      {showSignIn && (
        <div
          id="signInModal"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(30,22,18,0.55)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowSignIn(false); }}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
            style={{ animation: 'fadeSlideDown 0.22s ease' }}
          >
            {/* Modal Header */}
            <div className="px-8 pt-8 pb-6 bg-gradient-to-br from-[#FBF7F2] to-[#F0E6D8] border-b border-[#F0E6D8] relative">
              <button
                id="closeSignInModal"
                onClick={() => { setShowSignIn(false); setSignInError(''); }}
                className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-white/70 hover:bg-white text-[#4B5563] hover:text-[#8B3A2A] transition-all shadow-sm"
              >
                <i className="fa-solid fa-xmark text-sm"></i>
              </button>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B3A2A] to-[#D4A24C] flex items-center justify-center text-white shrink-0">
                  <i className="fa-solid fa-user text-sm"></i>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#1E1612]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    Welcome Back
                  </h2>
                  <p className="text-xs text-[#4B5563]">Sign in to your Jharcraft account</p>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSignIn} className="px-8 py-7 space-y-5">
              {signInError && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                  <i className="fa-solid fa-circle-exclamation shrink-0"></i>
                  <span>{signInError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#4B5563] mb-1.5 uppercase tracking-wide">Email Address</label>
                <div className="relative">
                  <i className="fa-regular fa-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4B5563] text-sm"></i>
                  <input
                    id="signInEmail"
                    type="email"
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-[#F0E6D8] pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-[#D4A24C] focus:ring-2 focus:ring-[#D4A24C]/20 text-sm text-[#1E1612] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B5563] mb-1.5 uppercase tracking-wide">Password</label>
                <div className="relative">
                  <i className="fa-solid fa-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4B5563] text-sm"></i>
                  <input
                    id="signInPassword"
                    type="password"
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full border border-[#F0E6D8] pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-[#D4A24C] focus:ring-2 focus:ring-[#D4A24C]/20 text-sm text-[#1E1612] transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-[#4B5563]">
                  <input type="checkbox" className="accent-[#8B3A2A] w-3.5 h-3.5" /> Remember me
                </label>
                <a href="#" className="text-[#8B3A2A] hover:underline font-medium">Forgot password?</a>
              </div>

              <button
                id="signInSubmitBtn"
                type="submit"
                className="w-full bg-[#8B3A2A] hover:bg-[#6D2D22] text-white py-3 rounded-xl text-sm font-bold transition-colors tracking-wide shadow-md hover:shadow-lg"
              >
                Sign In
              </button>

              <div className="relative flex items-center gap-3 text-[#C5BDB2]">
                <div className="flex-1 h-px bg-[#F0E6D8]"></div>
                <span className="text-xs">or continue with</span>
                <div className="flex-1 h-px bg-[#F0E6D8]"></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button type="button" className="flex items-center justify-center gap-2 border border-[#F0E6D8] hover:border-[#D4A24C] py-2.5 rounded-xl text-sm text-[#4B5563] hover:text-[#1E1612] transition-all">
                  <i className="fab fa-google text-red-500"></i> Google
                </button>
                <button type="button" className="flex items-center justify-center gap-2 border border-[#F0E6D8] hover:border-[#D4A24C] py-2.5 rounded-xl text-sm text-[#4B5563] hover:text-[#1E1612] transition-all">
                  <i className="fab fa-facebook text-blue-600"></i> Facebook
                </button>
              </div>

              <p className="text-center text-xs text-[#4B5563]">
                Don't have an account?{' '}
                <button type="button" onClick={() => { setShowSignIn(false); setSignInError(''); setShowSignUp(true); }} className="text-[#8B3A2A] font-semibold hover:underline bg-transparent border-none cursor-pointer p-0">Create one free</button>
              </p>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================== */}
      {/* CREATE ACCOUNT MODAL                                        */}
      {/* =========================================================== */}
      {showSignUp && (
        <div
          id="signUpModal"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(30,22,18,0.55)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowSignUp(false); }}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
            style={{ animation: 'fadeSlideDown 0.22s ease' }}
          >
            {/* Header */}
            <div className="px-8 pt-8 pb-6 bg-gradient-to-br from-[#FBF7F2] to-[#F0E6D8] border-b border-[#F0E6D8] relative">
              <button
                id="closeSignUpModal"
                onClick={() => { setShowSignUp(false); setSignUpError(''); }}
                className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-white/70 hover:bg-white text-[#4B5563] hover:text-[#8B3A2A] transition-all shadow-sm"
              >
                <i className="fa-solid fa-xmark text-sm"></i>
              </button>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A24C] to-[#8B3A2A] flex items-center justify-center text-white shrink-0">
                  <i className="fa-solid fa-user-plus text-sm"></i>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#1E1612]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    Create Account
                  </h2>
                  <p className="text-xs text-[#4B5563]">Join Jharcraft — it's free!</p>
                </div>
              </div>
            </div>

            {/* Body */}
            <form onSubmit={handleSignUp} className="px-8 py-7 space-y-4">
              {signUpError && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                  <i className="fa-solid fa-circle-exclamation shrink-0"></i>
                  <span>{signUpError}</span>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-[#4B5563] mb-1.5 uppercase tracking-wide">Full Name</label>
                <div className="relative">
                  <i className="fa-regular fa-id-card absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4B5563] text-sm"></i>
                  <input
                    id="signUpName"
                    type="text"
                    value={signUpName}
                    onChange={(e) => setSignUpName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full border border-[#F0E6D8] pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-[#D4A24C] focus:ring-2 focus:ring-[#D4A24C]/20 text-sm text-[#1E1612] transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-[#4B5563] mb-1.5 uppercase tracking-wide">Email Address</label>
                <div className="relative">
                  <i className="fa-regular fa-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4B5563] text-sm"></i>
                  <input
                    id="signUpEmail"
                    type="email"
                    value={signUpEmail}
                    onChange={(e) => setSignUpEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-[#F0E6D8] pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-[#D4A24C] focus:ring-2 focus:ring-[#D4A24C]/20 text-sm text-[#1E1612] transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-[#4B5563] mb-1.5 uppercase tracking-wide">Password</label>
                <div className="relative">
                  <i className="fa-solid fa-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4B5563] text-sm"></i>
                  <input
                    id="signUpPassword"
                    type="password"
                    value={signUpPassword}
                    onChange={(e) => setSignUpPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full border border-[#F0E6D8] pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-[#D4A24C] focus:ring-2 focus:ring-[#D4A24C]/20 text-sm text-[#1E1612] transition-all"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-xs font-semibold text-[#4B5563] mb-1.5 uppercase tracking-wide">Confirm Password</label>
                <div className="relative">
                  <i className="fa-solid fa-shield-halved absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4B5563] text-sm"></i>
                  <input
                    id="signUpConfirm"
                    type="password"
                    value={signUpConfirm}
                    onChange={(e) => setSignUpConfirm(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full border border-[#F0E6D8] pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-[#D4A24C] focus:ring-2 focus:ring-[#D4A24C]/20 text-sm text-[#1E1612] transition-all"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2 cursor-pointer text-xs text-[#4B5563]">
                <input type="checkbox" required className="accent-[#8B3A2A] w-3.5 h-3.5 mt-0.5 shrink-0" />
                <span>I agree to the <a href="#" className="text-[#8B3A2A] hover:underline font-medium">Terms &amp; Conditions</a> and <a href="#" className="text-[#8B3A2A] hover:underline font-medium">Privacy Policy</a></span>
              </label>

              <button
                id="signUpSubmitBtn"
                type="submit"
                className="w-full bg-[#8B3A2A] hover:bg-[#6D2D22] text-white py-3 rounded-xl text-sm font-bold transition-colors tracking-wide shadow-md hover:shadow-lg"
              >
                Create My Account
              </button>

              <div className="relative flex items-center gap-3 text-[#C5BDB2]">
                <div className="flex-1 h-px bg-[#F0E6D8]"></div>
                <span className="text-xs">or sign up with</span>
                <div className="flex-1 h-px bg-[#F0E6D8]"></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button type="button" className="flex items-center justify-center gap-2 border border-[#F0E6D8] hover:border-[#D4A24C] py-2.5 rounded-xl text-sm text-[#4B5563] hover:text-[#1E1612] transition-all">
                  <i className="fab fa-google text-red-500"></i> Google
                </button>
                <button type="button" className="flex items-center justify-center gap-2 border border-[#F0E6D8] hover:border-[#D4A24C] py-2.5 rounded-xl text-sm text-[#4B5563] hover:text-[#1E1612] transition-all">
                  <i className="fab fa-facebook text-blue-600"></i> Facebook
                </button>
              </div>

              <p className="text-center text-xs text-[#4B5563]">
                Already have an account?{' '}
                <button type="button" onClick={() => { setShowSignUp(false); setSignUpError(''); setShowSignIn(true); }} className="text-[#8B3A2A] font-semibold hover:underline bg-transparent border-none cursor-pointer p-0">Sign In</button>
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}