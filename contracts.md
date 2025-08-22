# Alfa Lab - API Contracts

## Contact Messages API

### Backend Implementation Required

**Database Model: ContactMessage**
- id: String (auto-generated UUID)
- name: String (required)
- email: String (required, with email validation)
- phone: String (optional)
- message: String (optional)
- timestamp: DateTime (auto-generated)
- status: String (default: "new", options: "new", "read", "replied")

**API Endpoints:**

### 1. Submit Contact Message
- **POST** `/api/contact/submit`
- **Request Body:**
  ```json
  {
    "name": "string (required)",
    "email": "string (required)",
    "phone": "string (optional)", 
    "message": "string (optional)"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Mesazhi u dërgua me sukses!",
    "id": "message-id"
  }
  ```

### 2. Get All Messages (Admin endpoint)
- **GET** `/api/contact/messages`
- **Response:**
  ```json
  {
    "messages": [
      {
        "id": "string",
        "name": "string",
        "email": "string", 
        "phone": "string",
        "message": "string",
        "timestamp": "datetime",
        "status": "string"
      }
    ]
  }
  ```

## Frontend Integration Changes

**Remove from mock.js:**
- Contact form submission logic

**Update LandingPage.jsx:**
- Replace `alert()` with actual API call to `/api/contact/submit`
- Add proper error handling and success messages
- Use toast notifications for user feedback

**Environment Variables:**
- Frontend: Use existing `REACT_APP_BACKEND_URL` for API calls
- Backend: Use existing `MONGO_URL` for database connection

## Database Collection
- Collection name: `contact_messages`
- Indexes: timestamp (descending), status