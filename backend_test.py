#!/usr/bin/env python3
"""
Backend API Testing for Contact Messages
Tests the contact form submission and message retrieval endpoints
"""

import requests
import json
import os
from datetime import datetime
import time

# Get backend URL from frontend .env file
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except FileNotFoundError:
        pass
    return "https://alfa-medical.preview.emergentagent.com"

BASE_URL = get_backend_url() + "/api"
print(f"Testing backend at: {BASE_URL}")

class ContactAPITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.test_results = []
        self.session = requests.Session()
        
    def log_test(self, test_name, success, details=""):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        result = {
            "test": test_name,
            "status": status,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        print(f"{status}: {test_name}")
        if details:
            print(f"   Details: {details}")
        print()

    def test_basic_connectivity(self):
        """Test basic API connectivity"""
        try:
            response = self.session.get(f"{self.base_url}/", timeout=10)
            if response.status_code == 200:
                self.log_test("Basic API Connectivity", True, f"Status: {response.status_code}")
                return True
            else:
                self.log_test("Basic API Connectivity", False, f"Status: {response.status_code}")
                return False
        except Exception as e:
            self.log_test("Basic API Connectivity", False, f"Connection error: {str(e)}")
            return False

    def test_contact_submit_valid_data(self):
        """Test contact form submission with valid data"""
        test_data = {
            "name": "Arben Krasniqi",
            "email": "arben.krasniqi@example.com",
            "phone": "+383 44 123 456",
            "message": "Përshëndetje, dëshiroj të marr informacione për shërbimet tuaja mjekësore."
        }
        
        try:
            response = self.session.post(
                f"{self.base_url}/contact/submit",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and data.get("id"):
                    self.log_test("Contact Submit - Valid Data", True, 
                                f"Message ID: {data.get('id')}, Response: {data.get('message')}")
                    return data.get("id")
                else:
                    self.log_test("Contact Submit - Valid Data", False, 
                                f"Invalid response format: {data}")
                    return None
            else:
                self.log_test("Contact Submit - Valid Data", False, 
                            f"Status: {response.status_code}, Response: {response.text}")
                return None
                
        except Exception as e:
            self.log_test("Contact Submit - Valid Data", False, f"Error: {str(e)}")
            return None

    def test_contact_submit_minimal_data(self):
        """Test contact form submission with minimal required data"""
        test_data = {
            "name": "Fatmir Berisha",
            "email": "fatmir.berisha@example.com"
        }
        
        try:
            response = self.session.post(
                f"{self.base_url}/contact/submit",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and data.get("id"):
                    self.log_test("Contact Submit - Minimal Data", True, 
                                f"Message ID: {data.get('id')}")
                    return data.get("id")
                else:
                    self.log_test("Contact Submit - Minimal Data", False, 
                                f"Invalid response format: {data}")
                    return None
            else:
                self.log_test("Contact Submit - Minimal Data", False, 
                            f"Status: {response.status_code}, Response: {response.text}")
                return None
                
        except Exception as e:
            self.log_test("Contact Submit - Minimal Data", False, f"Error: {str(e)}")
            return None

    def test_contact_submit_missing_name(self):
        """Test contact form submission with missing name"""
        test_data = {
            "email": "test@example.com",
            "message": "Test message without name"
        }
        
        try:
            response = self.session.post(
                f"{self.base_url}/contact/submit",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            # Should return 422 for validation error
            if response.status_code == 422:
                self.log_test("Contact Submit - Missing Name", True, 
                            f"Correctly rejected with status {response.status_code}")
            else:
                self.log_test("Contact Submit - Missing Name", False, 
                            f"Expected 422, got {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Contact Submit - Missing Name", False, f"Error: {str(e)}")

    def test_contact_submit_missing_email(self):
        """Test contact form submission with missing email"""
        test_data = {
            "name": "Test User",
            "message": "Test message without email"
        }
        
        try:
            response = self.session.post(
                f"{self.base_url}/contact/submit",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            # Should return 422 for validation error
            if response.status_code == 422:
                self.log_test("Contact Submit - Missing Email", True, 
                            f"Correctly rejected with status {response.status_code}")
            else:
                self.log_test("Contact Submit - Missing Email", False, 
                            f"Expected 422, got {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Contact Submit - Missing Email", False, f"Error: {str(e)}")

    def test_contact_submit_invalid_email(self):
        """Test contact form submission with invalid email format"""
        test_data = {
            "name": "Test User",
            "email": "invalid-email-format",
            "message": "Test message with invalid email"
        }
        
        try:
            response = self.session.post(
                f"{self.base_url}/contact/submit",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            # Should return 422 for validation error
            if response.status_code == 422:
                self.log_test("Contact Submit - Invalid Email", True, 
                            f"Correctly rejected with status {response.status_code}")
            else:
                self.log_test("Contact Submit - Invalid Email", False, 
                            f"Expected 422, got {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Contact Submit - Invalid Email", False, f"Error: {str(e)}")

    def test_contact_submit_long_strings(self):
        """Test contact form submission with too long strings"""
        test_data = {
            "name": "A" * 101,  # Max is 100
            "email": "test@example.com",
            "phone": "1" * 21,  # Max is 20
            "message": "M" * 1001  # Max is 1000
        }
        
        try:
            response = self.session.post(
                f"{self.base_url}/contact/submit",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            # Should return 422 for validation error
            if response.status_code == 422:
                self.log_test("Contact Submit - Long Strings", True, 
                            f"Correctly rejected with status {response.status_code}")
            else:
                self.log_test("Contact Submit - Long Strings", False, 
                            f"Expected 422, got {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Contact Submit - Long Strings", False, f"Error: {str(e)}")

    def test_contact_messages_retrieval(self):
        """Test contact messages retrieval"""
        try:
            response = self.session.get(
                f"{self.base_url}/contact/messages",
                timeout=10
            )
            
            if response.status_code == 200:
                messages = response.json()
                if isinstance(messages, list):
                    self.log_test("Contact Messages Retrieval", True, 
                                f"Retrieved {len(messages)} messages")
                    
                    # Check if messages are sorted by timestamp (newest first)
                    if len(messages) > 1:
                        timestamps = [msg.get('timestamp') for msg in messages if msg.get('timestamp')]
                        if timestamps == sorted(timestamps, reverse=True):
                            self.log_test("Messages Timestamp Sorting", True, 
                                        "Messages correctly sorted by timestamp (newest first)")
                        else:
                            self.log_test("Messages Timestamp Sorting", False, 
                                        "Messages not properly sorted by timestamp")
                    
                    # Check message structure
                    if messages:
                        sample_msg = messages[0]
                        required_fields = ['id', 'name', 'email', 'timestamp', 'status']
                        missing_fields = [field for field in required_fields if field not in sample_msg]
                        
                        if not missing_fields:
                            self.log_test("Message Structure Validation", True, 
                                        "All required fields present in messages")
                        else:
                            self.log_test("Message Structure Validation", False, 
                                        f"Missing fields: {missing_fields}")
                    
                    return messages
                else:
                    self.log_test("Contact Messages Retrieval", False, 
                                f"Expected list, got: {type(messages)}")
                    return None
            else:
                self.log_test("Contact Messages Retrieval", False, 
                            f"Status: {response.status_code}, Response: {response.text}")
                return None
                
        except Exception as e:
            self.log_test("Contact Messages Retrieval", False, f"Error: {str(e)}")
            return None

    def test_database_integration(self, submitted_ids):
        """Test database integration by verifying submitted messages appear in retrieval"""
        if not submitted_ids:
            self.log_test("Database Integration", False, "No submitted message IDs to verify")
            return
            
        try:
            # Wait a moment for database consistency
            time.sleep(1)
            
            messages = self.test_contact_messages_retrieval()
            if messages is None:
                self.log_test("Database Integration", False, "Could not retrieve messages for verification")
                return
                
            retrieved_ids = [msg.get('id') for msg in messages]
            found_ids = [msg_id for msg_id in submitted_ids if msg_id in retrieved_ids]
            
            if len(found_ids) == len(submitted_ids):
                self.log_test("Database Integration", True, 
                            f"All {len(submitted_ids)} submitted messages found in database")
            else:
                self.log_test("Database Integration", False, 
                            f"Only {len(found_ids)}/{len(submitted_ids)} submitted messages found in database")
                
        except Exception as e:
            self.log_test("Database Integration", False, f"Error: {str(e)}")

    def run_all_tests(self):
        """Run all tests"""
        print("=" * 60)
        print("CONTACT MESSAGES API TESTING")
        print("=" * 60)
        print()
        
        # Test basic connectivity first
        if not self.test_basic_connectivity():
            print("❌ Basic connectivity failed. Stopping tests.")
            return self.generate_summary()
        
        submitted_ids = []
        
        # Test valid submissions
        msg_id = self.test_contact_submit_valid_data()
        if msg_id:
            submitted_ids.append(msg_id)
            
        msg_id = self.test_contact_submit_minimal_data()
        if msg_id:
            submitted_ids.append(msg_id)
        
        # Test validation errors
        self.test_contact_submit_missing_name()
        self.test_contact_submit_missing_email()
        self.test_contact_submit_invalid_email()
        self.test_contact_submit_long_strings()
        
        # Test message retrieval
        self.test_contact_messages_retrieval()
        
        # Test database integration
        self.test_database_integration(submitted_ids)
        
        return self.generate_summary()

    def generate_summary(self):
        """Generate test summary"""
        print("=" * 60)
        print("TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = len([r for r in self.test_results if r["success"]])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests}")
        print(f"Failed: {failed_tests}")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        print()
        
        if failed_tests > 0:
            print("FAILED TESTS:")
            for result in self.test_results:
                if not result["success"]:
                    print(f"❌ {result['test']}: {result['details']}")
            print()
        
        return {
            "total": total_tests,
            "passed": passed_tests,
            "failed": failed_tests,
            "success_rate": (passed_tests/total_tests)*100,
            "results": self.test_results
        }

if __name__ == "__main__":
    tester = ContactAPITester()
    summary = tester.run_all_tests()
    
    # Save results to file
    with open('/app/backend_test_results.json', 'w') as f:
        json.dump(summary, f, indent=2)
    
    print(f"Detailed results saved to: /app/backend_test_results.json")