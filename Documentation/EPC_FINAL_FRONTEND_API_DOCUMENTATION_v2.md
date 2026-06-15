# Edu Plan Consultants — Final Frontend API Documentation v2

Base URL:
https://api.epcsecure.in/api/v1

Production Frontend:
https://eduplanconsultants.com

API Domain:
https://api.epcsecure.in

## Common Headers

For public GET APIs:
Accept: application/json

For protected APIs:
Accept: application/json
Content-Type: application/json
X-API-KEY: YOUR_FRONTEND_API_KEY

For Student Portal protected APIs:
Accept: application/json
Authorization: Bearer STUDENT_TOKEN

## Standard Response Format

Success:
{
  "status": true,
  "message": "Data fetched successfully.",
  "data": {}
}

Error:
{
  "status": false,
  "message": "Validation failed.",
  "errors": {}
}

---

# 1. Public APIs

## General Settings
GET /settings

Returns:
- website name
- logos
- favicon
- contact numbers
- WhatsApp number
- email
- address
- social links
- header/footer data

## USD Conversion Rate
GET /usd-conversion-rate

Returns USD to INR conversion rate for fee structure.

## Countries
GET /countries
GET /countries/{slug}

Filters:
?page=1
?search=bangladesh

## Universities
GET /universities
GET /universities/{slug}

Filters:
?country_slug=mbbs-in-bangladesh
?country_id=10
?search=medical
?top=1
?page=1

## Streams
GET /streams
GET /streams/{slug}

## Courses
GET /courses
GET /courses/{slug}

Filters:
?stream_slug=medical
?search=mbbs
?page=1

## Scholarship Exams
GET /scholarship-exams
GET /scholarship-exams/{slug}
GET /scholarship-exams/{slug}/instructions
GET /scholarship-exams/{slug}/questions

## Galleries
GET /photo-gallery
GET /video-gallery

## Student Corner
GET /student-corner

## Public Content
GET /event-media
GET /client-feedback
GET /success-stories
GET /pages
GET /pages/{slug}

## Blogs / News
GET /blogs
GET /blogs/{slug}

## Fee Structure
GET /fee-structures

Filters:
?university_id=49
?country_id=10
?course_id=1

## Global Search
GET /search?q=bangladesh

## Menus
GET /menus

## FAQs
GET /faqs

## Schema APIs
GET /schema/organization
GET /schema/breadcrumb?type=university&slug=ad-din-akij-medical-college-hospital
GET /schema/faq?type=scholarship&slug=epc-medical-scholarship-test-2026

Frontend Usage:
Inject schema output inside:
<script type="application/ld+json">
  JSON.stringify(schema)
</script>

---

# 2. Protected APIs

These require:
X-API-KEY: YOUR_FRONTEND_API_KEY

## WhatsApp APIs
POST /whatsapp/send-text

Body:
{
  "to": "917006779532",
  "message": "Hello test from EPC API"
}

POST /whatsapp/send-template

Body:
{
  "to": "917006779532",
  "template_name": "template_name_here",
  "language": "en_US",
  "variables": ["Value 1", "Value 2"]
}

POST /whatsapp/send-media

Body:
{
  "to": "917006779532",
  "type": "image",
  "media_url": "https://example.com/image.jpg",
  "caption": "Optional caption"
}

GET /whatsapp/health

Webhook:
GET /whatsapp/webhook
POST /whatsapp/webhook

Webhook verification URL example:
https://api.epcsecure.in/api/v1/whatsapp/webhook?hub_mode=subscribe&hub_verify_token=YOUR_VERIFY_TOKEN&hub_challenge=12345

---

# 3. Forms APIs

Protected with X-API-KEY.

## Contact Form
POST /forms/contact

Body:
{
  "name": "Student Name",
  "email": "student@example.com",
  "phone": "917006779532",
  "message": "I need counselling"
}

## Enquiry Submit
POST /forms/enquiry-submit

Body:
{
  "name": "Student Name",
  "phone": "917006779532",
  "email": "student@example.com",
  "course": "MBBS",
  "country": "Bangladesh",
  "message": "Need details"
}

## Apply Now
POST /forms/apply-now

Body:
{
  "name": "Student Name",
  "phone": "917006779532",
  "email": "student@example.com",
  "course": "MBBS",
  "country": "Bangladesh",
  "university": "Ad Din Akij Medical College Hospital"
}

---

# 4. Scholarship Submission APIs

Protected with X-API-KEY where applicable.

POST /scholarship-exams/{slug}/register
POST /scholarship-exams/{slug}/attempt
POST /scholarship-exams/{slug}/submit
GET /scholarship-exams/{slug}/result/{registration_id}

---

# 5. Student Portal / Lead View APIs

## Login
POST /student/login

Body:
{
  "mobile": "917006779532",
  "password": "student_password"
}

Response includes token:
{
  "status": true,
  "data": {
    "token": "TOKEN_HERE",
    "student": {}
  }
}

## Protected Student APIs

Use:
Authorization: Bearer TOKEN_HERE

GET /student/profile
GET /student/application-status
GET /student/documents
GET /student/payments
GET /student/receipts
GET /student/flight-details
GET /student/notifications

---

# 6. Security Rules

Public GET APIs:
- settings
- countries
- universities
- streams
- courses
- galleries
- content
- blogs
- schema

Protected APIs:
- forms
- WhatsApp send APIs
- student profile APIs
- student private records
- scholarship submit/register APIs if enabled

Recommended .env:
FRONTEND_API_KEY=your_strong_random_key_here
STUDENT_API_TOKEN_TTL_MINUTES=1440

---

# 7. Frontend Developer Notes

1. Use API base:
https://api.epcsecure.in/api/v1

2. Never call CRM domain from frontend unless instructed:
https://crm.epcsecure.in

3. For public data use GET.

4. For private or form submission APIs send:
X-API-KEY

5. For student dashboard APIs send:
Authorization: Bearer token

6. Store student token safely.

7. Inject schema JSON-LD in page head.

8. Use image URLs exactly as returned by API.

9. Use pagination response:
data.pagination.current_page
data.pagination.per_page
data.pagination.total
data.pagination.last_page

10. Always check:
status === true

---

# 8. Final Testing Checklist

Public:
[ ] GET /settings
[ ] GET /countries
[ ] GET /universities
[ ] GET /streams
[ ] GET /courses
[ ] GET /schema/organization

Protected:
[ ] POST /whatsapp/send-text with X-API-KEY
[ ] POST /forms/contact with X-API-KEY
[ ] POST /student/login
[ ] GET /student/profile with Bearer token

SEO Schema:
[ ] Organization schema
[ ] Breadcrumb schema
[ ] FAQ schema

WhatsApp:
[ ] Health check
[ ] Send text
[ ] Send template
[ ] Webhook verify
[ ] Incoming image preview

---

# 9. Current Project Status

Completed:
- WhatsApp Business API
- General Settings API
- USD Conversion Rate API
- Scholarship Exams API
- Countries API
- Universities API
- Streams API
- Courses API
- Photo Gallery API
- Video Gallery API
- Student Corner API
- Event/Media API
- Client Feedback API
- Success Stories API
- Pages API
- Blogs API
- Forms API
- Fee Structure API
- Global Search API
- Menus API
- FAQs API
- SEO Schema APIs
- Student Portal / Lead View API
- API security hardening

