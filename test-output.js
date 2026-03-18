import React, { useState, useEffect, useRef } from 'react';
import { Search, ShoppingCart, MapPin, ChevronDown, Star, X, ChevronLeft, ChevronRight, Package } from 'lucide-react';

// --- Mock Data ---
const productsData = [
  {
    id: 'p1',
    name: 'Echo Dot (5th Gen, 2022 release) | Smart speaker with Alexa',
    price: 49.99,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1620792150188-063630130139?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'Our best-sounding Echo Dot yet: Enjoy an improved audio experience compared to any previous Echo Dot with Alexa for clearer vocals, deeper bass and vibrant sound in any room.',
  },
  {
    id: 'p2',
    name: 'Kindle Paperwhite (16 GB) – Now with a 6.8" display and adjustable warm light',
    price: 139.99,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1606787366850-de633012878e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'Enjoy more reading time with a 6.8” Paperwhite display and thinner borders. A 10% brighter display at its max setting makes reading in any light even easier.',
  },
  {
    id: 'p3',
    name: 'Fire TV Stick 4K Max streaming device, Wi-Fi 6, Alexa Voice Remote (includes TV controls)',
    price: 59.99,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1611095790259-dfb838c81e04?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'Our most powerful streaming stick - 40% more powerful than Fire TV Stick 4K, with faster app starts and more fluid navigation.',
  },
  {
    id: 'p4',
    name: 'Amazon Basics High-Speed HDMI Cable, 6 Feet',
    price: 7.99,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1626806787461-155122156828?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'Connects Blu-ray players, Fire TV, Apple TV, PS4, PS3, XBox One, Xbox 360, computers and other HDMI-enabled devices to TVs, displays, A/V receivers and more.',
  },
  {
    id: 'p5',
    name: 'Amazon Smart Plug, Works with Alexa, Frustration-Free Setup',
    price: 24.99,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1618331835717-811c76698a17?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'Amazon Smart Plug works with Alexa to add voice control to any outlet. Schedule lights, fans, and appliances to turn on and off automatically, or control them remotely when you’re away.',
  },
  {
    id: 'p6',
    name: 'Echo Show 8 (2nd Gen, 2021 release) | HD smart display with Alexa and 13 MP camera',
    price: 129.99,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1620792150188-063630130139?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Reusing image for variety
    description: 'Alexa can show you more – With an 8" HD touchscreen, adaptive color, and stereo speakers, Alexa can help you manage your day at a glance.',
  },
  {
    id: 'p7',
    name: 'Ring Video Doorbell – 1080p HD video, improved motion detection',
    price: 99.99,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1618331835717-811c76698a17?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Reusing image
    description: 'See, hear, and speak to anyone at your door from anywhere with the new and improved Ring Video Doorbell.',
  },
  {
    id: 'p8',
    name: 'Blink Mini – Compact indoor plug-in smart security camera, 1080p HD video',
    price: 34.99,
    rating: 4.1,
    image: 'https://images.unsplash.com/photo-1611095790259-dfb838c81e04?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Reusing image
    description: '1080P HD indoor, plug-in security camera with motion detection and two-way audio that lets you monitor the inside of your home day and night.',
  },
];

const heroImages = [
  'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2021/June/Fuji_TallHero_Gamers_en_US_1x._CB667161802_.jpg',
  'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_Home_v2_en_US_1x._CB429090084_.jpg',
  'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_Computers_1x._CB432469755_.jpg',
  'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_Toys_en_US_1x._CB432469755_.jpg',
  'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_Beauty_v2_en_US_1x._CB429089913_.jpg',
];

// --- Main Amazon Clone Component ---
function AmazonCloneApp() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCartModal, setShowCartModal] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);

  const cartModalRef = useRef(null);

  // Carousel auto-advance
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(interval);
  }, []);

  // Close cart modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cartModalRef.current && !cartModalRef.current.contains(event.target)) {
        setShowCartModal(false);
      }
    };
    if (showCartModal) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCartModal]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: Math.max(1, newQuantity) } : item
      )
    );
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const filteredProducts = productsData.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- Sub-Components (defined inline for single file constraint) ---

  const Header = () => (
    <header className="bg-amazon-blue text-white p-2 flex items-center justify-between flex-wrap sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center flex-shrink-0 mr-4">
        <img
          src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
          alt="Amazon Logo"
          className="w-24 mt-2 cursor-pointer"
        />
      </div>

      {/* Deliver to */}
      <div className="hidden md:flex items-center text-xs mr-4 cursor-pointer hover:border border-transparent hover:border-white p-1 rounded">
        <MapPin className="h-5 mr-1" />
        <div>
          <p className="text-gray-300">Deliver to</p>
          <p className="font-bold">United States</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex-grow flex items-center bg-yellow-400 hover:bg-yellow-500 rounded-md h-10 max-w-2xl mx-4">
        <input
          type="text"
          placeholder="Search Amazon"
          className="p-2 h-full w-6 flex-grow rounded-l-md focus:outline-none text-black"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="p-2 h-full rounded-r-md">
          <Search className="h-6 text-black" />
        </button>
      </div>

      {/* Right Section */}
      <div className="flex items-center text-xs space-x-6 whitespace-nowrap">
        <div className="link">
          <p>Hello, Sign In</p>
          <p className="font-bold flex items-center">
            Accounts & Lists <ChevronDown className="h-3 ml-1" />
          </p>
        </div>
        <div className="link">
          <p>Returns</p>
          <p className="font-bold">& Orders</p>
        </div>
        <div className="link relative flex items-center" onClick={() => setShowCartModal(true)}>
          <ShoppingCart className="h-8" />
          <span className="absolute top-0 right-0 md:right-10 h-4 w-4 bg-yellow-400 text-black font-bold rounded-full flex items-center justify-center text-xs">
            {totalCartItems}
          </span>
          <p className="hidden md:inline font-bold mt-2">Cart</p>
        </div>
      </div>
    </header>
  );

  const SubHeader = () => (
    <div className="bg-amazon-blue-light text-white p-2 flex items-center space-x-3 text-sm">
      <p className="link flex items-center">
        <Package className="h-5 mr-1" /> All
      </p>
      <p className="link">Today's Deals</p>
      <p className="link">Customer Service</p>
      <p className="link">Registry</p>
      <p className="link">Gift Cards</p>
      <p className="link">Sell</p>
    </div>
  );

  const HeroSection = () => (
    <div className="relative max-w-screen-2xl mx-auto">
      <div className="absolute w-full h-full bg-gradient-to-t from-gray-100 to-transparent bottom-0 z-20" />
      <img
        src={heroImages[heroIndex]}
        alt="Hero Banner"
        className="w-full object-cover max-h-[600px]"
      />
      <button
        className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-r-md z-30"
        onClick={() => setHeroIndex((prevIndex) => (prevIndex - 1 + heroImages.length) % heroImages.length)}
      >
        <ChevronLeft className="h-8 w-8" />
      </button>
      <button
        className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-l-md z-30"
        onClick={() => setHeroIndex((prevIndex) => (prevIndex + 1) % heroImages.length)}
      >
        <ChevronRight className="h-8 w-8" />
      </button>
    </div>
  );

  const ProductCard = ({ product }) => (
    <div className="relative flex flex-col m-5 bg-white z-30 p-10 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
      <img src={product.image} alt={product.name} className="h-48 w-48 object-contain mx-auto mb-4" />
      <h4 className="my-3 font-semibold text-lg line-clamp-2">{product.name}</h4>
      <div className="flex items-center text-yellow-500 mb-2">
        {Array(Math.floor(product.rating))
          .fill()
          .map((_, i) => (
            <Star key={i} className="h-5" />
          ))}
        {product.rating % 1 !== 0 && (
          <Star className="h-5 fill-current text-yellow-500 opacity-50" />
        )}
        <span className="ml-1 text-gray-600 text-sm">({product.rating})</span>
      </div>
      <p className="text-xs my-2 line-clamp-2">{product.description}</p>
      <div className="mb-5">
        <span className="text-xl font-bold">${product.price.toFixed(2)}</span>
      </div>
      <button onClick={() => addToCart(product)} className="mt-auto button">
        Add to Cart
      </button>
    </div>
  );

  const ProductGrid = () => (
    <div className="grid grid-flow-row-dense md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mx-auto -mt-60 relative z-40">
      {filteredProducts.slice(0, 4).map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      <img
        className="md:col-span-full mx-auto"
        src="https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_Beauty_v2_en_US_1x._CB429089913_.jpg"
        alt="Ad Banner"
      />
      <div className="md:col-span-2">
        {filteredProducts.slice(4, 5).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {filteredProducts.slice(5).map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );

  const CartModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div ref={cartModalRef} className="bg-white p-6 rounded-lg shadow-xl w-11/12 md:w-2/3 lg:w-1/2 max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={() => setShowCartModal(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          <X className="h-6 w-6" />
        </button>
        <h2 className="text-2xl font-bold mb-4 border-b pb-2">Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} className="flex items-center border-b py-4 last:border-b-0">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-contain mr-4" />
                <div className="flex-grow">
                  <h3 className="font-semibold text-lg line-clamp-2">{item.name}</h3>
                  <p className="text-gray-700">${item.price.toFixed(2)}</p>
                  <div className="flex items-center mt-2">
                    <label htmlFor={`quantity-${item.id}`} className="mr-2 text-sm">Qty:</label>
                    <input
                      id={`quantity-${item.id}`}
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                      className="w-16 p-1 border border-gray-300 rounded-md text-center"
                    />
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-4 text-red-600 hover:underline text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}

            <div className="mt-6 pt-4 border-t flex justify-between items-center">
              <h3 className="text-xl font-bold">Subtotal ({totalCartItems} items):</h3>
              <span className="text-2xl font-bold text-amazon-orange">${cartSubtotal.toFixed(2)}</span>
            </div>
            <button className="button w-full mt-6 py-3 text-lg">
              Proceed to Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <SubHeader />
      <main className="max-w-screen-2xl mx-auto">
        <HeroSection />
        <ProductGrid />
      </main>
      {showCartModal && <CartModal />}
    </div>
  );
}

export default AmazonCloneApp;