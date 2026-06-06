<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Database configuration
$config = [
    'host' => 'localhost',
    'dbname' => 'aussieretailers_analytics',
    'username' => 'root',
    'password' => ''
];

class DatabaseAPI {
    private $pdo;
    
    public function __construct($config) {
        try {
            $this->pdo = new PDO(
                "mysql:host={$config['host']};dbname={$config['dbname']};charset=utf8mb4",
                $config['username'],
                $config['password'],
                [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
            );
        } catch (PDOException $e) {
            $this->sendError("Database connection failed: " . $e->getMessage());
        }
    }
    
    public function getSalesData() {
        $sql = "SELECT b.branch_name, SUM(s.total_amount) as total_sales, COUNT(s.sale_id) as transactions 
                FROM sales s 
                JOIN branchdetails b ON s.branch_id = b.branch_id 
                GROUP BY b.branch_id 
                ORDER BY total_sales DESC 
                LIMIT 10";
        return $this->executeQuery($sql);
    }
    
    public function getCustomerData() {
        $sql = "SELECT c.name, COUNT(s.sale_id) as purchases, SUM(s.total_amount) as total_spent 
                FROM customerdetails c 
                LEFT JOIN sales s ON c.customer_id = s.customer_id 
                GROUP BY c.customer_id 
                ORDER BY total_spent DESC 
                LIMIT 10";
        return $this->executeQuery($sql);
    }
    
    public function getBranchData() {
        $sql = "SELECT branch_id, branch_name, location FROM branchdetails ORDER BY branch_id LIMIT 10";
        return $this->executeQuery($sql);
    }
    
    public function getProductData() {
        $sql = "SELECT name, category, price FROM productdetails ORDER BY price DESC LIMIT 10";
        return $this->executeQuery($sql);
    }
    
    public function getComplaintData() {
        $sql = "SELECT complaint_id, customer_id, complaint_date, status 
                FROM complaintdetails 
                ORDER BY complaint_date DESC 
                LIMIT 10";
        return $this->executeQuery($sql);
    }
    
    public function getStaffData() {
        $sql = "SELECT s.staff_id, b.branch_name, COUNT(*) as shifts_worked 
                FROM staffshiftdetails s 
                JOIN branchdetails b ON s.branch_id = b.branch_id 
                GROUP BY s.staff_id, b.branch_id 
                LIMIT 10";
        return $this->executeQuery($sql);
    }
    
    private function executeQuery($sql) {
        try {
            $stmt = $this->pdo->query($sql);
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            $this->sendError("Query failed: " . $e->getMessage());
        }
    }
    
    private function sendError($message) {
        http_response_code(500);
        echo json_encode(['error' => $message]);
        exit;
    }
    
    public function sendResponse($data) {
        echo json_encode(['success' => true, 'data' => $data]);
    }
}

// Handle API requests
$api = new DatabaseAPI($config);
$endpoint = $_GET['endpoint'] ?? '';

switch ($endpoint) {
    case 'sales':
        $api->sendResponse($api->getSalesData());
        break;
    case 'customers':
        $api->sendResponse($api->getCustomerData());
        break;
    case 'branches':
        $api->sendResponse($api->getBranchData());
        break;
    case 'products':
        $api->sendResponse($api->getProductData());
        break;
    case 'complaints':
        $api->sendResponse($api->getComplaintData());
        break;
    case 'staff':
        $api->sendResponse($api->getStaffData());
        break;
    default:
        http_response_code(404);
        echo json_encode(['error' => 'Endpoint not found']);
}
?>
