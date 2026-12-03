# PixelForge — Image Processing Service

A full-stack image upload, management, and transformation web application built with **JavaScript (ES Modules)**, **Node.js, Express, Sharp, MongoDB**, and a modular **React + Vite + TailwindCSS + Zustand** frontend studio.

This project implements the backend architecture and system design requirements from the [roadmap.sh Image Processing Service](https://roadmap.sh/projects/image-processing-service) challenge, paired with an interactive real-time web studio.

---

## Features

### Backend (REST API & Sharp Engine)
- **Authentication & Authorization:** User registration and login with `bcryptjs` password hashing, JWT (`1d` expiry) bearer authentication, and route-level protection (`exportValidation` + `isLogin` middlewares). Supports logging in with either `username` or `email`.
- **Validated Image Uploads:** `multer` upload pipeline restricting uploads to JPEG, PNG, and WebP images up to `10 MB`, stored with UUID filenames in `backend/Uploads/originals/` while automatically extracting dimensions (`width`, `height`) via `sharp`.
- **Full Sharp Transformation Pipeline:**
  - **Crop:** Exact region extraction (`left`, `top`, `width`, `height`)
  - **Resize & Fit:** Custom width/height with Sharp strategies (`cover`, `contain`, `fill`, `inside`, `outside`)
  - **Orientation:** Arbitrary or preset rotation angles (`-360` to `360`), vertical `flip`, and horizontal `mirror`/`flop`
  - **Filters:** `grayscale`, Gaussian `blur` (`0.3` to `100`), and `sharpen`
  - **Dynamic SVG Watermark:** Text watermark rendered onto the bottom-right corner via Sharp SVG compositing
  - **Format & Quality Conversion:** Export to `jpeg`, `png`, `webp`, or `avif` with configurable compression quality (`1`–`100`)
- **Versioned History & Querying:** Each transformation is saved to `backend/Uploads/processed/` and recorded in MongoDB under the image's `transformations` array. Gallery listing supports search (`q` / `search`), pagination, and sorting via `vanta-api`.
- **Direct Download Support:** Retrieve original or format-matched transformed images directly via `?download=true&format=<fmt>`.

### Frontend (PixelForge Studio)
- **Interactive Visual Crop Canvas:** Click-and-drag directly on the image to draw a crop box, drag the box to reposition, resize via 8 corner/edge handles, toggle rule-of-thirds guides, or lock aspect ratios (`Free`, `1:1`, `16:9`, `4:3`, `9:16`).
- **Real-Time Live Preview:** Instant client-side CSS preview for rotation (`-180°` to `+180°`, ±90° buttons, presets), flip/mirror, grayscale, blur, sharpen, and live watermark overlay before committing server-side processing.
- **Hold to Compare:** Press and hold to compare your unsaved live edits against the current base canvas.
- **Version History Switcher:** Browse and switch between original and all rendered `v1`, `v2`, ... versions and download any version with one click.
- **Dashboard & Gallery:** Drag-and-drop image uploader, live gallery cards with metadata badges (`width × height`, file size, edit count), search filter, and pagination.
- **Clean Modular Architecture:** Global state managed with **Zustand** (`persist` for auth state), studio form state managed with `useReducer`, and `ImageStudio` cleanly decomposed into feature-scoped hooks, reducer helpers, and focused UI panels.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Node.js (ESM), Express 5, Mongoose 9 (MongoDB), Sharp, Multer, Yup, JSON Web Token, bcryptjs, vanta-api, Morgan, CORS |
| **Frontend** | React 19, Vite 8, TailwindCSS v4, Zustand 5, React Router 7, Axios, Formik, Yup, React Hot Toast, Lucide React |

---

## Project Structure

```text
Image Processing Service/
├── backend/
│   ├── Config/
│   │   └── dbConnection.js          # MongoDB connection setup
│   ├── Middlewares/
│   │   ├── exportValidation.js      # JWT extraction & request context attachment
│   │   └── isLogin.js               # 401 guard for protected routes
│   ├── Modules/
│   │   ├── Auth/                    # auth.js, authCn.js, authValidator.js
│   │   ├── Image/                   # image.js, imageCn.js, imageMd.js, imageService.js, imageValidator.js
│   │   └── User/                    # userMd.js
│   ├── Uploads/
│   │   ├── originals/               # Uploaded source images
│   │   └── processed/               # Sharp transformation outputs
│   ├── Utils/
│   │   └── multerConfig.js          # File filter, 10MB limit, UUID disk storage
│   ├── app.js                       # Express app, static /uploads, routes, error handler
│   ├── server.js                    # DB boot + HTTP listener
│   └── package.json
└── frontend/
    ├── src/
    │   ├── Components/              # Shared Navbar & Footer
    │   ├── Layout/                  # Main shell layout
    │   ├── Pages/
    │   │   ├── Auth/                # Sign In & Register views (Formik + Yup)
    │   │   ├── Dashboard/           # Drag-and-drop uploader, search, paginated gallery
    │   │   └── ImageStudio/         # Modular studio feature
    │   │       ├── index.jsx
    │   │       ├── studioReducer.js
    │   │       ├── hooks/           # useImageStudio.js, useCanvasCrop.js
    │   │       └── components/      # StudioHeader, CanvasPreview, CropOverlay, VersionHistory, ControlSidebar, panels/
    │   ├── Router/                  # Protected & public routes
    │   ├── Services/                # Axios client with Zustand token interceptor
    │   ├── Store/                   # authStore.js, imageStore.js
    │   └── Utils/                   # notify.js (toast notifications)
    └── package.json
```

---

## Getting Started

### Prerequisites
- **Node.js** `v20.11+` (required for `import.meta.dirname`)
- **MongoDB** instance (local MongoDB or MongoDB Atlas connection string)

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd "Image Processing Service"
```

### 2. Configure & Run Backend
```bash
cd backend
npm install
```

Create a `backend/.env` file:
```env
PORT=5000
BASE_DB_URL=mongodb+srv://<username>:<password>@<cluster-url>/?retryWrites=true&w=majority
BASE_DB_NAME=image-processing-service
JWT_SECRET=your_super_secret_jwt_key
```

Start the backend server:
```bash
npm run dev
```
The API will be available at `http://localhost:5000`.

### 3. Configure & Run Frontend
Open a second terminal:
```bash
cd frontend
npm install
```

Create a `frontend/.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_BASE_URL=http://localhost:5000
```

Start the Vite development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## API Reference

All `/api/images` endpoints require an `Authorization: Bearer <token>` header.

### Authentication
| Method | Endpoint | Description | Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user | `{ "username", "email", "password" }` |
| `POST` | `/api/auth/login` | Authenticate & receive JWT | `{ "username", "password" }` *(username or email)* |

### Images & Transformations
| Method | Endpoint | Description | Params / Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/images` | Upload an image | `multipart/form-data` field `image` |
| `GET` | `/api/images` | List user images | Query: `page`, `limit`, `search` (or `q`) |
| `GET` | `/api/images/:id` | Get image & transformation history | Query: `download=true`, `format` |
| `POST` | `/api/images/:id/transform` | Run Sharp transformation pipeline | JSON options (see example below) |

#### Example Transformation Request (`POST /api/images/:id/transform`)
```json
{
  "crop": {
    "left": 100,
    "top": 50,
    "width": 800,
    "height": 600
  },
  "width": 640,
  "height": 480,
  "fit": "cover",
  "rotate": 90,
  "flip": false,
  "mirror": false,
  "grayscale": true,
  "blur": 1.5,
  "sharpen": true,
  "watermarkText": "PixelForge 2026",
  "format": "webp",
  "quality": 85
}
```

---

## Acknowledgments
- Project specification inspired by [roadmap.sh — Image Processing Service](https://roadmap.sh/projects/image-processing-service).
