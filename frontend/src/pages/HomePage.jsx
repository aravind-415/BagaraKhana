import React, { useState, useEffect } from 'react';
import { Star, Phone, MapPin, Clock, ArrowRight, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const popularDishes = [
    {
      id: 1,
      name: 'Chicken Biryani',
      description: 'Aromatic basmati rice layered with tender chicken, slow-cooked with authentic Hyderabadi spices',
      image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwYmlyeWFuaXxlbnwwfHx8fDE3NjkwNjA4Njd8MA&ixlib=rb-4.1.0&q=85',
      price: '₹180'
    },
    {
      id: 2,
      name: 'Mutton Biryani',
      description: 'Premium mutton pieces marinated in secret masala, cooked to perfection with fragrant rice',
      image: 'https://images.unsplash.com/photo-1719239885399-f87d992e0f18?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwzfHxjaGlja2VuJTIwYmlyeWFuaXxlbnwwfHx8fDE3NjkwNjA4Njd8MA&ixlib=rb-4.1.0&q=85',
      price: '₹280'
    },
    {
      id: 3,
      name: 'Telangana Chicken Curry',
      description: 'Spicy and tangy chicken curry made with traditional Telangana spices and fresh coconut',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwyfHxJbmRpYW4lMjBjdXJyeXxlbnwwfHx8fDE3NjkwNjA4ODF8MA&ixlib=rb-4.1.0&q=85',
      price: '₹160'
    },
    {
      id: 4,
      name: 'Veg Biryani',
      description: 'Fresh vegetables and paneer cooked with aromatic spices and basmati rice',
      image: 'https://images.pexels.com/photos/33947401/pexels-photo-33947401.jpeg',
      price: '₹140'
    },
    {
      id: 5,
      name: 'Special Thali',
      description: 'Complete meal with curry, dal, rice, roti, and accompaniments - authentic home-style taste',
      image: 'https://images.unsplash.com/photo-1710091691802-7dedb8af9a77?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBjdXJyeXxlbnwwfHx8fDE3NjkwNjA4ODF8MA&ixlib=rb-4.1.0&q=85',
      price: '₹200'
    },
    {
      id: 6,
      name: 'Wedding Style Feast',
      description: 'Grand combination of biryanis, curries, and special items - perfect for celebrations',
      image: 'https://images.pexels.com/photos/29850004/pexels-photo-29850004.jpeg',
      price: '₹350'
    }
  ];

  const reviews = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      rating: 5,
      comment: 'Best biryani in Habsiguda! The taste is exactly like home-cooked food. Generous portions and quick delivery.',
      date: 'January 2025'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      rating: 5,
      comment: 'Authentic Telangana flavours! The mutton biryani is incredibly tender and flavorful. Worth every rupee!',
      date: 'January 2025'
    },
    {
      id: 3,
      name: 'Mohammed Azam',
      rating: 5,
      comment: 'Amazing food quality and taste. The wedding-style curry reminds me of my grandmother\'s cooking. Highly recommended!',
      date: 'December 2024'
    }
  ];

  const features = [
    {
      icon: '🍚',
      title: 'Freshly Prepared',
      description: 'Every dish cooked fresh to order with premium ingredients'
    },
    {
      icon: '👨‍🍳',
      title: 'Authentic Recipes',
      description: 'Traditional Hyderabadi & Telangana wedding-style cooking'
    },
    {
      icon: '💰',
      title: 'Great Value',
      description: 'Generous portions at affordable prices for everyone'
    },
    {
      icon: '🚀',
      title: 'Fast Delivery',
      description: 'Quick delivery in Habsiguda and nearby areas'
    }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-amber-100 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-maroon-600">🍛</div>
              <h1 className="text-2xl font-bold text-maroon-700">Bhagara Khana</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('dishes')} className="text-gray-700 hover:text-maroon-600 transition-colors font-medium">
                Menu
              </button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-maroon-600 transition-colors font-medium">
                About
              </button>
              <button onClick={() => scrollToSection('reviews')} className="text-gray-700 hover:text-maroon-600 transition-colors font-medium">
                Reviews
              </button>
              <Button className="bg-maroon-600 hover:bg-maroon-700 text-white">
                Order Now
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-maroon-900/80 via-maroon-800/70 to-amber-900/60 z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1691171047439-4b39b58b4766?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwxfHxIeWRlcmFiYWRpJTIwYmlyeWFuaXxlbnwwfHx8fDE3NjkwNjA4MzN8MA&ixlib=rb-4.1.0&q=85"
            alt="Authentic Hyderabadi Biryani"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className={`container mx-auto px-4 z-20 text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Authentic Telangana Flavours,<br />Delivered Fresh
          </h2>
          <p className="text-xl md:text-2xl text-amber-100 mb-8 max-w-3xl mx-auto">
            Experience the rich taste of traditional Hyderabadi biryani and wedding-style dishes,
            crafted with love and authentic recipes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white text-lg px-8 py-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all">
              Order Now <ArrowRight className="ml-2" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollToSection('dishes')} className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-maroon-700 text-lg px-8 py-6 shadow-xl transition-all">
              View Menu
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/70 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-4xl md:text-5xl font-bold text-maroon-700 mb-6">Our Story</h3>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-8"></div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              At <span className="font-bold text-maroon-600">Bhagara Khana</span>, we bring the authentic taste of Telangana and Hyderabadi wedding-style cuisine right to your doorstep. Our recipes have been passed down through generations, each dish prepared with the same care and love as a home-cooked meal.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We source only the finest ingredients - premium basmati rice, fresh spices ground daily, and quality meat from trusted suppliers. Every biryani is slow-cooked to perfection, every curry simmered with patience, ensuring that each bite transports you to the heart of Hyderabad's rich culinary heritage.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Dishes Section */}
      <section id="dishes" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl md:text-5xl font-bold text-maroon-700 mb-4">Our Signature Dishes</h3>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600">Handcrafted with authentic recipes and premium ingredients</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularDishes.map((dish, index) => (
              <Card 
                key={dish.id} 
                className="group overflow-hidden border-2 border-amber-100 hover:border-amber-300 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-2"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.5s ease-out'
                }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-maroon-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                    {dish.price}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h4 className="text-2xl font-bold text-maroon-700 mb-3">{dish.name}</h4>
                  <p className="text-gray-600 leading-relaxed">{dish.description}</p>
                  <Button className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold">
                    Add to Order
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-b from-maroon-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl md:text-5xl font-bold text-maroon-700 mb-4">Why Choose Bhagara Khana</h3>
            <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-bold text-maroon-700 mb-3">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section id="reviews" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl md:text-5xl font-bold text-maroon-700 mb-4">What Our Customers Say</h3>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600">Real reviews from real food lovers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {reviews.map((review) => (
              <Card key={review.id} className="border-2 border-amber-100 hover:border-amber-300 transition-all hover:shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic mb-4 leading-relaxed">"{review.comment}"</p>
                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-bold text-maroon-700">{review.name}</p>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Platforms Section */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-4xl md:text-5xl font-bold text-maroon-700 mb-6">Order Online</h3>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 mb-8">Available on your favorite delivery platforms</p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button size="lg" className="bg-red-500 hover:bg-red-600 text-white text-xl px-12 py-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all">
                Order on Zomato
              </Button>
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white text-xl px-12 py-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all">
                Order on Swiggy
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-maroon-900/90 to-amber-900/80 z-10"></div>
          <img
            src="https://images.pexels.com/photos/34159112/pexels-photo-34159112.jpeg"
            alt="Delicious Food"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 z-20 relative text-center">
          <h3 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Your Craving Deserves<br />Authentic Flavour
          </h3>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            Don't settle for ordinary. Experience the extraordinary taste of traditional Hyderabadi cuisine.
          </p>
          <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white text-xl px-12 py-6 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all">
            Order Now <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-maroon-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div>
              <h4 className="text-2xl font-bold mb-4 text-amber-300">Bhagara Khana</h4>
              <p className="text-amber-100 mb-4">Authentic Hyderabadi & Telangana Cuisine</p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                  <p>Habsiguda, Hyderabad, Telangana</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <p>+91 98765 43210</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <p>Open: 11 AM - 11 PM</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xl font-bold mb-4 text-amber-300">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => scrollToSection('dishes')} className="hover:text-amber-300 transition-colors">
                    Menu
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('about')} className="hover:text-amber-300 transition-colors">
                    About Us
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('reviews')} className="hover:text-amber-300 transition-colors">
                    Reviews
                  </button>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-xl font-bold mb-4 text-amber-300">Follow Us</h4>
              <p className="mb-4">Stay updated with our latest dishes and offers</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-amber-500 hover:bg-amber-600 rounded-full flex items-center justify-center transition-all transform hover:scale-110">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-amber-800 mt-8 pt-8 text-center">
            <p className="text-amber-200">&copy; 2025 Bhagara Khana. All rights reserved. Made with ❤️ in Hyderabad</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;