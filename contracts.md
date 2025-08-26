# Portfolio Backend Integration Contracts

## Overview
This document outlines the API contracts and integration requirements for Roger Johnsrud's portfolio website backend implementation.

## Current Frontend Mock Data
- Contact form submissions (currently showing success toast only)
- All content is static/hardcoded in components
- No database interactions implemented

## Backend API Endpoints to Implement

### 1. Contact Messages API

**POST /api/contact**
```json
Request Body:
{
  "name": "string (required)",
  "email": "string (required, valid email)",
  "subject": "string (required)",
  "message": "string (required)"
}

Response (Success - 201):
{
  "success": true,
  "message": "Contact message sent successfully",
  "id": "string (mongodb ObjectId)"
}

Response (Error - 400):
{
  "success": false,
  "message": "Validation error message",
  "errors": ["field1", "field2"]
}
```

**GET /api/contact (Admin endpoint)**
```json
Response (Success - 200):
{
  "success": true,
  "messages": [
    {
      "id": "string",
      "name": "string",
      "email": "string", 
      "subject": "string",
      "message": "string",
      "createdAt": "ISO date string",
      "read": "boolean"
    }
  ],
  "total": "number"
}
```

### 2. Portfolio Analytics (Optional)

**POST /api/analytics/visit**
```json
Request Body:
{
  "page": "string (page section visited)",
  "userAgent": "string",
  "timestamp": "ISO date string"
}

Response (Success - 201):
{
  "success": true,
  "message": "Visit recorded"
}
```

## Database Models

### ContactMessage Model
```javascript
{
  _id: ObjectId,
  name: String (required, max 100),
  email: String (required, valid email),
  subject: String (required, max 200),
  message: String (required, max 2000),
  read: Boolean (default: false),
  createdAt: Date (default: Date.now),
  ipAddress: String (optional),
  userAgent: String (optional)
}
```

### VisitAnalytics Model (Optional)
```javascript
{
  _id: ObjectId,
  page: String,
  userAgent: String,
  ipAddress: String,
  timestamp: Date (default: Date.now),
  sessionId: String (optional)
}
```

## Frontend Integration Changes Required

### Contact.jsx Updates
1. Remove mock form submission
2. Replace with actual API call to `POST /api/contact`
3. Handle loading states during submission
4. Handle success/error responses from backend
5. Add form validation feedback

### Integration Points
```javascript
// Current mock implementation in Contact.jsx (line ~15-25)
const handleSubmit = (e) => {
  e.preventDefault();
  // TODO: Replace with actual API call
  toast({
    title: "Message Sent!",
    description: "Thank you for your message. I'll get back to you soon.",
  });
  setFormData({...});
};

// New implementation needed:
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  
  try {
    const response = await axios.post(`${API}/contact`, formData);
    if (response.data.success) {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setFormData({name: '', email: '', subject: '', message: ''});
    }
  } catch (error) {
    toast({
      title: "Error",
      description: "Failed to send message. Please try again.",
      variant: "destructive"
    });
  } finally {
    setIsLoading(false);
  }
};
```

## Validation Requirements

### Backend Validation
- Name: Required, 1-100 characters, no special characters except spaces
- Email: Required, valid email format
- Subject: Required, 1-200 characters
- Message: Required, 10-2000 characters
- Rate limiting: Max 5 submissions per IP per hour

### Frontend Validation
- Real-time email validation
- Character count indicators for subject/message
- Required field highlighting
- Prevent double submissions

## Security Considerations
1. Input sanitization for all form fields
2. Rate limiting on contact endpoint
3. CORS configuration for frontend domain
4. Basic spam protection (honeypot field or simple captcha)
5. IP logging for abuse prevention

## Error Handling
- Network errors: Show user-friendly message with retry option
- Validation errors: Highlight specific fields with error messages
- Server errors: Generic error message with support contact info
- Success handling: Clear form and show confirmation

## Optional Enhancements
1. Email notifications when new contact messages arrive
2. Admin dashboard to view/manage contact messages
3. Analytics dashboard for site visits
4. Contact message status management (read/unread)

## Testing Requirements
- Unit tests for contact form validation
- Integration tests for contact API endpoint
- E2E tests for complete form submission flow
- Load testing for rate limiting

---

**Next Steps:**
1. Implement backend models and API endpoints
2. Update frontend Contact.jsx component
3. Add proper error handling and loading states
4. Test complete integration flow
5. Deploy and verify functionality