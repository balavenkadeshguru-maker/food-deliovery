import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  Search,
  Star,
  Clock,
  Truck,
  Users,
  Award,
  ChefHat,
  UtensilsCrossed,
  ArrowRight
} from 'lucide-react';

export default function Home() {
  const { user } = useAuth();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: ChefHat,
      title: 'Expert Chefs',
      description: 'Authentic dishes prepared by experienced chefs from renowned hotels'
    },
    {
      icon: Clock,
      title: 'Quick Delivery',
      description: 'Fresh food delivered to your doorstep in 30 minutes or less'
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'Premium ingredients and hygiene standards maintained across all kitchens'
    },
    {
      icon: Users,
      title: '50K+ Happy Customers',
      description: 'Join thousands of satisfied customers who trust HG BITES'
    }
  ];

  const hotels = [
    {
      name: 'Hotel VRM',
      specialty: 'North Indian & Continental',
      rating: 4.5,
      image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Hotel Gowri',
      specialty: 'South Indian Authentic',
      rating: 4.6,
      image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Hotel Karuda',
      specialty: 'Tandoor & Mughlai',
      rating: 4.4,
      image: 'https://images.pexels.com/photos/8753663/pexels-photo-8753663.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: 'url(https://img.freepik.com/premium-photo/photo-food-delivery-app-with-mobile-phone-food-ordering_933496-52840.jpg)'
          }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />

        <div className={`relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in-up">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              HG BITES
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 animate-fade-in-up animation-delay-200">
            Experience culinary excellence from the finest hotels, delivered fresh to your doorstep
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-400">
            <Link
              to="/menu"
              className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white text-lg font-semibold rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
            >
              <UtensilsCrossed className="w-5 h-5" />
              <span>Explore Menu</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>

            {!user && (
              <Link
                to="/register"
                className="px-8 py-4 border-2 border-white text-white text-lg font-semibold rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105"
              >
                Join HG BITES
              </Link>
            )}
          </div>

          {/* Search Bar */}

        </div>

        {/* Floating Animation Elements */}
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-orange-400 rounded-full animate-ping opacity-75" />
        <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-red-400 rounded-full animate-pulse opacity-60" />
        <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-yellow-400 rounded-full animate-bounce opacity-80" />
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose HG BITES?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              We bring you the best dining experience with quality, speed, and excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`text-center p-6 bg-white dark:bg-gray-700 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hotels Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Partner Hotels
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Curated selection of premium restaurants delivering exceptional cuisine
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {hotels.map((hotel, index) => (
              <div
                key={hotel.name}
                className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{hotel.name}</h3>
                  <p className="text-gray-200 mb-2">{hotel.specialty}</p>
                  <div className="flex items-center space-x-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="font-semibold">{hotel.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white text-lg font-semibold rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105"
            >
              <span>View All Menus</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Order?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Join thousands of satisfied customers and experience the best food delivery service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="px-8 py-4 bg-white text-orange-600 text-lg font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Order Now
            </Link>
            {!user && (
              <Link
                to="/register"
                className="px-8 py-4 border-2 border-white text-white text-lg font-semibold rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105"
              >
                Create Account
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}