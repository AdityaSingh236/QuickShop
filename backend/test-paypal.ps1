# PowerShell Test Script for PayPal Integration
# Run this in PowerShell after starting your server

Write-Host "🚀 PayPal Integration Test" -ForegroundColor Green
Write-Host "=========================" -ForegroundColor Green

$baseUrl = "http://localhost:3000"

Write-Host ""
Write-Host "💳 Test Card Details for PayPal Sandbox:" -ForegroundColor Yellow
Write-Host "Visa: 4032035729210683 | 01/2029 | CVV: 123" -ForegroundColor Cyan
Write-Host "Mastercard: 5425233430109903 | 01/2029 | CVV: 123" -ForegroundColor Cyan
Write-Host "Amex: 374245455400126 | 01/2029 | CVV: 1234" -ForegroundColor Cyan
Write-Host ""

# Test 1: Create User (if signup endpoint works)
Write-Host "1️⃣ Creating test user..." -ForegroundColor Green
try {
    $userBody = @{
        name = "Test User"
        email = "testuser@example.com"
        password = "testpass123"
    } | ConvertTo-Json

    $userResponse = Invoke-RestMethod -Uri "$baseUrl/api/users/signup" -Method POST -ContentType "application/json" -Body $userBody
    Write-Host "✅ User created successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ User creation failed - try manual creation" -ForegroundColor Red
}

# Test 2: Create Product
Write-Host ""
Write-Host "2️⃣ Creating test product..." -ForegroundColor Green
try {
    $productBody = @{
        name = "Test iPhone 15"
        price = 999.99
        description = "Test iPhone for PayPal integration"
        category = "Electronics"
        stockQuantity = 10
    } | ConvertTo-Json

    $productResponse = Invoke-RestMethod -Uri "$baseUrl/api/products/create" -Method POST -ContentType "application/json" -Body $productBody
    $productId = $productResponse._id
    Write-Host "✅ Product created: $productId" -ForegroundColor Green
} catch {
    Write-Host "❌ Product creation failed: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

# Test 3: Manual order creation instructions
Write-Host ""
Write-Host "3️⃣ Create PayPal Order (Manual Step):" -ForegroundColor Green
Write-Host "Use this command with your actual user ID:" -ForegroundColor Yellow
Write-Host ""
Write-Host "Invoke-RestMethod -Uri '$baseUrl/api/orders/create' -Method POST -ContentType 'application/json' -Body '{" -ForegroundColor Cyan
Write-Host '  "customer": "YOUR_USER_ID_HERE",' -ForegroundColor Cyan
Write-Host "  `"product`": `"$productId`"," -ForegroundColor Cyan
Write-Host '  "quantity": 1,' -ForegroundColor Cyan
Write-Host '  "paymentMethod": "paypal"' -ForegroundColor Cyan
Write-Host "}'" -ForegroundColor Cyan

Write-Host ""
Write-Host "🎯 Testing Flow:" -ForegroundColor Yellow
Write-Host "1. Get user ID from user creation or database" -ForegroundColor White
Write-Host "2. Run the order creation command above" -ForegroundColor White
Write-Host "3. Copy the approvalUrl from response" -ForegroundColor White
Write-Host "4. Open URL in browser" -ForegroundColor White
Write-Host "5. Use test card details to pay" -ForegroundColor White
Write-Host "6. Capture payment using capture endpoint" -ForegroundColor White

Write-Host ""
Write-Host "🔧 Capture Payment Command Template:" -ForegroundColor Yellow
Write-Host "Invoke-RestMethod -Uri '$baseUrl/api/orders/paypal/capture' -Method POST -ContentType 'application/json' -Body '{" -ForegroundColor Cyan
Write-Host '  "orderId": "YOUR_ORDER_ID",' -ForegroundColor Cyan
Write-Host '  "paypalOrderId": "PAYPAL_ORDER_ID_FROM_RESPONSE"' -ForegroundColor Cyan
Write-Host "}'" -ForegroundColor Cyan
