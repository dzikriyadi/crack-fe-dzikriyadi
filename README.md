# Klikanan.dkk Frontend

Frontend untuk aplikasi booking class/event Klikanan.dkk. Aplikasi ini dipakai user untuk melihat katalog event, booking ticket, melihat ticket yang sudah dibeli, dan dipakai admin untuk mengelola event melalui dashboard.

## Deployment

- Frontend: Soon
- Backend API: Soon

## Features

- Homepage/catalog event dari database
- Search dan filter kategori event
- Event detail page
- Login dan register
- Checkout dummy flow
- Payment success page
- User dashboard untuk melihat ticket/event yang dibeli
- Admin dashboard
- Admin event list, add event, edit event, delete event
- Admin users dan transaction history
- Responsive layout untuk desktop dan mobile

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- REST API integration

## Installation

Pastikan backend sudah berjalan di `http://localhost:4000`.

```bash
npm install
```

Buat file `.env` di folder `fe`:

```env
NEXT_PUBLIC_API_URL="http://localhost:4000/api"
```

Jalankan development server:

```bash
npm run dev
```

Buka aplikasi:

```text
http://localhost:3000
```

## Usage

Login admin:

```text
Email: admin@klikanandkk.com
Password: password123
```

Login user:

```text
Email: user@klikanandkk.com
Password: password123
```

Admin dapat membuka dashboard di:

```text
http://localhost:3000/dashboard
```

User dapat membuka dashboard di:

```text
http://localhost:3000/user-dashboard
```

## Screenshots

Soon

## Notes

Frontend membaca token dari local storage. Pastikan backend, database, migration, dan seed sudah siap sebelum mencoba login atau booking.
