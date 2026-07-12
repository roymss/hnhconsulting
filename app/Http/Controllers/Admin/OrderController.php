<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::orderBy('created_at', 'desc')->paginate(10);
        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders
        ]);
    }

    public function downloadPdf(Order $order)
    {
        // Reconstruct the array format that the PDF view expects
        $data = [
            'orderId' => $order->order_id,
            'businessName' => $order->business_name,
            'businessDesc' => $order->business_desc,
            'clientName' => $order->client_name,
            'clientEmail' => $order->client_email,
            'clientPhone' => $order->client_phone,
            'selectedService' => $order->selected_service,
        ];

        $pdf = Pdf::loadView('pdf.order', $data);
        return $pdf->download("Order-{$order->order_id}.pdf");
    }
}
