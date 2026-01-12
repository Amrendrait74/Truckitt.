import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API, AuthContext } from '../App';
import { Truck, ArrowRight, Clock, Shield, MapPin } from 'lucide-react';

const TruckLogo = () => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 1600);
  };

  return (
    <div className="flex items-center gap-3 cursor-pointer relative overflow-visible" onClick={handleClick}>
      {/* Speed lines/streaks effect */}
      {isAnimating && (
        <>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-yellow-400 animate-speed-line-1"
            style={{
              width: '60px',
              animation: 'speedLine1 0.6s ease-out forwards',
              opacity: 0
            }}
          />
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-yellow-400 animate-speed-line-2"
            style={{
              width: '80px',
              animation: 'speedLine2 0.7s 0.1s ease-out forwards',
              opacity: 0,
              marginTop: '8px'
            }}
          />
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-yellow-400 animate-speed-line-3"
            style={{
              width: '50px',
              animation: 'speedLine3 0.5s 0.15s ease-out forwards',
              opacity: 0,
              marginTop: '-8px'
            }}
          />
          {/* Smoke/dust particles */}
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gray-400"
            style={{
              animation: 'particle1 0.8s ease-out forwards',
              opacity: 0
            }}
          />
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gray-300"
            style={{
              animation: 'particle2 0.9s 0.1s ease-out forwards',
              opacity: 0
            }}
          />
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-gray-500"
            style={{
              animation: 'particle3 0.7s 0.05s ease-out forwards',
              opacity: 0
            }}
          />
        </>
      )}
      
      {/* Truck with motion blur */}
      <div className="relative">
        <Truck 
          className={`w-8 h-8 relative z-10 ${isAnimating ? 'animate-truck-speed' : ''}`}
          style={{
            filter: isAnimating ? 'drop-shadow(0 0 8px rgba(250, 204, 21, 0.6))' : 'none',
            transition: 'filter 0.3s ease'
          }}
        />
        {/* Motion blur trail */}
        {isAnimating && (
          <>
            <Truck 
              className="w-8 h-8 absolute top-0 left-0 opacity-30"
              style={{
                animation: 'trail1 0.6s ease-out forwards'
              }}
            />
            <Truck 
              className="w-8 h-8 absolute top-0 left-0 opacity-20"
              style={{
                animation: 'trail2 0.7s ease-out forwards'
              }}
            />
          </>
        )}
      </div>
      
      {/* Text with vanish effect */}
      <h1 
        className={`text-2xl font-black tracking-tight transition-all duration-500 ${
          isAnimating ? 'opacity-0 -translate-x-8 scale-90' : 'opacity-100 translate-x-0 scale-100'
        }`}
        style={{ fontFamily: 'Chivo, sans-serif' }}
      >
        TruckIt.
      </h1>

      <style jsx>{`
        @keyframes truck-speed {
          0% {
            transform: translateX(0) scale(1);
          }
          30% {
            transform: translateX(15px) scale(1.1);
          }
          60% {
            transform: translateX(120px) scale(1.15);
          }
          100% {
            transform: translateX(0) scale(1);
          }
        }

        @keyframes speedLine1 {
          0% {
            opacity: 0;
            transform: translateX(0) scaleX(0);
          }
          30% {
            opacity: 0.8;
            transform: translateX(20px) scaleX(1);
          }
          100% {
            opacity: 0;
            transform: translateX(80px) scaleX(0.3);
          }
        }

        @keyframes speedLine2 {
          0% {
            opacity: 0;
            transform: translateX(0) scaleX(0);
          }
          30% {
            opacity: 0.6;
            transform: translateX(25px) scaleX(1);
          }
          100% {
            opacity: 0;
            transform: translateX(100px) scaleX(0.2);
          }
        }

        @keyframes speedLine3 {
          0% {
            opacity: 0;
            transform: translateX(0) scaleX(0);
          }
          30% {
            opacity: 0.7;
            transform: translateX(15px) scaleX(1);
          }
          100% {
            opacity: 0;
            transform: translateX(70px) scaleX(0.4);
          }
        }

        @keyframes particle1 {
          0% {
            opacity: 0.8;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-30px, 5px) scale(0.3);
          }
        }

        @keyframes particle2 {
          0% {
            opacity: 0.7;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-40px, -8px) scale(0.2);
          }
        }

        @keyframes particle3 {
          0% {
            opacity: 0.9;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-25px, 3px) scale(0.1);
          }
        }

        @keyframes trail1 {
          0% {
            opacity: 0.3;
            transform: translateX(0);
          }
          100% {
            opacity: 0;
            transform: translateX(-20px);
          }
        }

        @keyframes trail2 {
          0% {
            opacity: 0.2;
            transform: translateX(0);
          }
          100% {
            opacity: 0;
            transform: translateX(-30px);
          }
        }

        .animate-truck-speed {
          animation: truck-speed 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        }
      `}</style>
    </div>
  );
};

const LandingPage = () => {
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);
  const [trucks, setTrucks] = useState([]);

  useEffect(() => {
    fetchTrucks();
  }, []);

  const fetchTrucks = async () => {
    try {
      const response = await axios.get(`${API}/trucks`);
      setTrucks(response.data);
    } catch (error) {
      console.error('Error fetching trucks:', error);
    }
  };

  const handleBookNow = (truckType) => {
    if (token) {
      navigate(`/book/${truckType}`);
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <TruckLogo />
          <div className="flex gap-4">
            {token ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="px-6 py-2 bg-gray-900 text-white font-bold hover:bg-gray-800 transition-colors duration-200"
                data-testid="nav-dashboard-btn"
                style={{ fontFamily: 'Chivo, sans-serif' }}
              >
                DASHBOARD
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="px-6 py-2 border-2 border-gray-900 text-gray-900 font-bold hover:bg-gray-100 transition-colors duration-200"
                  data-testid="nav-login-btn"
                  style={{ fontFamily: 'Chivo, sans-serif' }}
                >
                  LOGIN
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="px-6 py-2 bg-yellow-400 text-black font-bold hover:bg-yellow-500 transition-colors duration-200"
                  data-testid="nav-register-btn"
                  style={{ fontFamily: 'Chivo, sans-serif' }}
                >
                  REGISTER
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[600px] bg-gray-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1638368885492-7df8ff32920d?crop=entropy&cs=srgb&fm=jpg&q=85" 
          alt="Logistics Warehouse" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center">
          <h1 
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight mb-6"
            style={{ fontFamily: 'Chivo, sans-serif' }}
            data-testid="hero-title"
          >
            MOVE CARGO.<br/>NO LIMITS.
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            Professional truck booking for businesses and individuals. Choose your truck size, book instantly, and track your cargo in real-time.
          </p>
          <button
            onClick={() => {
              document.getElementById('trucks-section').scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-fit px-8 py-4 bg-yellow-400 text-black font-bold hover:bg-yellow-500 transition-colors duration-200 flex items-center gap-2"
            data-testid="hero-cta-btn"
            style={{ fontFamily: 'Chivo, sans-serif' }}
          >
            SELECT TRUCK
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-gray-200" data-testid="feature-instant">
              <Clock className="w-12 h-12 mb-4" />
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Chivo, sans-serif' }}>INSTANT BOOKING</h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>Book your truck in seconds. No waiting, no hassle.</p>
            </div>
            <div className="p-8 border border-gray-200" data-testid="feature-track">
              <MapPin className="w-12 h-12 mb-4" />
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Chivo, sans-serif' }}>REAL-TIME TRACKING</h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>Track your cargo from pickup to delivery.</p>
            </div>
            <div className="p-8 border border-gray-200" data-testid="feature-secure">
              <Shield className="w-12 h-12 mb-4" />
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Chivo, sans-serif' }}>SECURE & RELIABLE</h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>Professional drivers and insured transport.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Truck Types */}
      <section id="trucks-section" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 
            className="text-4xl sm:text-5xl font-black tracking-tight mb-12" 
            style={{ fontFamily: 'Chivo, sans-serif' }}
            data-testid="trucks-section-title"
          >
            SELECT YOUR TRUCK
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trucks.map((truck) => (
              <div 
                key={truck.id} 
                className="bg-white border border-gray-200 hover:border-gray-900 transition-colors duration-200"
                data-testid={`truck-card-${truck.type}`}
              >
                <img 
                  src={truck.image_url} 
                  alt={truck.name} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 
                    className="text-xl font-bold mb-2 uppercase" 
                    style={{ fontFamily: 'Chivo, sans-serif' }}
                  >
                    {truck.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {truck.description}
                  </p>
                  <div className="mb-4 text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-600">Capacity:</span>
                      <span className="font-medium">{truck.capacity}</span>
                    </div>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-600">Size:</span>
                      <span className="font-medium">{truck.dimensions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Base Price:</span>
                      <span className="font-bold">₹{truck.base_price}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleBookNow(truck.type)}
                    className="w-full py-3 bg-gray-900 text-white font-bold hover:bg-gray-800 transition-colors duration-200"
                    data-testid={`book-truck-${truck.type}-btn`}
                    style={{ fontFamily: 'Chivo, sans-serif' }}
                  >
                    BOOK NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Truck className="w-8 h-8" />
            <h3 className="text-2xl font-black" style={{ fontFamily: 'Chivo, sans-serif' }}>TruckIt.</h3>
          </div>
          <p className="text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>Professional truck booking service</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;