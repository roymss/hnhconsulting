<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>Order Summary - {{ $orderId }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            color: #333;
            line-height: 1.6;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #34d399;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .header h1 {
            margin: 0;
            color: #0f172a;
        }
        .order-meta {
            font-size: 14px;
            color: #64748b;
        }
        .section {
            margin-bottom: 30px;
        }
        .section-title {
            font-size: 18px;
            color: #0f172a;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 5px;
            margin-bottom: 15px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th, td {
            text-align: left;
            padding: 10px;
            border-bottom: 1px solid #e2e8f0;
        }
        th {
            width: 30%;
            color: #64748b;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>HnH Consulting</h1>
        <p>Order Summary Form</p>
    </div>

    <div class="section">
        <div class="section-title">Order Information</div>
        <table>
            <tr>
                <th>Order ID</th>
                <td>{{ $orderId }}</td>
            </tr>
            <tr>
                <th>Service Selected</th>
                <td>{{ $selectedService }}</td>
            </tr>
        </table>
    </div>

    <div class="section">
        <div class="section-title">Client Details</div>
        <table>
            <tr>
                <th>Client Name</th>
                <td>{{ $clientName }}</td>
            </tr>
            <tr>
                <th>Email Address</th>
                <td>{{ $clientEmail }}</td>
            </tr>
            <tr>
                <th>WhatsApp / Phone</th>
                <td>{{ $clientPhone }}</td>
            </tr>
            <tr>
                <th>Business Name</th>
                <td>{{ $businessName }}</td>
            </tr>
            <tr>
                <th>Additional Notes</th>
                <td>{{ $businessDesc ?? '-' }}</td>
            </tr>
        </table>
    </div>

    <div style="text-align: center; margin-top: 50px; font-size: 12px; color: #94a3b8;">
        &copy; {{ date('Y') }} HnH Consulting. All rights reserved.
    </div>
</body>
</html>
