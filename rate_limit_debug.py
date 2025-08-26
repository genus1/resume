#!/usr/bin/env python3
"""
Debug rate limiting functionality
"""

import requests
import time
import json

BACKEND_URL = "https://roger-tech-portfolio.preview.emergentagent.com/api"

def test_rate_limiting_debug():
    """Debug rate limiting with detailed logging"""
    print("=== Rate Limiting Debug Test ===")
    
    contact_data = {
        "name": "Rate Debug User",
        "email": "ratedebug@example.com", 
        "subject": "Rate Limit Debug Test",
        "message": "This is a debug test message for rate limiting functionality."
    }
    
    session = requests.Session()
    
    # Send requests one by one and check responses
    for i in range(8):
        try:
            print(f"\nRequest {i+1}:")
            response = session.post(f"{BACKEND_URL}/contact", json=contact_data)
            print(f"  Status Code: {response.status_code}")
            
            if response.status_code == 200:
                data = response.json()
                print(f"  Success: {data.get('success')}")
                print(f"  Message ID: {data.get('id')}")
            elif response.status_code == 429:
                print(f"  Rate limited! Response: {response.text}")
                break
            else:
                print(f"  Unexpected status: {response.text}")
            
            time.sleep(0.5)  # Small delay between requests
            
        except Exception as e:
            print(f"  Error: {str(e)}")
            break

if __name__ == "__main__":
    test_rate_limiting_debug()