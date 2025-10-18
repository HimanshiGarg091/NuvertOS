# NuvertOS Assignment - Full Stack Web App

A full-stack web application for managing chemical compounds with Angular frontend and Node.js/Express backend.

## 🏗️ Project Structure

```
nuvertos-assignment/
├── backend/          # Node.js + Express + Sequelize + MySQL
├── frontend/         # Angular 17 + Angular Material
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v18+)
- MySQL (v8+)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp env.sample .env
   ```
   
   Edit `.env` with your MySQL credentials:
   ```
   PORT=4000
   NODE_ENV=development
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=nuvertos_db
   DB_USER=root
   DB_PASS=your_password
   DB_DIALECT=mysql
   CSV_PATH=../compounds.csv
   ```

4. **Create MySQL database:**
   ```sql
   CREATE DATABASE nuvertos_db;
   ```

5. **Run database migrations:**
   ```bash
   npm run db:migrate
   ```

6. **Import CSV data (optional):**
   ```bash
   npm run import:csv
   ```

7. **Start backend server:**
   ```bash
   npm start
   ```

   Backend will be available at: `http://localhost:4000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   ng serve
   ```

   Frontend will be available at: `http://localhost:4200`

## 📋 Features

### Backend API Endpoints

- `GET /api/compounds?page=1&limit=10` - Paginated compound list
- `GET /api/compounds/:id` - Get single compound
- `POST /api/compounds` - Create new compound
- `PUT /api/compounds/:id` - Update compound
- `DELETE /api/compounds/:id` - Delete compound
- `GET /api/health` - Health check

### Frontend Features

- **Compound Gallery**: Interactive cards with pagination (10 per page)
- **Compound Details**: Full compound information with high-res image
- **Edit Form**: Update compound name, image URL, and description
- **Responsive Design**: Mobile-friendly with Angular Material
- **Routing**: Clean URLs for navigation

## 🛠️ Development

### Backend Scripts

```bash
npm run dev          # Start with nodemon
npm start            # Start production server
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database
npm run import:csv   # Import CSV data
```

### Frontend Scripts

```bash
ng serve             # Start development server
ng build             # Build for production
ng test              # Run unit tests
```

## 📊 Database Schema

### Compounds Table

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key, auto increment |
| name | VARCHAR | Compound name |
| image | TEXT | Image URL |
| description | TEXT | Compound description |
| createdAt | DATE | Creation timestamp |
| updatedAt | DATE | Last update timestamp |

## 🔧 Configuration

### Environment Variables

Backend uses `.env` file for configuration:
- `PORT`: Server port (default: 4000)
- `DB_HOST`: MySQL host
- `DB_PORT`: MySQL port
- `DB_NAME`: Database name
- `DB_USER`: Database user
- `DB_PASS`: Database password
- `CSV_PATH`: Path to CSV file for import

### API Configuration

Frontend API URL is configured in `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:4000/api'
};
```

## 🧪 Testing

### Backend Health Check

```bash
curl http://localhost:4000/api/health
```

### Frontend Testing

```bash
cd frontend
ng test
```

## 📝 CSV Import

To import compound data from CSV:

1. Place your `compounds.csv` file in the project root
2. Ensure CSV has headers: `id,name,image,description`
3. Run import script:
   ```bash
   cd backend
   npm run import:csv
   ```

## 🚀 Production Deployment

### Backend

1. Set `NODE_ENV=production` in `.env`
2. Run migrations: `npm run db:migrate`
3. Start server: `npm start`

### Frontend

1. Build: `ng build --configuration production`
2. Serve static files from `dist/` directory

## 📱 Screenshots

- **Gallery View**: Paginated compound cards with Material Design
- **Detail View**: Full compound information with edit button
- **Edit Form**: Reactive forms with validation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is part of the NuvertOS assignment.
