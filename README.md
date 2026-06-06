# AussieRetailers Analytics Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Database: MySQL](https://img.shields.io/badge/Database-MySQL-blue.svg)](https://www.mysql.com/)
[![Status: Production Ready](https://img.shields.io/badge/Status-Production%20Ready-green.svg)]()

*Comprehensive retail analytics database platform for multi-branch operations and customer insights*

## Overview

AussieRetailers Analytics Platform is a robust database solution designed for retail chains operating across multiple locations. The platform provides comprehensive data management and analytics capabilities for sales performance, customer behavior, inventory tracking, staff scheduling, and complaint resolution.

Built with scalability and performance in mind, this system enables retail managers to make data-driven decisions through advanced SQL analytics, real-time reporting, and operational intelligence. The platform supports complex queries for trend analysis, customer segmentation, and operational optimization across all business functions.

Whether you're analyzing quarterly sales performance, tracking customer satisfaction metrics, or optimizing staff allocation, AussieRetailers Analytics provides the foundation for enterprise-level retail intelligence.

## Key Features

• **Multi-Branch Operations** - Centralized database supporting unlimited retail locations with location-specific analytics
• **Customer Relationship Management** - Complete customer profiles with purchase history and interaction tracking  
• **Sales Performance Analytics** - Real-time sales data with advanced querying capabilities for trend analysis
• **Product Inventory Management** - Comprehensive product catalog with category classification and pricing
• **Staff Scheduling System** - Employee shift management with branch assignment and workload distribution
• **Customer Complaint Tracking** - Integrated complaint resolution system with customer satisfaction monitoring
• **Advanced SQL Analytics** - Complex queries for business intelligence and operational insights
• **Scalable Architecture** - Optimized schema design supporting high-volume transaction processing

## Tech Stack

- **Database Engine**: MySQL 8.0.30+
- **Backend**: PHP 7.4+ with PDO MySQL
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Modern CSS Grid, Flexbox, Gradients
- **Character Set**: UTF8MB4 with AI collation
- **Storage Engine**: InnoDB for ACID compliance
- **Platform**: Cross-platform compatibility (Windows, macOS, Linux)
- **Development Tools**: MySQL Workbench, phpMyAdmin compatible
- **Deployment**: Python HTTP Server, PHP Built-in Server, Apache/Nginx ready

## Installation & Setup

### Prerequisites
- MySQL Server 8.0 or higher
- MySQL Workbench (recommended) or command-line access
- Minimum 100MB disk space for initial data load

### Database Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/fawcetteugene/aussieretailers-analytics.git
   cd aussieretailers-analytics
   ```

2. **Import the database schema**
   ```bash
   mysql -u root -p < database_schema.sql
   ```

   Or using MySQL Workbench:
   - Open MySQL Workbench
   - File → Open SQL Script → Select `database_schema.sql`
   - Execute the script (Lightning bolt icon)

3. **Verify installation**
   ```sql
   USE aussieretailers_analytics;
   SHOW TABLES;
   SELECT COUNT(*) FROM sales; -- Should return sample data
   ```

### Environment Configuration

No additional environment variables required. The database is self-contained with all necessary sample data included.

## Web Interface Deployment

### Quick Start
```bash
# Start development server
python3 -m http.server 8080 --directory web/
# or with PHP
php -S localhost:8080 -t web/
```

### Access Dashboard
Open your browser to: http://localhost:8080

The web interface provides:
- **Interactive Dashboard** with real-time analytics
- **Responsive Design** for mobile and desktop
- **Data Visualization** for all database tables
- **Professional UI/UX** with modern styling

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md)

## Usage

### Basic Queries

**Get sales performance by branch:**
```sql
SELECT b.branch_name, SUM(s.total_amount) as total_sales
FROM sales s 
JOIN branchdetails b ON s.branch_id = b.branch_id
GROUP BY b.branch_id
ORDER BY total_sales DESC;
```

**Customer analysis:**
```sql
SELECT c.name, COUNT(s.sale_id) as purchase_count, 
       SUM(s.total_amount) as total_spent
FROM customerdetails c
LEFT JOIN sales s ON c.customer_id = s.customer_id
GROUP BY c.customer_id;
```

**Staff efficiency report:**
```sql
SELECT ssd.staff_id, b.branch_name, 
       COUNT(*) as shifts_worked
FROM staffshiftdetails ssd
JOIN branchdetails b ON ssd.branch_id = b.branch_id
GROUP BY ssd.staff_id, b.branch_id;
```

### Advanced Analytics

The database supports complex analytical queries for:
- Seasonal sales trends
- Customer lifetime value calculations
- Product performance analysis
- Staff productivity metrics
- Complaint resolution tracking

## Project Structure

```
aussieretailers-analytics/
├── database_schema.sql          # Complete database schema with sample data
├── web/                        # Web application frontend
│   ├── index.html             # Main dashboard interface
│   ├── css/style.css          # Modern responsive styling
│   ├── js/app.js              # Interactive analytics logic
│   └── api/index.php          # PHP backend API for MySQL
├── README.md                   # Project documentation
├── DEPLOYMENT.md              # Web deployment guide
├── CHANGELOG.md               # Version history and updates
├── LICENSE                    # MIT license
├── package.json               # Web app configuration
└── .gitignore                # Git ignore rules
```

### Database Schema

- **branchdetails** - Store locations and branch information
- **customerdetails** - Customer profiles and contact information  
- **productdetails** - Product catalog with categories and pricing
- **sales** - Transaction records with customer and product linkage
- **staffshiftdetails** - Employee scheduling and branch assignments
- **complaintdetails** - Customer complaint tracking and resolution

## Contributing Guidelines

We welcome contributions to improve the AussieRetailers Analytics Platform!

### How to Contribute

1. **Fork the repository** and create a feature branch
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following these standards:
   - Use consistent SQL formatting and naming conventions
   - Add comments for complex queries or schema modifications
   - Test all changes with sample data

3. **Submit a Pull Request** with:
   - Clear description of changes made
   - Any new dependencies or requirements
   - Screenshots or examples if applicable

### Coding Standards

- Use snake_case for table and column names
- Include proper foreign key constraints
- Add indexes for frequently queried columns
- Document any new stored procedures or functions

### Bug Reports

Report issues using GitHub Issues with:
- Database version and operating system
- Complete error messages
- Steps to reproduce the problem
- Expected vs actual behavior

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact & Support

- **WhatsApp**: +254794689731
- **LinkedIn**: [https://www.linkedin.com/in/fawcetteugene/](https://www.linkedin.com/in/fawcetteugene/)

## Acknowledgments

- MySQL development team for the robust database engine
- Retail industry best practices for schema design
- Open source community for analytics methodologies
