import requests
import sys
import json
from datetime import datetime, timedelta

class TruckBookingAPITester:
    def __init__(self, base_url="https://easytruck.preview.emergentagent.com"):
        self.base_url = base_url
        self.token = None
        self.user_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            
            if success:
                self.log_test(name, True)
                try:
                    return True, response.json()
                except:
                    return True, response.text
            else:
                error_msg = f"Expected {expected_status}, got {response.status_code}"
                try:
                    error_detail = response.json()
                    error_msg += f" - {error_detail}"
                except:
                    error_msg += f" - {response.text}"
                self.log_test(name, False, error_msg)
                return False, {}

        except requests.exceptions.RequestException as e:
            self.log_test(name, False, f"Request failed: {str(e)}")
            return False, {}

    def test_user_registration(self):
        """Test user registration"""
        timestamp = datetime.now().strftime('%H%M%S')
        test_user_data = {
            "name": f"Test User {timestamp}",
            "email": f"testuser{timestamp}@example.com",
            "phone": f"+91987654{timestamp[-4:]}",
            "password": "TestPass123!"
        }
        
        success, response = self.run_test(
            "User Registration",
            "POST",
            "auth/register",
            200,
            data=test_user_data
        )
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            self.user_id = response['user']['id']
            print(f"   ✓ Token received: {self.token[:20]}...")
            print(f"   ✓ User ID: {self.user_id}")
            return True, test_user_data
        return False, {}

    def test_user_login(self, user_data):
        """Test user login"""
        login_data = {
            "email": user_data["email"],
            "password": user_data["password"]
        }
        
        success, response = self.run_test(
            "User Login",
            "POST",
            "auth/login",
            200,
            data=login_data
        )
        
        if success and 'access_token' in response:
            # Update token from login
            self.token = response['access_token']
            print(f"   ✓ Login token: {self.token[:20]}...")
            return True
        return False

    def test_get_trucks(self):
        """Test getting truck types"""
        success, response = self.run_test(
            "Get Truck Types",
            "GET",
            "trucks",
            200
        )
        
        if success and isinstance(response, list) and len(response) > 0:
            print(f"   ✓ Found {len(response)} truck types")
            for truck in response:
                print(f"     - {truck.get('name', 'Unknown')} (₹{truck.get('base_price', 0)})")
            return True, response
        return False, []

    def test_price_estimation(self, truck_type="mini"):
        """Test price estimation"""
        estimate_data = {
            "truck_type": truck_type,
            "pickup_location": "Mumbai Central Station",
            "drop_location": "Bandra West, Mumbai"
        }
        
        success, response = self.run_test(
            "Price Estimation",
            "POST",
            "bookings/estimate",
            200,
            data=estimate_data
        )
        
        if success and 'estimated_price' in response:
            print(f"   ✓ Estimated price: ₹{response['estimated_price']}")
            print(f"   ✓ Base price: ₹{response['base_price']}")
            print(f"   ✓ Distance charge: ₹{response['distance_charge']}")
            return True, response
        return False, {}

    def test_create_booking(self, truck_type="mini"):
        """Test creating a booking"""
        tomorrow = (datetime.now() + timedelta(days=1)).strftime('%Y-%m-%d')
        
        booking_data = {
            "truck_type": truck_type,
            "pickup_location": "Mumbai Central Station",
            "drop_location": "Bandra West, Mumbai",
            "pickup_date": tomorrow,
            "pickup_time": "10:00",
            "contact_phone": "+919876543210",
            "notes": "Test booking - handle with care"
        }
        
        success, response = self.run_test(
            "Create Booking",
            "POST",
            "bookings",
            200,
            data=booking_data
        )
        
        if success and 'id' in response:
            print(f"   ✓ Booking created with ID: {response['id']}")
            print(f"   ✓ Status: {response.get('status', 'unknown')}")
            print(f"   ✓ Price: ₹{response.get('price', 0)}")
            return True, response
        return False, {}

    def test_get_bookings(self):
        """Test getting user bookings"""
        success, response = self.run_test(
            "Get User Bookings",
            "GET",
            "bookings",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   ✓ Found {len(response)} bookings")
            for booking in response:
                print(f"     - {booking.get('truck_type', 'Unknown')} truck: {booking.get('pickup_location', '')} → {booking.get('drop_location', '')}")
            return True, response
        return False, []

    def test_get_specific_booking(self, booking_id):
        """Test getting a specific booking"""
        success, response = self.run_test(
            "Get Specific Booking",
            "GET",
            f"bookings/{booking_id}",
            200
        )
        
        if success and 'id' in response:
            print(f"   ✓ Retrieved booking: {response['id']}")
            print(f"   ✓ Truck type: {response.get('truck_type', 'Unknown')}")
            return True, response
        return False, {}

    def test_unauthorized_access(self):
        """Test accessing protected endpoints without token"""
        # Temporarily remove token
        original_token = self.token
        self.token = None
        
        success, _ = self.run_test(
            "Unauthorized Booking Access",
            "GET",
            "bookings",
            401
        )
        
        # Restore token
        self.token = original_token
        return success

    def run_all_tests(self):
        """Run complete test suite"""
        print("🚀 Starting Truck Booking API Test Suite")
        print("=" * 50)
        
        # Test 1: User Registration
        reg_success, user_data = self.test_user_registration()
        if not reg_success:
            print("❌ Registration failed, stopping tests")
            return self.get_summary()
        
        # Test 2: User Login
        login_success = self.test_user_login(user_data)
        if not login_success:
            print("❌ Login failed, stopping tests")
            return self.get_summary()
        
        # Test 3: Get Trucks
        trucks_success, trucks = self.test_get_trucks()
        if not trucks_success:
            print("❌ Failed to get trucks")
            return self.get_summary()
        
        # Test 4: Price Estimation
        estimate_success, estimate = self.test_price_estimation()
        if not estimate_success:
            print("❌ Price estimation failed")
        
        # Test 5: Create Booking
        booking_success, booking = self.test_create_booking()
        booking_id = booking.get('id') if booking_success else None
        
        # Test 6: Get Bookings
        get_bookings_success, bookings = self.test_get_bookings()
        
        # Test 7: Get Specific Booking
        if booking_id:
            self.test_get_specific_booking(booking_id)
        
        # Test 8: Unauthorized Access
        self.test_unauthorized_access()
        
        return self.get_summary()

    def get_summary(self):
        """Get test summary"""
        print("\n" + "=" * 50)
        print("📊 TEST SUMMARY")
        print("=" * 50)
        print(f"Tests Run: {self.tests_run}")
        print(f"Tests Passed: {self.tests_passed}")
        print(f"Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%" if self.tests_run > 0 else "0%")
        
        if self.tests_passed < self.tests_run:
            print("\n❌ FAILED TESTS:")
            for result in self.test_results:
                if not result['success']:
                    print(f"  - {result['test']}: {result['details']}")
        
        return {
            "total_tests": self.tests_run,
            "passed_tests": self.tests_passed,
            "failed_tests": self.tests_run - self.tests_passed,
            "success_rate": (self.tests_passed/self.tests_run*100) if self.tests_run > 0 else 0,
            "test_results": self.test_results
        }

def main():
    """Main test execution"""
    tester = TruckBookingAPITester()
    summary = tester.run_all_tests()
    
    # Return appropriate exit code
    return 0 if summary["failed_tests"] == 0 else 1

if __name__ == "__main__":
    sys.exit(main())