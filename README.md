# BakiMalBikri Admin Panel

BakiMalBikri মার্কেটপ্লেস ম্যানেজমেন্টের জন্য তৈরি একটি React-ভিত্তিক অ্যাডমিন ড্যাশবোর্ড। এর মাধ্যমে ইউজার, সেলার ভেরিফিকেশন, লিস্টিং মডারেশন, অর্ডার, রিভিউ, ক্যাটাগরি, রিপোর্ট এবং রোল-পারমিশন পরিচালনা করা যায়।

---

## Tech Stack

- **Framework:** React `^19.0.0` + Vite `^6.0.7`
- **Routing:** `react-router-dom` `^7.1.1`
- **HTTP Client:** `axios` `^1.7.9`
- **Styling:** Tailwind CSS `^4.0.0` (`@tailwindcss/vite`)
- **Icons:** `lucide-react` `^0.469.0`

---

## Project Structure

```text
src/
├── App.jsx                      # Route ও ProtectedRoute কনফিগারেশন
├── main.jsx                     # App এন্ট্রি পয়েন্ট
├── index.css                    # গ্লোবাল স্টাইল
├── components/
│   └── Layout.jsx               # সাইডবার নেভিগেশন, মোবাইল ড্রয়ার ও লগআউট
├── services/
│   └── api.js                   # Axios ইনস্ট্যান্স, বেস URL ও Auth Interceptor
└── pages/
    ├── LoginPage.jsx            # অ্যাডমিন লগইন
    ├── DashboardPage.jsx        # KPI ওভারভিউ ও সাম্প্রতিক ডেটা
    ├── UsersPage.jsx            # ইউজার ম্যানেজমেন্ট (রোল ও ব্লক/আনব্লক)
    ├── VerificationsPage.jsx    # সেলার NID/Trade License অনুমোদন
    ├── ListingsPage.jsx         # লিস্টিং মডারেশন (Hide/Restore)
    ├── ReportsPage.jsx          # ফ্ল্যাগড/রিপোর্টেড লিস্টিং তালিকা
    ├── RolesPage.jsx            # রোল ও পারমিশন ম্যানেজমেন্ট
    └── AdminSectionsPage.jsx    # Orders, Reviews, Categories, Statistics, Settings
```

---

## API Configuration

- **File:** `src/services/api.js`
- **Environment Variable:** `.env` ফাইলে `VITE_API_BASE_URL`
- **Default Base URL:** `https://bakimalbackend.flutterdeveloper.xyz/api/v1`
- **Authentication:**
  - Request interceptor `localStorage.getItem('admin_token')` থেকে টোকেন নিয়ে `Authorization: Bearer <token>` হেডারে পাঠায়।
  - Response interceptor `401` স্ট্যাটাস পেলে `admin_token` এবং `admin_user` `localStorage` থেকে মুছে দেয়।

---

## Modules, Features & API Mapping

### 1. Authentication & Route Protection
- **Files:** `src/pages/LoginPage.jsx`, `src/App.jsx`, `src/components/Layout.jsx`
- **Route:** `/login`
- **কাজ:**
  - ইমেইল/ফোন ও পাসওয়ার্ড দিয়ে অ্যাডমিন লগইন।
  - কেবল `data.user?.role === 'admin'` হলে লগইন অনুমোদন করে এবং `admin_token` ও `admin_user` `localStorage`-এ সেভ করে।
  - `ProtectedRoute` টোকেন না থাকলে `/login`-এ রিডাইরেক্ট করে।
  - `Layout.jsx`-এ রেসপনসিভ সাইডবার ও লগআউট বাটন রয়েছে।
- **API:**
  - `POST /auth/login` — Body: `{ phoneOrEmail, password }`

---

### 2. Dashboard
- **File:** `src/pages/DashboardPage.jsx`
- **Route:** `/`
- **কাজ:**
  - ৪টি KPI কার্ড দেখায়: **Total users**, **Active listings**, **Total orders**, **Pending verifications**।
  - সর্বশেষ ৫টি লিস্টিং এবং সর্বশেষ ৫টি পেন্ডিং ভেরিফিকেশন রিকোয়েস্ট দেখায়।
- **API:**
  - `GET /admin/stats`
  - `GET /admin/listings`
  - `GET /admin/verifications`

---

### 3. Users Management
- **File:** `src/pages/UsersPage.jsx`
- **Route:** `/users`
- **কাজ:**
  - সব বায়ার, সেলার ও স্টাফদের তালিকা দেখায় এবং নাম বা ফোন/ইমেইল দিয়ে সার্চ করা যায়।
  - প্রতিটি ইউজারের রোল পরিবর্তন করা যায়।
  - কনফার্মেশন মডালের মাধ্যমে ইউজারকে **Block** বা **Unblock** করা যায়।
- **API:**
  - `GET /admin/users`
  - `GET /admin/roles`
  - `PATCH /admin/users/:userId/role` — Body: `{ roleId }`
  - `PATCH /admin/users/:userId/block` — Body: `{ blocked }`

---

### 4. Seller Verifications
- **File:** `src/pages/VerificationsPage.jsx`
- **Route:** `/verifications`
- **কাজ:**
  - সেলারদের জমা দেওয়া NID / Trade License আবেদনগুলো কার্ড আকারে দেখায়।
  - অ্যাডমিন প্রতিটি আবেদন **Approve** বা **Reject** করতে পারে।
- **API:**
  - `GET /admin/verifications`
  - `PATCH /admin/verifications/:id` — Body: `{ status: 'approved' | 'rejected' }`

---

### 5. Listings Moderation
- **File:** `src/pages/ListingsPage.jsx`
- **Route:** `/listings`
- **কাজ:**
  - প্ল্যাটফর্মের সব লিস্টিং (Title, Category, Price, Seller, Status) টেবিলে দেখায়।
  - কোনো লিস্টিং **Hide** বা **Restore** (`Hidden` ↔ `Active`) করা যায়।
- **API:**
  - `GET /admin/listings`
  - `PATCH /admin/listings/:id/moderate` — Body: `{ status: 'Active' | 'Hidden' }`

---

### 6. Reports
- **File:** `src/pages/ReportsPage.jsx`
- **Route:** `/reports`
- **কাজ:**
  - বায়ার বা সেলারদের রিপোর্ট করা ফ্ল্যাগড লিস্টিংয়ের তালিকা, কারণ ও স্ট্যাটাস দেখায় (Read-only)।
- **API:**
  - `GET /admin/reports`

---

### 7. Orders
- **File:** `src/pages/AdminSectionsPage.jsx` (`OrdersPage`)
- **Route:** `/orders`
- **কাজ:**
  - সব অর্ডার (Order ID, Listing, Buyer, Seller, Offer Price, Status) টেবিলে দেখায়।
- **API:**
  - `GET /admin/orders`

---

### 8. Reviews
- **File:** `src/pages/AdminSectionsPage.jsx` (`ReviewsPage`)
- **Route:** `/reviews`
- **কাজ:**
  - বায়ার/রিভিউয়ারদের দেওয়া রেটিং ও কমেন্ট তালিকা আকারে দেখায়।
- **API:**
  - `GET /admin/reviews`

---

### 9. Categories
- **File:** `src/pages/AdminSectionsPage.jsx` (`CategoriesPage`)
- **Route:** `/categories`
- **কাজ:**
  - বিদ্যমান ক্যাটাগরিগুলোর তালিকা (ইংরেজি ও বাংলা নামসহ) দেখায় এবং নতুন ক্যাটাগরি যোগ করার ফর্ম দেয়।
- **API:**
  - `GET /categories`
  - `POST /admin/categories` — Body: `{ name, nameBn }`

---

### 10. Roles & Permissions
- **File:** `src/pages/RolesPage.jsx`
- **Route:** `/roles`
- **কাজ:**
  - সিস্টেম ও স্টাফ রোল তালিকা দেখায়।
  - নতুন স্টাফ রোল তৈরি করা যায় (`is_staff: true`, ডিফল্ট পারমিশন `['panel.access', 'dashboard.view']`)।
  - কাস্টম রোল ডিলিট করা যায় (`!role.is_system`)।
  - প্রতিটি রোলের জন্য গ্র্যানুলার পারমিশন টগল করে আপডেট করা যায়।
- **API:**
  - `GET /admin/roles`
  - `GET /admin/permissions`
  - `POST /admin/roles` — Body: `{ name, slug, description, is_staff, permissions }`
  - `PUT /admin/roles/:id` — Body: `{ permissions }`
  - `DELETE /admin/roles/:id`

---

### 11. Statistics & Settings (No Backend API Calls)
- **File:** `src/pages/AdminSectionsPage.jsx` (`StatisticsPage`, `SettingsPage`)
- **Routes:** `/statistics`, `/settings`
- **কাজ ও অবস্থা:**
  - `StatisticsPage`: বর্তমানে কোনো API-এর সাথে যুক্ত নয়; স্ট্যাটিক/হার্ডকোডেড ডেটা (`Top Category`, `Top Area`, `Avg. Savings`) দেখায়।
  - `SettingsPage`: শুধু কনফিগার করা `VITE_API_BASE_URL` প্রদর্শন করে; কোনো API কল করে না।

---

## Running Locally

```bash
npm install
npm run dev
```

প্রোডাকশন বিল্ডের জন্য:

```bash
npm run build
npm run preview
```
