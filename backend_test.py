#!/usr/bin/env python3
"""
Backend API Testing Script for Portfolio Application
Tests all endpoints using the production URL from frontend/.env
"""

import requests
import json
import sys
from datetime import datetime

# Get the backend URL from frontend/.env
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading frontend/.env: {e}")
        return None

BASE_URL = get_backend_url()
if not BASE_URL:
    print("❌ Could not get backend URL from frontend/.env")
    sys.exit(1)

API_BASE = f"{BASE_URL}/api"

print(f"🔗 Testing Portfolio API at: {API_BASE}")
print("=" * 60)

def test_endpoint(method, endpoint, data=None, expected_status=200):
    """Test a single endpoint and return results"""
    url = f"{API_BASE}{endpoint}"
    
    try:
        if method.upper() == 'GET':
            response = requests.get(url, timeout=10)
        elif method.upper() == 'POST':
            response = requests.post(url, json=data, timeout=10)
        elif method.upper() == 'PUT':
            response = requests.put(url, json=data, timeout=10)
        elif method.upper() == 'DELETE':
            response = requests.delete(url, timeout=10)
        else:
            return False, f"Unsupported method: {method}"
        
        # Check status code
        if response.status_code != expected_status:
            return False, f"Expected {expected_status}, got {response.status_code}. Response: {response.text[:200]}"
        
        # Try to parse JSON
        try:
            json_data = response.json()
            return True, json_data
        except json.JSONDecodeError:
            return False, f"Invalid JSON response: {response.text[:200]}"
            
    except requests.exceptions.RequestException as e:
        return False, f"Request failed: {str(e)}"

def validate_data_structure(data, expected_type, field_name):
    """Validate data structure matches expected format"""
    if expected_type == "object" and not isinstance(data, dict):
        return False, f"{field_name} should be an object, got {type(data)}"
    elif expected_type == "array" and not isinstance(data, list):
        return False, f"{field_name} should be an array, got {type(data)}"
    return True, "Valid structure"

def main():
    """Run all API tests"""
    results = []
    
    print("🧪 Starting Backend API Tests...")
    print()
    
    # Test 1: Health Check
    print("1️⃣  Testing Health Check...")
    success, result = test_endpoint('GET', '/')
    if success:
        print("   ✅ Health check passed")
        print(f"   📄 Response: {json.dumps(result, indent=2)}")
        results.append(("Health Check", True, "API is running"))
    else:
        print(f"   ❌ Health check failed: {result}")
        results.append(("Health Check", False, result))
    print()
    
    # Test 2: Get Complete Portfolio
    print("2️⃣  Testing GET /portfolio...")
    success, result = test_endpoint('GET', '/portfolio')
    if success:
        print("   ✅ Portfolio endpoint working")
        # Validate structure
        required_fields = ['personalInfo', 'experience', 'skills', 'achievements', 'caseStudies', 'testimonials']
        missing_fields = [field for field in required_fields if field not in result]
        if missing_fields:
            print(f"   ⚠️  Missing fields: {missing_fields}")
            results.append(("Complete Portfolio", False, f"Missing fields: {missing_fields}"))
        else:
            print("   ✅ All required fields present")
            results.append(("Complete Portfolio", True, "All fields present"))
    else:
        print(f"   ❌ Portfolio endpoint failed: {result}")
        results.append(("Complete Portfolio", False, result))
    print()
    
    # Test 3: Get Profile
    print("3️⃣  Testing GET /profile...")
    success, result = test_endpoint('GET', '/profile')
    if success:
        print("   ✅ Profile endpoint working")
        # Check for personal info fields
        expected_fields = ['name', 'title', 'email']
        has_fields = any(field in result for field in expected_fields)
        if has_fields:
            print("   ✅ Personal info contains expected fields")
            results.append(("Profile", True, "Personal info retrieved"))
        else:
            print("   ⚠️  Personal info missing expected fields")
            results.append(("Profile", False, "Missing expected personal info fields"))
    else:
        print(f"   ❌ Profile endpoint failed: {result}")
        results.append(("Profile", False, result))
    print()
    
    # Test 4: Get Experience
    print("4️⃣  Testing GET /experience...")
    success, result = test_endpoint('GET', '/experience')
    if success:
        valid, msg = validate_data_structure(result, "array", "experience")
        if valid:
            print(f"   ✅ Experience endpoint working - {len(result)} entries")
            results.append(("Experience", True, f"{len(result)} experience entries"))
        else:
            print(f"   ❌ Experience structure invalid: {msg}")
            results.append(("Experience", False, msg))
    else:
        print(f"   ❌ Experience endpoint failed: {result}")
        results.append(("Experience", False, result))
    print()
    
    # Test 5: Get Skills
    print("5️⃣  Testing GET /skills...")
    success, result = test_endpoint('GET', '/skills')
    if success:
        valid, msg = validate_data_structure(result, "object", "skills")
        if valid:
            # Check for skills categories
            categories = ['technical', 'soft', 'languages']
            found_categories = [cat for cat in categories if cat in result]
            print(f"   ✅ Skills endpoint working - Categories: {found_categories}")
            results.append(("Skills", True, f"Categories: {found_categories}"))
        else:
            print(f"   ❌ Skills structure invalid: {msg}")
            results.append(("Skills", False, msg))
    else:
        print(f"   ❌ Skills endpoint failed: {result}")
        results.append(("Skills", False, result))
    print()
    
    # Test 6: Get Achievements
    print("6️⃣  Testing GET /achievements...")
    success, result = test_endpoint('GET', '/achievements')
    if success:
        valid, msg = validate_data_structure(result, "array", "achievements")
        if valid:
            print(f"   ✅ Achievements endpoint working - {len(result)} entries")
            results.append(("Achievements", True, f"{len(result)} achievement entries"))
        else:
            print(f"   ❌ Achievements structure invalid: {msg}")
            results.append(("Achievements", False, msg))
    else:
        print(f"   ❌ Achievements endpoint failed: {result}")
        results.append(("Achievements", False, result))
    print()
    
    # Test 7: Get Case Studies
    print("7️⃣  Testing GET /case-studies...")
    success, result = test_endpoint('GET', '/case-studies')
    if success:
        valid, msg = validate_data_structure(result, "array", "case-studies")
        if valid:
            print(f"   ✅ Case Studies endpoint working - {len(result)} entries")
            results.append(("Case Studies", True, f"{len(result)} case study entries"))
        else:
            print(f"   ❌ Case Studies structure invalid: {msg}")
            results.append(("Case Studies", False, msg))
    else:
        print(f"   ❌ Case Studies endpoint failed: {result}")
        results.append(("Case Studies", False, result))
    print()
    
    # Test 8: Get Testimonials
    print("8️⃣  Testing GET /testimonials...")
    success, result = test_endpoint('GET', '/testimonials')
    if success:
        valid, msg = validate_data_structure(result, "array", "testimonials")
        if valid:
            print(f"   ✅ Testimonials endpoint working - {len(result)} entries")
            results.append(("Testimonials", True, f"{len(result)} testimonial entries"))
        else:
            print(f"   ❌ Testimonials structure invalid: {msg}")
            results.append(("Testimonials", False, msg))
    else:
        print(f"   ❌ Testimonials endpoint failed: {result}")
        results.append(("Testimonials", False, result))
    print()
    
    # Test 9: Get Education
    print("9️⃣  Testing GET /education...")
    success, result = test_endpoint('GET', '/education')
    if success:
        valid, msg = validate_data_structure(result, "object", "education")
        if valid:
            # Check for education and certifications
            has_education = 'education' in result
            has_certifications = 'certifications' in result
            print(f"   ✅ Education endpoint working - Education: {has_education}, Certifications: {has_certifications}")
            results.append(("Education", True, f"Education: {has_education}, Certifications: {has_certifications}"))
        else:
            print(f"   ❌ Education structure invalid: {msg}")
            results.append(("Education", False, msg))
    else:
        print(f"   ❌ Education endpoint failed: {result}")
        results.append(("Education", False, result))
    print()
    
    # Test 10: Contact Form
    print("🔟 Testing POST /contact...")
    contact_data = {
        "name": "Maria Rodriguez",
        "email": "maria.rodriguez@example.com",
        "subject": "Consulta sobre servicios de desarrollo",
        "message": "Hola, me interesa conocer más sobre tus servicios de desarrollo web. ¿Podrías contactarme para discutir un proyecto?"
    }
    
    success, result = test_endpoint('POST', '/contact', contact_data)
    if success:
        if isinstance(result, dict) and result.get('success'):
            print("   ✅ Contact form working - Message sent successfully")
            results.append(("Contact Form", True, "Message sent successfully"))
        else:
            print(f"   ⚠️  Contact form response unexpected: {result}")
            results.append(("Contact Form", False, f"Unexpected response: {result}"))
    else:
        print(f"   ❌ Contact form failed: {result}")
        results.append(("Contact Form", False, result))
    print()
    
    # Summary
    print("=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    
    passed = sum(1 for _, success, _ in results if success)
    total = len(results)
    
    print(f"✅ Passed: {passed}/{total}")
    print(f"❌ Failed: {total - passed}/{total}")
    print()
    
    if passed < total:
        print("❌ FAILED TESTS:")
        for name, success, message in results:
            if not success:
                print(f"   • {name}: {message}")
        print()
    
    print("✅ PASSED TESTS:")
    for name, success, message in results:
        if success:
            print(f"   • {name}: {message}")
    
    return passed == total

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)