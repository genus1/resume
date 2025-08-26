#!/usr/bin/env python3
"""
Test rate limiting with same session to ensure same IP
"""

import requests
import time
import json

BACKEND_URL = "https://roger-tech-portfolio.preview.emergentagent.com/api"

def test_rate_limiting_same_session():
    """Test rate limiting using the same session"""
    print("=== Rate Limiting Test - Same Session ===")
    
    contact_data = {
        "name": "Same Session User",
        "email": "samesession@example.com", 
        "subject": "Same Session Rate Test",
        "message": "This is a test message using the same session to test rate limiting."
    }
    
    # Use the same session for all requests
    session = requests.Session()
    
    successful_requests = 0
    rate_limited = False
    
    # Send 10 requests rapidly
    for i in range(10):
        try:
            print(f"Request {i+1}:", end=" ")
            response = session.post(f"{BACKEND_URL}/contact", json=contact_data)
            
            if response.status_code == 200:
                successful_requests += 1
                print("✅ Success")
            elif response.status_code == 429:
                print("🚫 Rate Limited!")
                rate_limited = True
                break
            else:
                print(f"❌ Error {response.status_code}")
                
            # Very small delay to simulate rapid requests
            time.sleep(0.1)
            
        except Exception as e:
            print(f"❌ Exception: {str(e)}")
            break
    
    print(f"\nResults:")
    print(f"Successful requests: {successful_requests}")
    print(f"Rate limited: {rate_limited}")
    
    if rate_limited:
        print("✅ Rate limiting is working correctly")
    elif successful_requests >= 5:
        print("⚠️  Rate limiting may not be working as expected")
    else:
        print("❓ Inconclusive results")

if __name__ == "__main__":
    test_rate_limiting_same_session()