import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Instagram, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroSlides = [
    {
      id: 1,
      title: 'The Finest Biryanis',
      subtitle: 'take a sip of our innovative drinks',
      description: 'From the delicious food to wonderful flavors, Bhagara Khana\'s offer is guaranteed to satisfy all of your taste buds',
      image: 'https://images.unsplash.com/photo-1691171047439-4b39b58b4766?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwxfHxIeWRlcmFiYWRpJTIwYmlyeWFuaXxlbnwwfHx8fDE3NjkwNjA4MzN8MA&ixlib=rb-4.1.0&q=85'
    },
    {
      id: 2,
      title: 'Authentic Telangana Flavours',
      subtitle: 'delivered fresh to your doorstep',
      description: 'Experience the rich taste of traditional Hyderabadi biryani and wedding-style dishes, crafted with love',
      image: 'https://images.pexels.com/photos/34159112/pexels-photo-34159112.jpeg'
    },
    {
      id: 3,
      title: 'Traditional Recipes',
      subtitle: 'passed down through generations',
      description: 'Every dish prepared with the same care and love as a home-cooked meal using authentic spices',
      image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwYmlyeWFuaXxlbnwwfHx8fDE3NjkwNjA4Njd8MA&ixlib=rb-4.1.0&q=85'
    }
  ];

  const menuItems = [
    { name: 'HYDERABADI CHICKEN BIRYANI', price: '₹180', description: 'Aromatic basmati rice, tender chicken, authentic spices' },
    { name: 'PAN SEARED MUTTON BIRYANI', price: '₹280', description: 'Premium mutton, fragrant rice, wedding-style preparation' },
    { name: 'TELANGANA CHICKEN CURRY', price: '₹160', description: 'Spicy tangy curry, traditional Telangana spices, coconut' },
    { name: 'BAKED VEG BIRYANI', price: '₹140', description: 'Fresh vegetables, paneer, aromatic basmati rice' },
    { name: 'SPECIAL WEDDING THALI', price: '₹200', description: 'Complete meal with curry, dal, rice, roti, accompaniments' },
    { name: 'GRAND FEAST COMBO', price: '₹350', description: 'Biryanis, curries, special items - perfect for celebrations' },
    { name: 'GONGURA MUTTON', price: '₹220', description: 'Tangy sorrel leaves, tender mutton, Telangana specialty' },
    { name: 'BAGARA BAINGAN', price: '₹130', description: 'Signature eggplant curry, peanut sesame gravy' }
  ];

  const specialties = [
    {
      title: 'Our Best Specialties',
      subtitle: 'Recommendations',
      description: 'From authentic Hyderabadi biryanis to traditional Telangana curries, every dish is crafted with premium ingredients and time-honored recipes that have been perfected over generations.',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwyfHxJbmRpYW4lMjBjdXJyeXxlbnwwfHx8fDE3NjkwNjA4ODF8MA&ixlib=rb-4.1.0&q=85'
    }
  ];

  const testimonials = [
    {
      quote: 'The biryani here is absolutely divine. It reminds me of my grandmother\'s cooking. The flavors are authentic, the portions are generous, and the delivery is always on time.',
      author: 'Rajesh Kumar',
      role: 'Food Enthusiast'
    },
    {
      quote: 'Best mutton biryani in Habsiguda! The meat is so tender and the rice is perfectly cooked. The wedding-style curry is a must-try. Highly recommended!',
      author: 'Priya Sharma',
      role: 'Regular Customer'
    },
    {
      quote: 'Authentic Telangana flavors at their best. The gongura mutton and bagara baingan are exceptional. Finally found a place that serves real home-style cooking.',
      author: 'Mohammed Azam',
      role: 'Food Critic'
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Auto-advance hero slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-dark-teal text-gold-light">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/95 via-dark-teal/95 to-dark-teal/90 backdrop-blur-md border-b border-gold/40 shadow-2xl">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 animate-slideIn">
              <div className="w-12 h-12 border-2 border-gold flex items-center justify-center bg-dark-teal/80 shadow-lg">
                <span className="text-2xl">🍛</span>
              </div>
              <h1 className="text-xl tracking-widest font-light text-white drop-shadow-lg">BHAGARA KHANA</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-white hover:text-gold transition-all duration-300 tracking-wider text-sm font-medium border-b-2 border-gold">HOME</a>
              <button onClick={() => scrollToSection('about')} className="text-white hover:text-gold transition-all duration-300 tracking-wider text-sm font-medium hover:scale-110">ABOUT</button>
              <button onClick={() => scrollToSection('menu')} className="text-white hover:text-gold transition-all duration-300 tracking-wider text-sm font-medium hover:scale-110">MENU</button>
              <button onClick={() => scrollToSection('reviews')} className="text-white hover:text-gold transition-all duration-300 tracking-wider text-sm font-medium hover:scale-110">REVIEWS</button>
              <button onClick={() => scrollToSection('contact')} className="text-white hover:text-gold transition-all duration-300 tracking-wider text-sm font-medium hover:scale-110">CONTACT</button>
            </nav>
            <button className="md:hidden text-gold hover:text-white transition-colors">
              <div className="space-y-1.5">
                <span className="block w-6 h-0.5 bg-gold"></span>
                <span className="block w-6 h-0.5 bg-gold"></span>
                <span className="block w-6 h-0.5 bg-gold"></span>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Slider */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent z-10"></div>
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="container mx-auto px-6">
                <div className="max-w-2xl animate-fadeInUp">
                  <div className="mb-6 flex items-center">
                    <span className="text-gold text-sm tracking-widest font-light italic animate-slideInLeft">
                      {slide.subtitle}
                    </span>
                  </div>
                  <h2 className="text-6xl md:text-8xl font-light tracking-wider text-white mb-8 leading-tight drop-shadow-2xl">
                    {slide.title.split(' ').map((word, i) => (
                      <span 
                        key={i} 
                        className="block animate-slideInLeft"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      >
                        {word}
                      </span>
                    ))}
                  </h2>
                  <p className="text-lg text-white leading-relaxed mb-10 max-w-xl drop-shadow-lg animate-fadeIn" style={{ animationDelay: '0.4s' }}>
                    {slide.description}
                  </p>
                  <Button 
                    variant="outline" 
                    className="border-2 border-gold text-gold hover:bg-gold hover:text-dark-teal transition-all duration-300 px-8 py-6 text-sm tracking-widest font-medium hover:scale-105 hover:shadow-2xl animate-fadeIn"
                    style={{ animationDelay: '0.6s' }}
                  >
                    VIEW MORE
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 z-30 text-white hover:text-gold transition-colors drop-shadow-lg"
        >
          <ChevronLeft className="w-12 h-12" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 z-30 text-white hover:text-gold transition-colors drop-shadow-lg"
        >
          <ChevronRight className="w-12 h-12" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`text-sm tracking-wider font-medium ${
                index === currentSlide ? 'text-gold' : 'text-white/70'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-darker-teal">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-gold-light text-sm tracking-widest mb-4 font-light italic animate-fadeIn">Our Story</p>
            <div className="flex items-center justify-center gap-4 mb-8 animate-scaleIn" style={{ animationDelay: '0.2s' }}>
              <span className="text-gold text-xl animate-pulse">✕✕</span>
              <h3 className="text-5xl md:text-6xl font-light tracking-wider text-gold">ABOUT US</h3>
              <span className="text-gold text-xl animate-pulse">✕✕</span>
            </div>
            <p className="text-gold-light leading-relaxed text-lg mb-6 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
              At Bhagara Khana, we bring the authentic taste of Telangana and Hyderabadi wedding-style cuisine right to your doorstep. Our recipes have been passed down through generations, each dish prepared with the same care and love as a home-cooked meal.
            </p>
            <p className="text-gold-light leading-relaxed text-lg animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
              We source only the finest ingredients - premium basmati rice, fresh spices ground daily, and quality meat from trusted suppliers. Every biryani is slow-cooked to perfection, every curry simmered with patience, ensuring that each bite transports you to the heart of Hyderabad's rich culinary heritage.
            </p>
          </div>

          {/* Image Grid with Decorative Pattern */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="h-96 overflow-hidden animate-slideInLeft" style={{ animationDelay: '0.8s' }}>
              <img
                src="https://images.unsplash.com/photo-1710091691802-7dedb8af9a77?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBjdXJyeXxlbnwwfHx8fDE3NjkwNjA4ODF8MA&ixlib=rb-4.1.0&q=85"
                alt="Restaurant Interior"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="h-96 flex items-center justify-center animate-scaleIn" style={{ animationDelay: '1s' }}>
              <svg className="w-full h-full opacity-30" viewBox="0 0 200 400">
                {[...Array(8)].map((_, row) => (
                  [...Array(4)].map((_, col) => (
                    <path
                      key={`${row}-${col}`}
                      d={`M ${25 + col * 50} ${25 + row * 50} L ${50 + col * 50} ${50 + row * 50} L ${25 + col * 50} ${75 + row * 50} L ${0 + col * 50} ${50 + row * 50} Z`}
                      fill="none"
                      stroke="#d4a574"
                      strokeWidth="0.5"
                    />
                  ))
                ))}
              </svg>
            </div>
            <div className="h-96 overflow-hidden animate-slideInRight" style={{ animationDelay: '0.8s' }}>
              <img
                src="https://images.pexels.com/photos/33947401/pexels-photo-33947401.jpeg"
                alt="Food Preparation"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="py-24 bg-dark-teal">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="h-[600px]">
              <img
                src={specialties[0].image}
                alt="Specialty Dish"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-gold-light text-sm tracking-widest mb-4 font-light italic">{specialties[0].subtitle}</p>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-gold text-xl">✕✕</span>
                <h3 className="text-4xl md:text-5xl font-light tracking-wider text-gold">{specialties[0].title}</h3>
                <span className="text-gold text-xl">✕✕</span>
              </div>
              <p className="text-gold-light leading-relaxed text-lg mb-10">
                {specialties[0].description}
              </p>
              <Button 
                variant="outline" 
                className="border-2 border-gold text-gold hover:bg-gold hover:text-dark-teal transition-all px-8 py-4 text-sm tracking-widest"
              >
                VIEW ALL
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-darker-teal">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-gold-light text-sm tracking-widest mb-4 font-light italic">Special selection</p>
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="text-gold text-xl">✕✕</span>
              <h3 className="text-5xl md:text-6xl font-light tracking-wider text-gold">FROM OUR MENU</h3>
              <span className="text-gold text-xl">✕✕</span>
            </div>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
              {menuItems.map((item, index) => (
                <div key={index} className="border-b border-gold-dark/20 pb-6">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-gold tracking-widest text-sm font-light flex-1">{item.name}</h4>
                    <div className="flex-1 border-b border-dotted border-gold-dark/30 mx-3 mb-2"></div>
                    <span className="text-gold text-lg">{item.price}</span>
                  </div>
                  <p className="text-gold-light text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
              <Button 
                variant="outline" 
                className="border-2 border-gold text-gold hover:bg-gold hover:text-dark-teal transition-all px-8 py-4 text-sm tracking-widest"
              >
                VIEW ALL
              </Button>
            </div>
          </div>

          {/* Decorative Pattern */}
          <div className="mt-16 flex justify-start">
            <svg className="w-32 h-64 opacity-20" viewBox="0 0 100 200">
              {[...Array(4)].map((_, row) => (
                [...Array(2)].map((_, col) => (
                  <path
                    key={`${row}-${col}`}
                    d={`M ${25 + col * 50} ${25 + row * 50} L ${50 + col * 50} ${50 + row * 50} L ${25 + col * 50} ${75 + row * 50} L ${0 + col * 50} ${50 + row * 50} Z`}
                    fill="none"
                    stroke="#d4a574"
                    strokeWidth="0.5"
                  />
                ))
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="reviews" className="py-24 bg-dark-teal relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="text-gold text-9xl font-serif absolute -top-8 -left-4 opacity-30">"</div>
              <div className="relative z-10 pl-12">
                <p className="text-gold-light text-lg leading-relaxed italic mb-8">
                  {testimonials[currentTestimonial].quote}
                </p>
                <div>
                  <p className="text-gold tracking-widest text-sm mb-1">{testimonials[currentTestimonial].author}</p>
                  <p className="text-gold-light text-sm">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
              
              {/* Testimonial Navigation */}
              <div className="flex gap-6 mt-8 pl-12">
                <button
                  onClick={prevTestimonial}
                  className="text-gold hover:text-gold-light transition-colors text-sm tracking-wider"
                >
                  ← PREV
                </button>
                <span className="text-gold-dark">|</span>
                <button
                  onClick={nextTestimonial}
                  className="text-gold hover:text-gold-light transition-colors text-sm tracking-wider"
                >
                  NEXT →
                </button>
              </div>
            </div>
            <div className="h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1719239885399-f87d992e0f18?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwzfHxjaGlja2VuJTIwYmlyeWFuaXxlbnwwfHx8fDE3NjkwNjA4Njd8MA&ixlib=rb-4.1.0&q=85"
                alt="Delicious Food"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Order Section */}
      <section id="contact" className="py-32 bg-darker-teal">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gold-light text-sm tracking-widest mb-4 font-light italic">Order Now</p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="text-gold text-xl">✕✕</span>
            <h3 className="text-4xl md:text-5xl font-light tracking-wider text-gold">AVAILABLE ON</h3>
            <span className="text-gold text-xl">✕✕</span>
          </div>
          <p className="text-gold-light text-lg mb-12 max-w-2xl mx-auto">
            Experience authentic Hyderabadi flavors delivered fresh to your doorstep. Order now through your favorite platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              variant="outline" 
              className="border-2 border-gold text-gold hover:bg-gold hover:text-dark-teal transition-all px-12 py-6 text-sm tracking-widest"
            >
              ORDER ON ZOMATO
            </Button>
            <Button 
              variant="outline" 
              className="border-2 border-gold text-gold hover:bg-gold hover:text-dark-teal transition-all px-12 py-6 text-sm tracking-widest"
            >
              ORDER ON SWIGGY
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-teal border-t border-gold-dark/20 py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Contact Info */}
            <div>
              <h4 className="text-gold tracking-widest text-sm mb-6">BHAGARA KHANA</h4>
              <div className="space-y-4 text-gold-light text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-1" />
                  <p>Habsiguda, Hyderabad<br />Telangana, India</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                  <p>+91 98765 43210</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-gold flex-shrink-0" />
                  <p>11:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-gold tracking-widest text-sm mb-6">NAVIGATION</h4>
              <ul className="space-y-3 text-gold-light text-sm">
                <li><a href="#" className="hover:text-gold transition-colors">Home</a></li>
                <li><button onClick={() => scrollToSection('menu')} className="hover:text-gold transition-colors">Menu</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-gold transition-colors">About</button></li>
                <li><button onClick={() => scrollToSection('reviews')} className="hover:text-gold transition-colors">Reviews</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-gold transition-colors">Contact</button></li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="text-gold tracking-widest text-sm mb-6">FOLLOW US</h4>
              <p className="text-gold-light text-sm mb-4">Stay updated with our latest dishes and special offers</p>
              <a 
                href="#" 
                className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm"
              >
                <Instagram className="w-5 h-5" />
                <span>@bhagara_khana</span>
              </a>
            </div>
          </div>

          <div className="border-t border-gold-dark/20 pt-8 text-center">
            <p className="text-gold-light text-sm">© 2025 Bhagara Khana. All rights reserved. Crafted with ♥ in Hyderabad</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full border-2 border-gold text-gold hover:bg-gold hover:text-dark-teal transition-all flex items-center justify-center z-40"
      >
        ↑
      </button>
    </div>
  );
};

export default HomePage;