# 🚀 API Testing Guide for Order Management System with PayPal

## Base URL
```
http://localhost:3000
```

## 📋 Available Endpoints

### 🛍️ **PRODUCT APIs**
```
GET    /api/products/getAll           - Get all products
POST   /api/products/create           - Create new product
GET    /api/products/getById/:id      - Get product by ID
PUT    /api/products/update/:id       - Update product
DELETE /api/products/delete/:id       - Delete product
```

### 👥 **USER APIs**
```
GET    /api/users/getAll              - Get all users
POST   /api/users/create              - Create new user
GET    /api/users/getById/:id         - Get user by ID
PUT    /api/users/update/:id          - Update user
DELETE /api/users/delete/:id          - Delete user
```

### 📦 **ORDER APIs (with PayPal Integration)**
```
GET    /api/orders/getAll             - Get all orders
POST   /api/orders/create             - Create new order (with PayPal)
GET    /api/orders/getById/:id        - Get order by ID
PUT    /api/orders/update/:id         - Update order
DELETE /api/orders/delete/:id         - Delete order
POST   /api/orders/paypal/capture     - Capture PayPal payment
POST   /api/orders/paypal/cancel      - Cancel PayPal payment
```

---

## 🧪 **Testing with cURL Commands**

### **1. Create a User First**
```bash
curl -X POST http://localhost:3000/api/users/create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### **2. Create a Product**
```bash
curl -X POST http://localhost:3000/api/products/create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "iPhone 15",
    "price": 999.99,
    "description": "Latest iPhone model",
    "category": "Electronics",
    "stockQuantity": 50
  }'
```

### **3. Create Order with PayPal Payment**
```bash
curl -X POST http://localhost:3000/api/orders/create \
  -H "Content-Type: application/json" \
  -d '{
    "customer": "USER_ID_FROM_STEP_1",
    "product": "PRODUCT_ID_FROM_STEP_2",
    "quantity": 2,
    "paymentMethod": "paypal"
  }'
```

### **4. Get All Orders**
```bash
curl -X GET http://localhost:3000/api/orders/getAll
```

### **5. Capture PayPal Payment** (after user approval)
```bash
curl -X POST http://localhost:3000/api/orders/paypal/capture \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "YOUR_ORDER_ID",
    "paypalOrderId": "PAYPAL_ORDER_ID_FROM_RESPONSE"
  }'
```

---

## 🔧 **Testing with Postman**

### **Collection Variables:**
- `baseUrl`: `http://localhost:3000`
- `userId`: (save from user creation response)
- `productId`: (save from product creation response)
- `orderId`: (save from order creation response)

### **Test Sequence:**

#### **Step 1: Create User**
- **Method**: POST
- **URL**: `{{baseUrl}}/api/users/create`
- **Body** (JSON):
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "securepassword"
}
```

#### **Step 2: Create Product**
- **Method**: POST
- **URL**: `{{baseUrl}}/api/products/create`
- **Body** (JSON):
```json
{
  "name": "MacBook Pro",
  "price": 1999.99,
  "description": "High-performance laptop",
  "category": "Computers",
  "stockQuantity": 25
}
```

#### **Step 3: Create Order with PayPal**
- **Method**: POST
- **URL**: `{{baseUrl}}/api/orders/create`
- **Body** (JSON):
```json
{
  "customer": "{{userId}}",
  "product": "{{productId}}",
  "quantity": 1,
  "paymentMethod": "paypal"
}
```

**Expected Response:**
```json
{
  "order": {
    "_id": "order_id",
    "customer": {...},
    "product": {...},
    "quantity": 1,
    "totalAmount": 1999.99,
    "paymentStatus": "pending",
    "paypalOrderId": "paypal_order_id"
  },
  "paypalOrderId": "5O190127TN364715T",
  "approvalUrl": "https://www.sandbox.paypal.com/checkoutnow?token=5O190127TN364715T"
}
```

#### **Step 4: Simulate PayPal Payment Capture**
- **Method**: POST
- **URL**: `{{baseUrl}}/api/orders/paypal/capture`
- **Body** (JSON):
```json
{
  "orderId": "{{orderId}}",
  "paypalOrderId": "paypal_order_id_from_previous_response"
}
```

---

## 🧪 **Quick Test Script (PowerShell)**

Save this as `test-api.ps1`:

```powershell
# Test API Script
$baseUrl = "http://localhost:3000"

# 1. Create User
Write-Host "Creating user..." -ForegroundColor Green
$userResponse = Invoke-RestMethod -Uri "$baseUrl/api/users/create" -Method POST -ContentType "application/json" -Body '{
  "name": "Test User",
  "email": "test@example.com",
  "password": "testpass123"
}'
$userId = $userResponse._id
Write-Host "User created: $userId" -ForegroundColor Yellow

# 2. Create Product
Write-Host "Creating product..." -ForegroundColor Green
$productResponse = Invoke-RestMethod -Uri "$baseUrl/api/products/create" -Method POST -ContentType "application/json" -Body '{
  "name": "Test Product",
  "price": 99.99,
  "description": "Test product description",
  "category": "Test Category",
  "stockQuantity": 10
}'
$productId = $productResponse._id
Write-Host "Product created: $productId" -ForegroundColor Yellow

# 3. Create Order with PayPal
Write-Host "Creating order with PayPal..." -ForegroundColor Green
$orderBody = @{
  customer = $userId
  product = $productId
  quantity = 1
  paymentMethod = "paypal"
} | ConvertTo-Json

$orderResponse = Invoke-RestMethod -Uri "$baseUrl/api/orders/create" -Method POST -ContentType "application/json" -Body $orderBody
Write-Host "Order created with PayPal approval URL:" -ForegroundColor Yellow
Write-Host $orderResponse.approvalUrl -ForegroundColor Cyan

# 4. Get all orders
Write-Host "Getting all orders..." -ForegroundColor Green
$allOrders = Invoke-RestMethod -Uri "$baseUrl/api/orders/getAll" -Method GET
Write-Host "Total orders: $($allOrders.Count)" -ForegroundColor Yellow
```

---

## 🔍 **Testing Steps**

### **1. Start Your Server**
```bash
node app.js
```

### **2. Test Basic Functionality**
1. Create a user
2. Create a product  
3. Create an order (this will return PayPal approval URL)
4. Visit the approval URL to approve payment
5. Capture the payment using the capture endpoint

### **3. Test PayPal Flow**
1. **Create Order** → Get `approvalUrl`
2. **Visit URL** → User approves payment on PayPal
3. **Capture Payment** → Complete the transaction
4. **Check Order Status** → Verify payment is completed

---

## 📱 **Sample Frontend Integration**

Here's a simple HTML file to test PayPal integration:

```html
<!DOCTYPE html>
<html>
<head>
    <title>PayPal Test</title>
    <script src="https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID&currency=USD"></script>
</head>
<body>
    <div id="paypal-button-container"></div>
    
    <script>
        paypal.Buttons({
            createOrder: function(data, actions) {
                // Call your API to create order
                return fetch('/api/orders/create', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        customer: 'USER_ID',
                        product: 'PRODUCT_ID',
                        quantity: 1,
                        paymentMethod: 'paypal'
                    })
                }).then(res => res.json())
                  .then(data => data.paypalOrderId);
            },
            onApprove: function(data, actions) {
                // Call your API to capture payment
                return fetch('/api/orders/paypal/capture', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        orderId: 'YOUR_ORDER_ID',
                        paypalOrderId: data.orderID
                    })
                }).then(res => res.json())
                  .then(data => alert('Payment successful!'));
            }
        }).render('#paypal-button-container');
    </script>
</body>
</html>
```

Ready to test! Start with the cURL commands or use Postman for a better testing experience. 🚀
