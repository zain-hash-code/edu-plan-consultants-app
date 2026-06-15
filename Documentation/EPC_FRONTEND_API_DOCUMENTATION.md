# Edu Plan Consultants Frontend API Documentation

## Base URLs

Production API Base URL:

```txt
https://api.epcsecure.in/api/v1
```

Main Frontend Domain:

```txt
https://eduplanconsultants.com
```

CRM/API fallback domain for testing:

```txt
https://crm.epcsecure.in/api/v1
```

## Standard Headers

For GET APIs:

```txt
Accept: application/json
```

For POST APIs:

```txt
Accept: application/json
Content-Type: application/json
```

For protected APIs, if enabled later:

```txt
X-API-KEY: YOUR_API_KEY
```

## Standard Success Response

```json
{
  "status": true,
  "message": "Data fetched successfully.",
  "data": {}
}
```

## Standard Error Response

```json
{
  "status": false,
  "message": "Validation failed.",
  "errors": {}
}
```

---

# 1. API Health

## Check API Health

```txt
GET /health
```

Expected use: frontend/server monitoring.

---

# 2. General Settings API

## Get General Settings

```txt
GET /settings
```

Returns:
- Website name
- Logo
- Favicon
- Contact number
- WhatsApp number
- Email
- Address
- Social media links
- Header data
- Footer data

---

# 3. USD Conversion Rate API

## Get USD to INR Conversion Rate

```txt
GET /usd-conversion-rate
```

Sample response:

```json
{
  "status": true,
  "message": "USD conversion rate fetched successfully.",
  "data": {
    "base_currency": "USD",
    "target_currency": "INR",
    "rate": 90,
    "display_rate": "$1 = ₹90.00",
    "usage": "fee_structure"
  }
}
```

---

# 4. WhatsApp Business API

## Health Check

```txt
GET /whatsapp/health
```

## Send Text Message

```txt
POST /whatsapp/send-text
```

Body:

```json
{
  "to": "917006779532",
  "message": "Hello test from EPC API domain"
}
```

## Send Template Message

```txt
POST /whatsapp/send-template
```

Body:

```json
{
  "to": "917006779532",
  "template_name": "your_approved_template_name",
  "language": "en_US",
  "variables": [
    "Student Name",
    "Course",
    "Country",
    "Institute"
  ]
}
```

## Webhook Verification

```txt
GET /whatsapp/webhook?hub_mode=subscribe&hub_verify_token=YOUR_VERIFY_TOKEN&hub_challenge=12345
```

Expected response:

```txt
12345
```

## Webhook Receive

```txt
POST /whatsapp/webhook
```

Used by Meta WhatsApp Cloud API.

---

# 5. Scholarship Exams API

## List Scholarship Exams

```txt
GET /scholarship-exams
```

## Scholarship Exam Detail

```txt
GET /scholarship-exams/{slug}
```

Example:

```txt
GET /scholarship-exams/epc-medical-scholarship-test-2026
```

## Exam Instructions

```txt
GET /scholarship-exams/{slug}/instructions
```

## Exam Questions

```txt
GET /scholarship-exams/{slug}/questions
```

## Register for Exam

```txt
POST /scholarship-exams/{slug}/register
```

Body depends on dynamic `form_fields` returned from exam detail API.

## Submit Exam Attempt

```txt
POST /scholarship-exams/{slug}/submit
```

## Get Exam Result

```txt
GET /scholarship-exams/{slug}/result/{registration_id}
```

---

# 6. Countries API

## List Countries

```txt
GET /countries
```

Query parameters:

```txt
?page=1&per_page=12&search=bangladesh
```

## Country Detail

```txt
GET /countries/{slug}
```

Example:

```txt
GET /countries/mbbs-in-bangladesh
```

---

# 7. Universities API

## List Universities

```txt
GET /universities
```

Query parameters:

```txt
?page=1&per_page=12
?country_slug=mbbs-in-bangladesh
?country_id=10
?search=medical
?top=1
```

## University Detail

```txt
GET /universities/{slug}
```

Example:

```txt
GET /universities/ad-din-akij-medical-college-hospital
```

---

# 8. Streams API

## List Streams

```txt
GET /streams
```

Query parameters:

```txt
?page=1&per_page=12&search=medical
```

## Stream Detail

```txt
GET /streams/{slug}
```

Example:

```txt
GET /streams/medical
```

---

# 9. Courses API

## List Courses

```txt
GET /courses
```

Query parameters:

```txt
?page=1&per_page=12
?stream_slug=medical
?stream_id=1
?search=mbbs
```

## Course Detail

```txt
GET /courses/{slug}
```

---

# 10. Photo Gallery API

## List Photo Gallery

```txt
GET /photo-gallery
```

Query parameters:

```txt
?page=1&per_page=12
```

## Gallery Detail

```txt
GET /photo-gallery/{slug}
```

---

# 11. Video Gallery API

## List Video Gallery

```txt
GET /video-gallery
```

## Video Detail

```txt
GET /video-gallery/{slug}
```

---

# 12. Student Corner API

## List Student Corner Items

```txt
GET /student-corner
```

## Student Corner Detail

```txt
GET /student-corner/{slug}
```

---

# 13. Public Content APIs

## Event / Media

```txt
GET /event-media
GET /event-media/{slug}
```

## Client Feedback

```txt
GET /client-feedback
GET /client-feedback/{slug}
```

## Success Stories

```txt
GET /success-stories
GET /success-stories/{slug}
```

## Pages

```txt
GET /pages
GET /pages/{slug}
```

---

# 14. Blogs / News API

## List Blogs

```txt
GET /blogs
```

Query parameters:

```txt
?page=1&per_page=12&search=mbbs
```

## Blog Detail

```txt
GET /blogs/{slug}
```

---

# 15. Notifications API

## List Notifications

```txt
GET /notifications
```

---

# 16. Fee Structure API

## List Fee Structures

```txt
GET /fee-structures
```

Query parameters:

```txt
?university_id=49
?country_id=10
?course_id=1
```

---

# 17. Global Search API

## Search Frontend Content

```txt
GET /search?q=bangladesh
```

Recommended minimum search length: 2 characters.

---

# 18. Menus API

## Get Menus

```txt
GET /menus
```

Returns frontend header/footer/menu structure if configured.

---

# 19. FAQs API

## List FAQs

```txt
GET /faqs
```

---

# 20. Forms API

## Contact Form

```txt
POST /forms/contact
```

Body:

```json
{
  "name": "Student Name",
  "email": "student@example.com",
  "phone": "917006779532",
  "message": "I want admission guidance."
}
```

## Enquiry Form

```txt
POST /forms/enquiry-submit
```

Body:

```json
{
  "name": "Student Name",
  "phone": "917006779532",
  "email": "student@example.com",
  "country": "Bangladesh",
  "course": "MBBS",
  "message": "Please contact me."
}
```

## Apply Now Form

```txt
POST /forms/apply-now
```

Body:

```json
{
  "name": "Student Name",
  "phone": "917006779532",
  "email": "student@example.com",
  "course": "MBBS",
  "country": "Bangladesh",
  "university": "Ad Din Akij Medical College Hospital"
}
```

---

# 21. Student Portal API

## Student Login

```txt
POST /student/login
```

Body:

```json
{
  "email": "student@example.com",
  "password": "password"
}
```

## Student Profile

```txt
GET /student/profile
```

Auth method depends on final frontend login/security implementation.

---

# Frontend Developer Notes

1. Always use `https://api.epcsecure.in/api/v1` as the production API base.
2. Use `Accept: application/json` for all requests.
3. Use `Content-Type: application/json` for POST requests.
4. Images are returned as full URLs.
5. Paginated APIs return `data.items` and `data.pagination`.
6. Public frontend URLs should use `https://eduplanconsultants.com`, not the API domain.
7. Sensitive POST APIs should be protected by API key/rate limiting before public launch.
8. For WhatsApp template messages, the template name, language, and variable count must exactly match Meta-approved templates.

