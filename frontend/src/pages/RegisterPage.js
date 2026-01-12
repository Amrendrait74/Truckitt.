import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { API, AuthContext } from '../App';
import { Truck, Mail, Lock, User, Phone } from 'lucide-react';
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

const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API}/auth/register`, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      });
      
      login(response.data.access_token, response.data.user);
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <TruckLogo onClick={() => navigate('/')} />
        </div>
      </div>

      {/* Register Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white border border-gray-200 p-8">
            <h2 
              className="text-3xl font-black tracking-tight mb-2" 
              style={{ fontFamily: 'Chivo, sans-serif' }}
              data-testid="register-title"
            >
              REGISTER
            </h2>
            <p className="text-gray-600 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
              Create your account to start booking
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="name" 
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full h-12 pl-11 pr-4 border-2 border-gray-200 bg-gray-50 focus:border-gray-900 focus:outline-none transition-colors duration-200"
                    placeholder="John Doe"
                    required
                    data-testid="register-name-input"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  />
                </div>
              </div>

              <div>
                <label 
                  htmlFor="email" 
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full h-12 pl-11 pr-4 border-2 border-gray-200 bg-gray-50 focus:border-gray-900 focus:outline-none transition-colors duration-200"
                    placeholder="your@email.com"
                    required
                    data-testid="register-email-input"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  />
                </div>
              </div>

              <div>
                <label 
                  htmlFor="phone" 
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full h-12 pl-11 pr-4 border-2 border-gray-200 bg-gray-50 focus:border-gray-900 focus:outline-none transition-colors duration-200"
                    placeholder="+91 XXXXXXXXXX"
                    required
                    data-testid="register-phone-input"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  />
                </div>
              </div>

              <div>
                <label 
                  htmlFor="password" 
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full h-12 pl-11 pr-4 border-2 border-gray-200 bg-gray-50 focus:border-gray-900 focus:outline-none transition-colors duration-200"
                    placeholder="••••••••"
                    required
                    minLength={6}
                    data-testid="register-password-input"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  />
                </div>
              </div>

              <div>
                <label 
                  htmlFor="confirmPassword" 
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full h-12 pl-11 pr-4 border-2 border-gray-200 bg-gray-50 focus:border-gray-900 focus:outline-none transition-colors duration-200"
                    placeholder="••••••••"
                    required
                    data-testid="register-confirm-password-input"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-yellow-400 text-black font-bold hover:bg-yellow-500 disabled:bg-gray-400 transition-colors duration-200"
                data-testid="register-submit-btn"
                style={{ fontFamily: 'Chivo, sans-serif' }}
              >
                {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                Already have an account?{' '}
                <Link 
                  to="/login" 
                  className="text-gray-900 font-bold hover:underline"
                  data-testid="register-login-link"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;