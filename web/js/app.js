// Sample data simulation (In production, this would connect to MySQL via API)
const sampleData = {
    sales: [
        { branch_name: 'Sydney Central', total_sales: 125000, transactions: 450 },
        { branch_name: 'Melbourne CBD', total_sales: 110000, transactions: 380 },
        { branch_name: 'Brisbane North', total_sales: 95000, transactions: 320 },
        { branch_name: 'Perth West', total_sales: 88000, transactions: 290 },
        { branch_name: 'Adelaide South', total_sales: 75000, transactions: 250 }
    ],
    customers: [
        { name: 'John Smith', purchases: 15, total_spent: 2500 },
        { name: 'Sarah Johnson', purchases: 12, total_spent: 1800 },
        { name: 'Mike Wilson', purchases: 8, total_spent: 1200 },
        { name: 'Emily Davis', purchases: 20, total_spent: 3200 },
        { name: 'Chris Brown', purchases: 6, total_spent: 950 }
    ],
    branches: [
        { branch_id: 1, name: 'Sydney Central', location: 'Sydney CBD', staff_count: 25 },
        { branch_id: 2, name: 'Melbourne CBD', location: 'Melbourne CBD', staff_count: 22 },
        { branch_id: 3, name: 'Brisbane North', location: 'Brisbane QLD', staff_count: 18 },
        { branch_id: 4, name: 'Perth West', location: 'Perth WA', staff_count: 15 },
        { branch_id: 5, name: 'Adelaide South', location: 'Adelaide SA', staff_count: 12 }
    ],
    products: [
        { name: 'Wireless Headphones', category: 'Electronics', price: 299, stock: 45 },
        { name: 'Coffee Machine', category: 'Appliances', price: 549, stock: 23 },
        { name: 'Running Shoes', category: 'Sports', price: 159, stock: 67 },
        { name: 'Office Chair', category: 'Furniture', price: 399, stock: 12 },
        { name: 'Smartphone', category: 'Electronics', price: 899, stock: 34 }
    ],
    complaints: [
        { id: 1, customer: 'Alex Thompson', issue: 'Product Quality', status: 'Resolved', date: '2024-05-15' },
        { id: 2, customer: 'Lisa Wong', issue: 'Delivery Delay', status: 'Pending', date: '2024-05-20' },
        { id: 3, customer: 'David Miller', issue: 'Wrong Item', status: 'In Progress', date: '2024-05-18' },
        { id: 4, customer: 'Anna Garcia', issue: 'Refund Request', status: 'Resolved', date: '2024-05-10' }
    ],
    staff: [
        { id: 101, name: 'Mark Anderson', branch: 'Sydney Central', shifts_this_week: 5 },
        { id: 102, name: 'Jenny Lee', branch: 'Melbourne CBD', shifts_this_week: 4 },
        { id: 103, name: 'Tom Wilson', branch: 'Brisbane North', shifts_this_week: 6 },
        { id: 104, name: 'Maria Santos', branch: 'Perth West', shifts_this_week: 5 },
        { id: 105, name: 'James Taylor', branch: 'Adelaide South', shifts_this_week: 4 }
    ]
};

function showLoading(elementId) {
    document.getElementById(elementId).innerHTML = '<div class="loading">Loading data...</div>';
}

function createTable(headers, data) {
    let table = '<table><thead><tr>';
    headers.forEach(header => table += `<th>${header}</th>`);
    table += '</tr></thead><tbody>';
    
    data.forEach(row => {
        table += '<tr>';
        Object.values(row).forEach(cell => table += `<td>${cell}</td>`);
        table += '</tr>';
    });
    
    table += '</tbody></table>';
    return table;
}

function loadSalesData() {
    showLoading('salesChart');
    
    setTimeout(() => {
        const headers = ['Branch', 'Total Sales ($)', 'Transactions'];
        const tableData = sampleData.sales.map(item => ({
            branch: item.branch_name,
            sales: item.total_sales.toLocaleString(),
            transactions: item.transactions
        }));
        
        document.getElementById('salesChart').innerHTML = 
            '<div class="success">Sales data loaded successfully!</div>' +
            createTable(headers, tableData);
    }, 1000);
}

function loadCustomerData() {
    showLoading('customerData');
    
    setTimeout(() => {
        const headers = ['Customer Name', 'Purchases', 'Total Spent ($)'];
        const tableData = sampleData.customers.map(item => ({
            name: item.name,
            purchases: item.purchases,
            spent: item.total_spent.toLocaleString()
        }));
        
        document.getElementById('customerData').innerHTML = 
            '<div class="success">Customer data loaded successfully!</div>' +
            createTable(headers, tableData);
    }, 800);
}

function loadBranchData() {
    showLoading('branchData');
    
    setTimeout(() => {
        const headers = ['Branch ID', 'Name', 'Location', 'Staff Count'];
        const tableData = sampleData.branches.map(item => ({
            id: item.branch_id,
            name: item.name,
            location: item.location,
            staff: item.staff_count
        }));
        
        document.getElementById('branchData').innerHTML = 
            '<div class="success">Branch data loaded successfully!</div>' +
            createTable(headers, tableData);
    }, 900);
}

function loadProductData() {
    showLoading('productData');
    
    setTimeout(() => {
        const headers = ['Product Name', 'Category', 'Price ($)', 'Stock'];
        const tableData = sampleData.products.map(item => ({
            name: item.name,
            category: item.category,
            price: item.price,
            stock: item.stock
        }));
        
        document.getElementById('productData').innerHTML = 
            '<div class="success">Product data loaded successfully!</div>' +
            createTable(headers, tableData);
    }, 700);
}

function loadComplaintData() {
    showLoading('complaintData');
    
    setTimeout(() => {
        const headers = ['ID', 'Customer', 'Issue', 'Status', 'Date'];
        const tableData = sampleData.complaints.map(item => ({
            id: item.id,
            customer: item.customer,
            issue: item.issue,
            status: item.status,
            date: item.date
        }));
        
        document.getElementById('complaintData').innerHTML = 
            '<div class="success">Complaint data loaded successfully!</div>' +
            createTable(headers, tableData);
    }, 600);
}

function loadStaffData() {
    showLoading('staffData');
    
    setTimeout(() => {
        const headers = ['Staff ID', 'Name', 'Branch', 'Shifts This Week'];
        const tableData = sampleData.staff.map(item => ({
            id: item.id,
            name: item.name,
            branch: item.branch,
            shifts: item.shifts_this_week
        }));
        
        document.getElementById('staffData').innerHTML = 
            '<div class="success">Staff data loaded successfully!</div>' +
            createTable(headers, tableData);
    }, 1100);
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    console.log('AussieRetailers Analytics Platform loaded successfully!');
});
