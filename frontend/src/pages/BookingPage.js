import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API } from '../App';
import { Truck, MapPin, Calendar, Clock, Phone, FileText, ArrowLeft } from 'lucide-react';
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

const BookingPage = () => {
  const { truckType } = useParams();
  const navigate = useNavigate();
  const [truck, setTruck] = useState(null);
  const [formData, setFormData] = useState({
    pickup_location: '',
    drop_location: '',
    pickup_date: '',
    pickup_time: '',
    contact_phone: '',
    notes: ''
  });
  const [estimate, setEstimate] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTruckDetails();
  }, [truckType]);

  useEffect(() => {
    if (formData.pickup_location && formData.drop_location) {
      fetchEstimate();
    }
  }, [formData.pickup_location, formData.drop_location]);

  const fetchTruckDetails = async () => {
    try {
      const response = await axios.get(`${API}/trucks`);
      const selectedTruck = response.data.find(t => t.type === truckType);
      setTruck(selectedTruck);
    } catch (error) {
      console.error('Error fetching truck details:', error);
    }
  };

  const fetchEstimate = async () => {
    try {
      const response = await axios.post(`${API}/bookings/estimate`, {
        truck_type: truckType,
        pickup_location: formData.pickup_location,
        drop_location: formData.drop_location
      });
      setEstimate(response.data);
    } catch (error) {
      console.error('Error fetching estimate:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${API}/bookings`, {
        ...formData,
        truck_type: truckType
      });
      
      toast.success('Booking confirmed successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!truck) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <TruckLogo onClick={() => navigate('/')} />
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-2 border-2 border-gray-900 text-gray-900 font-bold hover:bg-gray-100 transition-colors duration-200"
            data-testid="header-dashboard-btn"
            style={{ fontFamily: 'Chivo, sans-serif' }}
          >
            DASHBOARD
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8"
          data-testid="back-btn"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Truck Details */}
          <div>
            <div className="bg-white border border-gray-200 mb-6">
              <img 
                src={truck.image_url} 
                alt={truck.name} 
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h2 
                  className="text-3xl font-black tracking-tight mb-2 uppercase" 
                  style={{ fontFamily: 'Chivo, sans-serif' }}
                  data-testid="booking-truck-title"
                >
                  {truck.name}
                </h2>
                <p className="text-gray-600 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {truck.description}
                </p>
                <div className="space-y-2" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-600">Capacity:</span>
                    <span className="font-medium">{truck.capacity}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-600">Dimensions:</span>
                    <span className="font-medium">{truck.dimensions}</span>
                  </div>
                  <div className="flex justify-between pb-2">
                    <span className="text-gray-600">Base Price:</span>
                    <span className="font-bold">₹{truck.base_price}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Price Estimate */}
            {estimate && (
              <div className="bg-yellow-400 border border-gray-900 p-6" data-testid="price-estimate-card">
                <h3 
                  className="text-xl font-black mb-4" 
                  style={{ fontFamily: 'Chivo, sans-serif' }}
                >
                  PRICE ESTIMATE
                </h3>
                <div className="space-y-2" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  <div className="flex justify-between">
                    <span>Base Price:</span>
                    <span>₹{estimate.base_price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Distance Charge:</span>
                    <span>₹{estimate.distance_charge}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold pt-2 border-t-2 border-black">
                    <span>Total:</span>
                    <span data-testid="estimated-price">₹{estimate.estimated_price}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Booking Form */}
          <div className="bg-white border border-gray-200 p-8">
            <h2 
              className="text-3xl font-black tracking-tight mb-6" 
              style={{ fontFamily: 'Chivo, sans-serif' }}
              data-testid="booking-form-title"
            >
              BOOKING DETAILS
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="pickup_location" 
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Pickup Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="pickup_location"
                    name="pickup_location"
                    type="text"
                    value={formData.pickup_location}
                    onChange={handleChange}
                    className="w-full h-12 pl-11 pr-4 border-2 border-gray-200 bg-gray-50 focus:border-gray-900 focus:outline-none transition-colors duration-200"
                    placeholder="Enter pickup address"
                    required
                    data-testid="pickup-location-input"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  />
                </div>
              </div>

              <div>
                <label 
                  htmlFor="drop_location" 
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Drop Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="drop_location"
                    name="drop_location"
                    type="text"
                    value={formData.drop_location}
                    onChange={handleChange}
                    className="w-full h-12 pl-11 pr-4 border-2 border-gray-200 bg-gray-50 focus:border-gray-900 focus:outline-none transition-colors duration-200"
                    placeholder="Enter drop address"
                    required
                    data-testid="drop-location-input"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label 
                    htmlFor="pickup_date" 
                    className="block text-sm font-medium mb-2"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Pickup Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="pickup_date"
                      name="pickup_date"
                      type="date"
                      value={formData.pickup_date}
                      onChange={handleChange}
                      className="w-full h-12 pl-11 pr-4 border-2 border-gray-200 bg-gray-50 focus:border-gray-900 focus:outline-none transition-colors duration-200"
                      required
                      data-testid="pickup-date-input"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                </div>

                <div>
                  <label 
                    htmlFor="pickup_time" 
                    className="block text-sm font-medium mb-2"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Pickup Time
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="pickup_time"
                      name="pickup_time"
                      type="time"
                      value={formData.pickup_time}
                      onChange={handleChange}
                      className="w-full h-12 pl-11 pr-4 border-2 border-gray-200 bg-gray-50 focus:border-gray-900 focus:outline-none transition-colors duration-200"
                      required
                      data-testid="pickup-time-input"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label 
                  htmlFor="contact_phone" 
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Contact Phone
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="contact_phone"
                    name="contact_phone"
                    type="tel"
                    value={formData.contact_phone}
                    onChange={handleChange}
                    className="w-full h-12 pl-11 pr-4 border-2 border-gray-200 bg-gray-50 focus:border-gray-900 focus:outline-none transition-colors duration-200"
                    placeholder="+91 XXXXXXXXXX"
                    required
                    data-testid="contact-phone-input"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  />
                </div>
              </div>

              <div>
                <label 
                  htmlFor="notes" 
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Additional Notes (Optional)
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full h-24 pl-11 pr-4 pt-3 border-2 border-gray-200 bg-gray-50 focus:border-gray-900 focus:outline-none transition-colors duration-200 resize-none"
                    placeholder="Any special instructions or requirements"
                    data-testid="notes-input"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-yellow-400 text-black font-bold hover:bg-yellow-500 disabled:bg-gray-400 transition-colors duration-200"
                data-testid="confirm-booking-btn"
                style={{ fontFamily: 'Chivo, sans-serif' }}
              >
                {loading ? 'CONFIRMING...' : 'CONFIRM BOOKING'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;