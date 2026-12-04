# SYSMP - Document Management System

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

Modern document management system designed specifically for small teams and workgroups. SYSMP streamlines document tracking, internal delivery workflows, and deadline management without the complexity of enterprise solutions. Built with React frontend and Node.js backend.

## System Architecture

```mermaid
graph TD
    subgraph Frontend
        A[App React] --> B[API Service]
        B --> C[AuthService]
        B --> D[UserService]
        B --> E[ExtrasService]
        B --> F[FisicosService]
        B --> M[SuspensosService]
    end

    subgraph Backend
        G[Express Server] --> H[Routes]
        H --> I[Controllers]
        I --> J[Services]
        J --> K[Repositories]
        K --> L[(PostgreSQL - Supabase)]
        N[Socket.IO] --- G
    end

    B <-->|HTTP/JWT| G
    A <-->|WebSocket/JWT| N

    style A fill:#48781e,stroke:#333,stroke-width:2px
    style G fill:#422673,stroke:#333,stroke-width:2px
    style L fill:#003b57,stroke:#333,stroke-width:2px
```

## Communication Flow

```mermaid
sequenceDiagram
    participant User
    participant React as Frontend React
    participant API as API Service
    participant Express as Backend Express
    participant DB as PostgreSQL

    User->>React: User interaction
    React->>API: service call (axios)
    API->>Express: HTTP request with JWT
    Express->>Express: token validation
    Express->>DB: Query/Operation
    DB->>Express: Result
    Express->>API: JSON response
    API->>React: Processed data
    React->>User: Interface update
```

## Features

- **User Authentication** - Secure login system with token-based authentication (no public registration - user accounts managed by admin)
- **Dashboard Analytics** - Visual document statistics and deadline tracking for better team oversight
- **Document Management** - Track metadata and ownership of extrajudicial, physical and suspended documents (content remains external)
- **Real-Time Updates** - Changes are signalled to connected users over Socket.IO
- **Internal Delivery System** - Record and monitor document handoffs between team members
- **Deadline Tracking** - Automated countdown for document due dates with visual indicators
- **User Management** - Role-based access control (Admin/User) for appropriate permissions
- **Responsive Design** - Fully mobile-friendly interface for access anywhere
- **Search & Filter** - Quickly locate documents using advanced search and filtering options

## How It Works

SYSMP focuses on **document metadata management** rather than document storage:

- Document details (title, owner, deadline, etc.) are stored in the database
- Physical documents remain in your existing storage systems
- The system tracks internal handoffs, reviews, and deadlines
- Daily countdown tracking helps ensure timely deliveries

## Technology Stack

### Frontend

- **Framework**: React 18 with TypeScript 5
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 3
- **Routing**: React Router 7
- **HTTP Client**: Axios
- **Real Time**: Socket.IO client

### Backend

- **Runtime**: Node.js 22
- **Framework**: Express 4 (plain JavaScript, ES modules)
- **Database**: PostgreSQL (Supabase), accessed with `pg`
- **Authentication**: JWT (JSON Web Tokens)
- **Real Time**: Socket.IO

### Hosting

- **Frontend**: Vercel
- **Backend**: Render
- **Database**: Supabase, with a GitHub Actions workflow that reads it on a schedule

## Project Structure

```text
sysmp/
├── frontend/            # React application
├── backend/
│   ├── src/             # API: routes, controllers, services, repositories
│   └── test/            # Authentication and authorization tests
└── .github/             # Supabase ping workflow and its script
```

## Getting Started

### Prerequisites

- Node.js 22.12 or newer
- npm
- A PostgreSQL database with the application tables (the schema is not included in this repository)

### Backend Setup

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/mateusribeirocampos/sysmp.git
   cd sysmp/backend
   npm install
   ```

2. Create the environment file:

   ```bash
   cp .env.example .env
   ```

   Set `JWT_SECRET` and either `DATABASE_URL` or the `DB_*` variables.

3. Start the server (port `3000` by default):

   ```bash
   npm run dev
   ```

### Frontend Setup

1. From the `backend` directory, in another terminal:

   ```bash
   cd ../frontend
   npm install
   cp .env.example .env.local
   ```

2. Start the development server (port `5173`):

   ```bash
   npm run dev
   ```

### Tests and Build

```bash
cd backend && node --experimental-test-module-mocks --test
cd frontend && npm run build
```

## Roadmap

Features planned for future releases:

- **Email Notifications** - Automated alerts for approaching deadlines
- **Document Templates** - Pre-configured metadata for common document types
- **Reporting Module** - Generate insights on document workflows and bottlenecks
- **API Integrations** - Connect with common storage providers (Google Drive, OneDrive, etc.)
- **Audit Logging** - Comprehensive history of all document interactions

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Commit your changes:

   ```bash
   git commit -m 'Add awesome feature'
   ```

4. Push to your branch:

   ```bash
   git push origin feature/your-feature
   ```

5. Open a Pull Request.

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.
