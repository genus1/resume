#!/usr/bin/env python3
"""
Comprehensive Backend API Tests for Roger Johnsrud Portfolio Website
Tests all backend endpoints including contact form, rate limiting, and health checks
"""

import requests
import json
import time
import os
from datetime import datetime
from typing import Dict, Any

# Get backend URL from environment
BACKEND_URL = "https://roger-tech-portfolio.preview.emergentagent.com/api"

class PortfolioAPITester:
    def __init__(self):
        self.base_url = BACKEND_URL
        self.test_results = []
        self.session = requests.Session()
        
    def log_test(self, test_name: str, success: bool, details: str = ""):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {test_name}")
        if details:
            print(f"   Details: {details}")
        print()

    def test_health_check_endpoints(self):
        """Test the original health check endpoints"""
        print("=== Testing Health Check Endpoints ===")
        
        # Test root endpoint
        try:
            response = self.session.get(f"{self.base_url}/")
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "Portfolio API" in data["message"]:
                    self.log_test("Root endpoint health check", True, f"Response: {data}")
                else:
                    self.log_test("Root endpoint health check", False, f"Unexpected response: {data}")
            else:
                self.log_test("Root endpoint health check", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("Root endpoint health check", False, f"Error: {str(e)}")

        # Test status endpoints
        try:
            # Test POST /status
            test_data = {"client_name": "test_client_backend_testing"}
            response = self.session.post(f"{self.base_url}/status", json=test_data)
            if response.status_code == 200:
                data = response.json()
                if "id" in data and "client_name" in data:
                    self.log_test("POST /status endpoint", True, f"Created status check with ID: {data.get('id')}")
                else:
                    self.log_test("POST /status endpoint", False, f"Missing required fields: {data}")
            else:
                self.log_test("POST /status endpoint", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("POST /status endpoint", False, f"Error: {str(e)}")

        try:
            # Test GET /status
            response = self.session.get(f"{self.base_url}/status")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test("GET /status endpoint", True, f"Retrieved {len(data)} status checks")
                else:
                    self.log_test("GET /status endpoint", False, f"Expected list, got: {type(data)}")
            else:
                self.log_test("GET /status endpoint", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /status endpoint", False, f"Error: {str(e)}")

    def test_contact_form_valid_data(self):
        """Test contact form with valid data"""
        print("=== Testing Contact Form - Valid Data ===")
        
        valid_contact_data = {
            "name": "John Smith",
            "email": "john.smith@example.com",
            "subject": "Portfolio Inquiry",
            "message": "Hello Roger, I'm interested in discussing a potential project collaboration. Your portfolio showcases impressive work!"
        }
        
        try:
            response = self.session.post(f"{self.base_url}/contact", json=valid_contact_data)
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "id" in data:
                    self.log_test("Valid contact form submission", True, f"Message ID: {data.get('id')}")
                    return data.get('id')  # Return ID for later verification
                else:
                    self.log_test("Valid contact form submission", False, f"Invalid response format: {data}")
            else:
                self.log_test("Valid contact form submission", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Valid contact form submission", False, f"Error: {str(e)}")
        
        return None

    def test_contact_form_invalid_data(self):
        """Test contact form with various invalid data scenarios"""
        print("=== Testing Contact Form - Invalid Data ===")
        
        # Test missing required fields
        invalid_scenarios = [
            {
                "name": "Missing email",
                "data": {"name": "John", "subject": "Test", "message": "Test message here"},
                "expected_error": "email field is required"
            },
            {
                "name": "Invalid email format", 
                "data": {"name": "John", "email": "invalid-email", "subject": "Test", "message": "Test message here"},
                "expected_error": "invalid email format"
            },
            {
                "name": "Empty name",
                "data": {"name": "", "email": "test@example.com", "subject": "Test", "message": "Test message here"},
                "expected_error": "name is required"
            },
            {
                "name": "Message too short",
                "data": {"name": "John", "email": "test@example.com", "subject": "Test", "message": "Short"},
                "expected_error": "message too short"
            },
            {
                "name": "Name with invalid characters",
                "data": {"name": "John123@#", "email": "test@example.com", "subject": "Test", "message": "Test message here"},
                "expected_error": "invalid characters in name"
            }
        ]
        
        for scenario in invalid_scenarios:
            try:
                response = self.session.post(f"{self.base_url}/contact", json=scenario["data"])
                if response.status_code == 400:
                    self.log_test(f"Invalid data: {scenario['name']}", True, f"Correctly rejected with 400 status")
                elif response.status_code == 422:  # FastAPI validation error
                    self.log_test(f"Invalid data: {scenario['name']}", True, f"Correctly rejected with 422 validation error")
                else:
                    self.log_test(f"Invalid data: {scenario['name']}", False, f"Expected 400/422, got {response.status_code}")
            except Exception as e:
                self.log_test(f"Invalid data: {scenario['name']}", False, f"Error: {str(e)}")

    def test_rate_limiting(self):
        """Test rate limiting by sending multiple requests quickly"""
        print("=== Testing Rate Limiting ===")
        
        contact_data = {
            "name": "Rate Test User",
            "email": "ratetest@example.com", 
            "subject": "Rate Limit Test",
            "message": "This is a test message for rate limiting functionality."
        }
        
        successful_requests = 0
        rate_limited_requests = 0
        
        # Send 7 requests quickly (limit should be 5 per hour)
        for i in range(7):
            try:
                response = self.session.post(f"{self.base_url}/contact", json=contact_data)
                if response.status_code == 200:
                    successful_requests += 1
                elif response.status_code == 429:  # Too Many Requests
                    rate_limited_requests += 1
                    break
                time.sleep(0.1)  # Small delay between requests
            except Exception as e:
                self.log_test("Rate limiting test", False, f"Error on request {i+1}: {str(e)}")
                return
        
        # Check if rate limiting worked
        if rate_limited_requests > 0:
            self.log_test("Rate limiting functionality", True, f"Successfully blocked after {successful_requests} requests")
        elif successful_requests >= 5:
            # Try one more request to see if it gets blocked
            try:
                response = self.session.post(f"{self.base_url}/contact", json=contact_data)
                if response.status_code == 429:
                    self.log_test("Rate limiting functionality", True, f"Rate limit enforced after {successful_requests} requests")
                else:
                    self.log_test("Rate limiting functionality", False, f"Rate limiting not working - {successful_requests} requests succeeded")
            except Exception as e:
                self.log_test("Rate limiting functionality", False, f"Error testing rate limit: {str(e)}")
        else:
            self.log_test("Rate limiting functionality", False, f"Only {successful_requests} requests succeeded, expected at least 5")

    def test_get_contact_messages(self):
        """Test retrieving contact messages"""
        print("=== Testing GET Contact Messages ===")
        
        try:
            response = self.session.get(f"{self.base_url}/contact")
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "messages" in data and "total" in data:
                    messages = data.get("messages", [])
                    total = data.get("total", 0)
                    self.log_test("GET contact messages", True, f"Retrieved {len(messages)} messages, total: {total}")
                    
                    # Verify message structure if any messages exist
                    if messages:
                        first_message = messages[0]
                        required_fields = ["id", "name", "email", "subject", "message", "created_at"]
                        missing_fields = [field for field in required_fields if field not in first_message]
                        if not missing_fields:
                            self.log_test("Contact message structure", True, "All required fields present")
                        else:
                            self.log_test("Contact message structure", False, f"Missing fields: {missing_fields}")
                else:
                    self.log_test("GET contact messages", False, f"Invalid response format: {data}")
            else:
                self.log_test("GET contact messages", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("GET contact messages", False, f"Error: {str(e)}")

    def test_mongodb_persistence(self, message_id: str = None):
        """Test that messages are properly saved to MongoDB"""
        print("=== Testing MongoDB Persistence ===")
        
        if not message_id:
            # Create a test message first
            test_data = {
                "name": "Persistence Test User",
                "email": "persistence@example.com",
                "subject": "MongoDB Persistence Test", 
                "message": "This message tests if data is properly persisted in MongoDB database."
            }
            
            try:
                response = self.session.post(f"{self.base_url}/contact", json=test_data)
                if response.status_code == 200:
                    data = response.json()
                    message_id = data.get('id')
                else:
                    self.log_test("MongoDB persistence test setup", False, f"Failed to create test message: {response.status_code}")
                    return
            except Exception as e:
                self.log_test("MongoDB persistence test setup", False, f"Error creating test message: {str(e)}")
                return
        
        # Wait a moment for database write
        time.sleep(1)
        
        # Retrieve messages and verify our test message exists
        try:
            response = self.session.get(f"{self.base_url}/contact")
            if response.status_code == 200:
                data = response.json()
                messages = data.get("messages", [])
                
                # Look for our test message
                found_message = None
                for msg in messages:
                    if msg.get("id") == message_id:
                        found_message = msg
                        break
                
                if found_message:
                    self.log_test("MongoDB persistence verification", True, f"Message {message_id} successfully persisted and retrieved")
                else:
                    self.log_test("MongoDB persistence verification", False, f"Message {message_id} not found in database")
            else:
                self.log_test("MongoDB persistence verification", False, f"Failed to retrieve messages: {response.status_code}")
        except Exception as e:
            self.log_test("MongoDB persistence verification", False, f"Error verifying persistence: {str(e)}")

    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Portfolio Backend API Tests")
        print(f"Testing backend at: {self.base_url}")
        print("=" * 60)
        
        # Test health check endpoints first
        self.test_health_check_endpoints()
        
        # Test contact form with valid data
        message_id = self.test_contact_form_valid_data()
        
        # Test contact form with invalid data
        self.test_contact_form_invalid_data()
        
        # Test rate limiting
        self.test_rate_limiting()
        
        # Test getting contact messages
        self.test_get_contact_messages()
        
        # Test MongoDB persistence
        self.test_mongodb_persistence(message_id)
        
        # Print summary
        self.print_summary()

    def print_summary(self):
        """Print test summary"""
        print("=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = sum(1 for result in self.test_results if result["success"])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests} ✅")
        print(f"Failed: {failed_tests} ❌")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        if failed_tests > 0:
            print("\n❌ FAILED TESTS:")
            for result in self.test_results:
                if not result["success"]:
                    print(f"  - {result['test']}: {result['details']}")
        
        print("\n" + "=" * 60)

if __name__ == "__main__":
    tester = PortfolioAPITester()
    tester.run_all_tests()