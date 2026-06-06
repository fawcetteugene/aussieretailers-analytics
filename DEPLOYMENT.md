# AussieRetailers Analytics - Web Interface Deployment

## Quick Start

### Option 1: PHP Built-in Server (Recommended)
```bash
# Install PHP (if not already installed)
sudo apt install php php-mysql  # Ubuntu/Debian
# or
brew install php               # macOS

# Start the server
npm start
# or
php -S localhost:8080 -t web/
```

### Option 2: Python Simple Server
```bash
npm run dev
# or
python3 -m http.server 8080 --directory web/
```

### Option 3: Apache/Nginx Setup
1. Copy `web/` folder to your web server document root
2. Configure virtual host to point to the web directory
3. Ensure MySQL database is running with proper credentials

## Database Setup

1. Import the database schema:
```bash
mysql -u root -p < database_schema.sql
```

2. Update database credentials in `web/api/index.php`:
```php
$config = [
    'host' => 'localhost',
    'dbname' => 'aussieretailers_analytics',
    'username' => 'your_username',
    'password' => 'your_password'
];
```

## Access the Application

Open your browser and navigate to:
- **Local Development**: http://localhost:8080
- **Production**: Your domain/server IP

## Features

✅ **Responsive Dashboard** - Mobile-friendly interface
✅ **Real-time Data** - Live MySQL database connections
✅ **Interactive Analytics** - Click-to-load data sections
✅ **Modern UI/UX** - Professional design with animations
✅ **RESTful API** - PHP backend for database operations

## Deployment Options

### Vercel (Static Frontend)
```bash
npm install -g vercel
vercel --prod
```

### Netlify (Static Frontend)
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=web
```

### Heroku (Full Stack)
```bash
git push heroku main
```

### Docker
```bash
docker build -t aussieretailers-web .
docker run -p 8080:80 aussieretailers-web
```
