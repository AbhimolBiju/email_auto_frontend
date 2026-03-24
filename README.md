# Promise Client - React Frontend

A large-scale, enterprise-grade React application built with a **feature-based (domain-driven) folder structure**.

This architecture is designed for scalability, maintainability, and smooth collaboration across multiple development teams.

## Tech Stack

- **React 18+** with **TypeScript**
- **Redux Toolkit** – For local / client-side state management (UI state, modals, forms, theme, etc.)
- **TanStack Query (React Query)** – For server state management (data fetching, caching, mutations, synchronization)
- **Tailwind CSS** – For styling and design system
- **React Router v6** – For routing
- **Axios** – For HTTP client (with interceptors)
- **Vite** – Build tool (recommended)

---

## 📁 Project Structure

```bash
src/
├── assets/                     # Static assets (images, icons, svgs, fonts)
├── components/                 # Reusable UI components shared across features
│   ├── ui/                     # Primitive UI components (Button, Input, Card, Table, Modal, etc.)
│   ├── layout/                 # Layout components (Header, Sidebar, DashboardLayout, etc.)
│   ├── common/                 # Other shared components (DataTable, ConfirmationDialog, etc.)
│   └── index.ts
│
├── features/                   # Core business features (organized by domain)
│   ├── auth/
│   │   ├── api/                # TanStack Query hooks (server state)
│   │   ├── components/         # Feature-specific components
│   │   ├── hooks/              # Custom hooks (useAuth, usePermissions, etc.)
│   │   ├── pages/              # Page components for routing
│   │   ├── store/              # Redux slices (local/client UI state)
│   │   ├── types/              # TypeScript types & interfaces
│   │   ├── utils/              # Feature-specific utilities
│   │   └── auth.slice.ts       # Redux slice
│   │
│   ├── dashboard/
│   ├── users/
│   ├── products/
│   ├── orders/
│   ├── reports/
│   ├── settings/
│   └── ...                     # Each major business domain gets its own folder
│
├── hooks/                      # Global custom React hooks (useDebounce, useClickOutside, etc.)
├── lib/                        # Core utilities & configurations
│   ├── api/
│   │   ├── axiosInstance.ts    # Axios instance with interceptors
│   │   └── queryClient.ts      # TanStack Query Client configuration
│   ├── utils/                  # General utility functions
│   ├── constants.ts
│   ├── helpers.ts
│   └── validation.ts
│
├── redux/                      # Global Redux store setup
│   ├── store.ts                # ConfigureStore + root reducer
│   ├── rootReducer.ts
│   └── hooks.ts                # useAppDispatch, useAppSelector
│
├── routes/                     # Routing configuration
│   ├── router.tsx
│   ├── ProtectedRoute.tsx
│   └── routes.config.ts
│
├── styles/                     # Global styles & Tailwind configuration
│   ├── globals.css             # Tailwind directives + CSS variables + global styles
│   └── themes.ts
│
├── types/                      # Global TypeScript type definitions
│   ├── index.ts
│   ├── api.ts
│   └── common.ts
│
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```
