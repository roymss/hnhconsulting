<!DOCTYPE html>
<html>
<head>
    <title>New Order</title>
</head>
<body>
    <h2>New Service Order Received</h2>
    <p><strong>Order ID:</strong> {{ $orderData['orderId'] }}</p>
    <p><strong>Service:</strong> {{ $orderData['selectedService'] }}</p>
    <br>
    <p><strong>Client Details:</strong></p>
    <ul>
        <li>Name: {{ $orderData['clientName'] }}</li>
        <li>Email: {{ $orderData['clientEmail'] }}</li>
        <li>Phone / WA: {{ $orderData['clientPhone'] }}</li>
        <li>Business Name: {{ $orderData['businessName'] }}</li>
    </ul>
    <br>
    <p><strong>Description:</strong></p>
    <p>{{ $orderData['businessDesc'] ?? 'N/A' }}</p>
    <br>
    <p>The PDF summary is attached to this email.</p>
</body>
</html>
