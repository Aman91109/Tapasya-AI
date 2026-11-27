# Tapasya AI — API Documentation

## 1. Current State: Zero Active APIs

In the current codebase, **no backend APIs or serverless functions exist**. 

All data operations are handled synchronously in browser memory by reading static JSON structures.

### External URL Calls in Current Client:
1. **Fonts API:** `https://fonts.googleapis.com` & `https://fonts.gstatic.com` (Static CSS & WOFF2 web fonts)
2. **Avatar Generator:** `https://ui-avatars.com/api/?name=...` (Dynamic placeholder avatar images)
3. **WhatsApp Web Protocol:** `https://wa.me/919508725672` (Deep-link to initiate WhatsApp chat sessions)

---

## 2. Specification for the Missing Contact API Endpoint

To fix the Contact Us email notification bug and allow school partnership inquiries to be captured and dispatched, the following API endpoint must be created.

### Endpoint: `POST /api/contact`

**Description:** Receives a partnership inquiry from a school administrator, validates the fields, stores the lead in the database, and triggers asynchronous email notifications to both the Tapasya AI admissions desk and the inquiry author.

#### Request Headers
| Header | Value | Description |
|---|---|---|
| `Content-Type` | `application/json` | JSON request payload |
| `Accept` | `application/json` | Expected JSON response |

#### Request Payload Schema
```json
{
  "name": "Dr. R. K. Verma",
  "school": "Delhi Public School, Patna",
  "email": "principal@dpspatna.edu.in",
  "phone": "+91 98765 43210",
  "message": "We would like to book a free introductory AI workshop for our Grade 9 and 10 students next month."
}
```

#### Field Validation Rules
| Field | Type | Required | Constraints |
|---|---|---|---|
| `name` | String | Yes | Minimum 2 characters, maximum 100 characters |
| `school` | String | Yes | Minimum 3 characters, maximum 150 characters |
| `email` | String | Yes | Valid email format RFC 5322 (`^[^\s@]+@[^\s@]+\.[^\s@]+$`) |
| `phone` | String | No | Optional, 10–15 digits with optional country code |
| `message` | String | No | Maximum 2,000 characters |

---

### Response Specifications

#### 200 OK — Successful Submission
Returned when the inquiry is successfully validated, recorded, and queued for email delivery.
```json
{
  "success": true,
  "message": "Your inquiry has been received. Our team will contact you within 24 hours.",
  "inquiryId": "inq_7f8a9b2c3d4e",
  "timestamp": "2026-11-12T13:10:00Z"
}
```

#### 400 Bad Request — Validation Failure
Returned if required fields are missing or improperly formatted.
```json
{
  "success": false,
  "error": "Validation Error",
  "details": [
    {
      "field": "email",
      "message": "Please provide a valid institutional email address."
    }
  ]
}
```

#### 429 Too Many Requests — Rate Limiting
Returned when an IP exceeds rate limits (e.g., more than 5 submissions per 15 minutes).
```json
{
  "success": false,
  "error": "Rate limit exceeded. Please wait a few minutes before submitting again."
}
```

#### 500 Internal Server Error — Delivery/Server Failure
Returned if the email transport or database encounter an unhandled exception.
```json
{
  "success": false,
  "error": "Unable to process your request at this moment. Please email us directly at hello@tapasya.ai or WhatsApp us at +91 95087 25672."
}
```
