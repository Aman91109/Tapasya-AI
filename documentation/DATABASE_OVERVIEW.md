# Tapasya AI — Database Overview & Data Architecture

## 1. Current State: Zero Active Database

> [!IMPORTANT]
> **No Database Server Currently Connected:**
> The current Tapasya AI repository does **not** connect to any SQL (PostgreSQL, MySQL, SQLite) or NoSQL (MongoDB, DynamoDB, Firestore, Supabase) database.
> 
> All content presented to the user is statically stored in local JSON files located under [`src/data/`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/data).

---

## 2. Existing Static Schemas

### 2.1 Partner Schools Schema (`src/data/schools.json`)
Stores directory records of schools that have signed an educational MOU with Tapasya AI.

```json
[
  {
    "id": 1,
    "schoolLogo": "https://ui-avatars.com/api/?name=DPS&background=0A1349&color=fff&size=80&bold=true",
    "schoolName": "Delhi Public School, Noida",
    "location": "Noida, Uttar Pradesh",
    "mouSignedDate": "2024-10-01",
    "status": "active"
  }
]
```

| Field Name | Type | Description | Nullable | Example |
|---|---|---|---|---|
| `id` | Integer | Unique identifier for the partner school | No | `1` |
| `schoolLogo` | String (URL) | Direct image URL or UI-Avatars placeholder link | No | `https://ui-avatars.com/...` |
| `schoolName` | String | Full legal or display name of the school | No | `"Delhi Public School, Noida"` |
| `location` | String | City and State of campus | No | `"Noida, Uttar Pradesh"` |
| `mouSignedDate`| String (ISO Date)| Date the partnership MOU was executed | No | `"2024-10-01"` |
| `status` | String | Operational status (`active` / `inactive`) | No | `"active"` |

---

### 2.2 Workshop Sessions Schema (`src/data/sessions.json`)
Stores photographic and historical records of on-site classroom sessions.

```json
[
  {
    "id": 1,
    "image": "/gallery/session-1.jpg",
    "schoolName": "NIELIT Muzaffarpur, Daudpur",
    "date": "2026-09-01",
    "caption": "Foundations of Python — Interactive teaching session on Python programming fundamentals with students."
  }
]
```

| Field Name | Type | Description | Nullable | Example |
|---|---|---|---|---|
| `id` | Integer | Unique identifier for the gallery item | No | `1` |
| `image` | String (Path) | Relative path to image asset in `/public/gallery` | No | `"/gallery/session-1.jpg"` |
| `schoolName` | String | Campus or center where the workshop took place | No | `"NIELIT Muzaffarpur, Daudpur"` |
| `date` | String (ISO Date)| Date session took place (used for sorting) | No | `"2026-09-01"` |
| `caption` | String | Detailed caption shown in grid and lightbox | No | `"Foundations of Python..."` |

---

### 2.3 Testimonials Schema (`src/data/testimonials.json`)
Stores feedback quotes from school principals, coordinators, and students.

```json
[
  {
    "id": 1,
    "name": "Mrs. Priya Sharma",
    "role": "Principal",
    "school": "Delhi Public School, Noida",
    "quote": "Tapasya AI didn't just run a workshop — they transformed how our students think about technology...",
    "avatar": "https://ui-avatars.com/api/?name=Priya+Sharma&background=5B28C6&color=fff&size=80"
  }
]
```

| Field Name | Type | Description | Nullable | Example |
|---|---|---|---|---|
| `id` | Integer | Unique identifier for testimonial | No | `1` |
| `name` | String | Full name of reviewer | No | `"Mrs. Priya Sharma"` |
| `role` | String | Position or title | No | `"Principal"` or `"Student, Grade 11"` |
| `school` | String | School name and city | No | `"Delhi Public School, Noida"` |
| `quote` | String | Quote text displayed in carousel | No | `"Tapasya AI didn't just run..."` |
| `avatar` | String (URL) | Profile picture URL | No | `https://ui-avatars.com/...` |

---

## 3. Recommended Production Database Architecture

To transform Tapasya AI from a static marketing flyer into an enterprise EdTech portal, a relational database (PostgreSQL via Supabase or Prisma ORM) or document database (MongoDB) should be introduced.

### Entity Relationship Diagram (Target Architecture)

```mermaid
erDiagram
    INQUIRY {
        uuid id PK
        string full_name
        string school_name
        string email
        string phone
        text message
        string status
        timestamp created_at
    }

    SCHOOL {
        uuid id PK
        string name
        string city
        string state
        string logo_url
        date mou_date
        string status
        timestamp created_at
    }

    SESSION {
        uuid id PK
        uuid school_id FK
        date session_date
        string topic
        text caption
        string photo_url
        int student_count
    }

    PROGRAM_ENROLLMENT {
        uuid id PK
        uuid school_id FK
        string program_tier
        decimal monthly_fee
        date start_date
        string contract_status
    }

    SCHOOL ||--o{ SESSION : hosts
    SCHOOL ||--o{ PROGRAM_ENROLLMENT : contracts
    INQUIRY ||--o| SCHOOL : converts_to
```

### Proposed Table: `partnership_inquiries` (Solves the Contact Form Bug)
```sql
CREATE TABLE partnership_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(100) NOT NULL,
    school_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(25),
    message TEXT,
    ip_address VARCHAR(45),
    status VARCHAR(30) DEFAULT 'NEW', -- NEW, CONTACTED, MOU_IN_PROGRESS, REJECTED
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```
