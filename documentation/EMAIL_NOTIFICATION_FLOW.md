# Tapasya AI — Email Notification Flow Analysis

## 1. End-to-End Workflow Comparison

The diagram below contrasts the **current implementation** (which fails to deliver emails) against the **target architecture** (required for reliable delivery).

```mermaid
sequenceDiagram
    autonumber
    actor User as School Administrator
    participant Form as Contact.jsx (Frontend)
    participant API as /api/contact (Backend Endpoint)
    participant Validator as Input Validator
    participant Mailer as Email Service (Resend/SMTP)
    actor Admin as Tapasya AI (hello@tapasya.ai)

    rect rgb(60, 20, 20)
    Note over User,Form: CURRENT BROKEN IMPLEMENTATION
    User->>Form: Fills Name, School, Email, Phone, Message
    User->>Form: Clicks "Send Partnership Inquiry"
    Form->>Form: handleSubmit(e) -> setTimeout(1200ms)
    Form->>User: Displays "Message Received!"
    Note over Form,Admin: DATA DISCARDED IN MEMORY. NO EMAIL SENT!
    end

    rect rgb(20, 50, 30)
    Note over User,Admin: RECOMMENDED WORKING WORKFLOW
    User->>Form: Fills Form & Clicks Submit
    Form->>API: HTTP POST /api/contact (JSON payload)
    API->>Validator: Validates RFC5322 Email & Sanitizes text
    alt Validation Passed
        API->>Mailer: sendMail({ to: 'hello@tapasya.ai', ... })
        Mailer->>Admin: Delivers HTML Notification Email
        Mailer->>User: Sends Automated Acknowledgment Email
        API->>Form: Returns 200 OK
        Form->>User: Shows "Message Received!"
    else Validation Failed
        API->>Form: Returns 400 Bad Request
        Form->>User: Displays inline error alert
    end
    end
```

---

## 2. Detailed 12-Point Workflow Trace

| # | Step in Email Pipeline | Current Codebase Implementation | Why It Fails / Target Implementation |
|---|---|---|---|
| **1** | **Contact Page & Event** | [`src/components/Contact.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Contact.jsx#L57) has `<form onSubmit={handleSubmit}>`. | Event listener works, but merely triggers local timeout. |
| **2** | **Frontend Validation** | Basic HTML5 `required` attribute on `name`, `school`, and `email` inputs. | Passes invalid or empty spaces; lacks institutional email domain validation. |
| **3** | **API Endpoint** | **Non-existent.** No `/api/contact` or `/api/inquiry` route. | Browser does not make any network request. |
| **4** | **Request Model Validation** | **Non-existent.** No schema validation (Zod/Joi/Yup). | No server exists to parse or validate payload. |
| **5** | **Business Logic** | Simulated via `setTimeout(() => setSubmitted(true), 1200)`. | Drops state `{ name, school, email, phone, message }` completely. |
| **6** | **Email Service / Helper** | **Non-existent.** No Nodemailer, Resend, or SendGrid helper. | No mailing client initialized. |
| **7** | **SMTP / Provider Config** | **Non-existent.** No SMTP host, port, user, or API key in repo. | No transport mechanism established. |
| **8** | **Sender & Recipient** | Visual text shows `hello@tapasya.ai`, but never passed to code. | Recipient is never targeted by an email message envelope. |
| **9** | **Subject & Body Generation** | **Non-existent.** No HTML template or text body generator. | No template exists to format student count, school name, or query. |
| **10**| **Actual Sending Operation**| **Never happens.** | Zero packets sent over SMTP (Port 587/465) or HTTPS (Port 443). |
| **11**| **Exception Handling & Logs** | **Non-existent.** | No error logging or fallback alerting. |
| **12**| **Environment Variables** | No `.env` file present in project root. | Missing `RESEND_API_KEY` or `SMTP_HOST` / `SMTP_PASSWORD`. |

---

## 3. Recommended HTML Email Template for Admin Notifications

When the fix is applied, the email received at `hello@tapasya.ai` should follow this professional notification format:

```html
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #f6f8fc; margin: 0; padding: 20px; }
    .card { background: #ffffff; border-radius: 12px; max-width: 600px; margin: 0 auto; padding: 32px; border: 1px solid #e1e4ea; }
    .header { border-bottom: 2px solid #5B28C6; padding-bottom: 16px; margin-bottom: 24px; }
    .title { color: #0A1349; font-size: 22px; font-weight: bold; margin: 0; }
    .badge { display: inline-block; background: #5B28C6; color: white; padding: 4px 10px; border-radius: 6px; font-size: 12px; margin-top: 8px; }
    .field { margin-bottom: 16px; }
    .label { font-size: 12px; color: #6b7280; text-transform: uppercase; font-weight: 600; margin-bottom: 4px; }
    .value { font-size: 15px; color: #111827; font-weight: 500; }
    .message-box { background: #f9fafb; border-left: 4px solid #5B28C6; padding: 14px; font-size: 14px; color: #374151; }
    .footer { text-align: center; color: #9ca3af; font-size: 12px; margin-top: 24px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h2 class="title">New School Partnership Inquiry</h2>
      <span class="badge">Tapasya AI Lead</span>
    </div>
    <div class="field">
      <div class="label">Principal / Coordinator Name</div>
      <div class="value">{{name}}</div>
    </div>
    <div class="field">
      <div class="label">School Name</div>
      <div class="value">{{school}}</div>
    </div>
    <div class="field">
      <div class="label">Email Address</div>
      <div class="value"><a href="mailto:{{email}}">{{email}}</a></div>
    </div>
    <div class="field">
      <div class="label">Phone / WhatsApp</div>
      <div class="value"><a href="tel:{{phone}}">{{phone}}</a></div>
    </div>
    <div class="field">
      <div class="label">Inquiry Message</div>
      <div class="message-box">{{message}}</div>
    </div>
    <div class="footer">
      This notification was automatically sent by the Tapasya AI Contact Engine.
    </div>
  </div>
</body>
</html>
```
