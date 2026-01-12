import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API, AuthContext } from '../App';
import { Truck, LogOut, Package, MapPin, Calendar, Phone } from 'lucide-react';
import { toast } from 'sonner';

const TruckLogo = ({ onClick }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 1600);
    if (onClick) onClick();
  };

  return (
    <div className="flex items-center gap-3 cursor-pointer relative overflow-visible" onClick={handleClick}>
      {/* Speed lines/streaks effect */}
      {isAnimating && (
        <>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-yellow-400"
            style={{
              width: '60px',
              animation: 'speedLine1 0.6s ease-out forwards',
              opacity: 0
            }}
          />
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-yellow-400"
            style={{
              width: '80px',
              animation: 'speedLine2 0.7s 0.1s ease-out forwards',
              opacity: 0,
              marginTop: '8px'
            }}
          />
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-yellow-400"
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

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API}/bookings`);
      setBookings(response.data);
    } catch (error) {
      toast.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500';
      case 'pending':
        return 'bg-yellow-400';
      case 'completed':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <TruckLogo onClick={() => navigate('/')} />
          <button
            onClick={handleLogout}
            className="px-6 py-2 border-2 border-gray-900 text-gray-900 font-bold hover:bg-gray-100 transition-colors duration-200 flex items-center gap-2"
            data-testid="logout-btn"
            style={{ fontFamily: 'Chivo, sans-serif' }}
          >
            <LogOut className="w-5 h-5" />
            LOGOUT
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* User Info */}
        <div className="bg-white border border-gray-200 p-8 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h2 
                className="text-3xl font-black tracking-tight mb-2" 
                style={{ fontFamily: 'Chivo, sans-serif' }}
                data-testid="dashboard-welcome"
              >
                WELCOME, {user?.name.toUpperCase()}
              </h2>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                {user?.email}
              </p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-yellow-400 text-black font-bold hover:bg-yellow-500 transition-colors duration-200"
              data-testid="new-booking-btn"
              style={{ fontFamily: 'Chivo, sans-serif' }}
            >
              NEW BOOKING
            </button>
          </div>
        </div>

        {/* Bookings Section */}
        <div>
          <h3 
            className="text-2xl font-black tracking-tight mb-6" 
            style={{ fontFamily: 'Chivo, sans-serif' }}
            data-testid="bookings-title"
          >
            YOUR BOOKINGS
          </h3>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>Loading bookings...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="bg-white border border-gray-200 p-12 text-center" data-testid="no-bookings-message">
              <Package className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                No bookings yet. Start by booking your first truck!
              </p>
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-gray-900 text-white font-bold hover:bg-gray-800 transition-colors duration-200"
                data-testid="start-booking-btn"
                style={{ fontFamily: 'Chivo, sans-serif' }}
              >
                BOOK A TRUCK
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div 
                  key={booking.id} 
                  className="bg-white border border-gray-200 hover:border-gray-900 transition-colors duration-200"
                  data-testid={`booking-card-${booking.id}`}
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-gray-900 text-white p-3">
                          <Truck className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 
                            className="text-xl font-bold uppercase" 
                            style={{ fontFamily: 'Chivo, sans-serif' }}
                          >
                            {booking.truck_type} TRUCK
                          </h4>
                          <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                            Booking ID: {booking.id.slice(0, 8)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span 
                          className={`px-4 py-1 text-sm font-bold uppercase ${getStatusColor(booking.status)} text-white`}
                          style={{ fontFamily: 'Chivo, sans-serif' }}
                          data-testid={`booking-status-${booking.id}`}
                        >
                          {booking.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                        <div>
                          <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>Pickup</p>
                          <p className="font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>{booking.pickup_location}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                        <div>
                          <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>Drop</p>
                          <p className="font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>{booking.drop_location}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-gray-400" />
                        <span className="text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                          {booking.pickup_date} at {booking.pickup_time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-5 h-5 text-gray-400" />
                        <span className="text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                          {booking.contact_phone}
                        </span>
                      </div>
                      <div className="flex items-center justify-end">
                        <span className="text-xl font-bold" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                          ₹{booking.price}
                        </span>
                      </div>
                    </div>

                    {booking.notes && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                          <strong>Notes:</strong> {booking.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;