<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Mail;
use App\Mail\OrderSubmittedMail;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'businessName' => 'required|string|max:255',
            'businessDesc' => 'nullable|string',
            'clientName' => 'required|string|max:255',
            'clientEmail' => 'required|email|max:255',
            'clientPhone' => 'required|string|max:20',
            'selectedService' => 'required|string|max:255',
        ]);

        $orderId = 'LX-' . mt_rand(100000, 999999);
        $validated['orderId'] = $orderId;

        try {
            \App\Models\Order::create([
                'order_id' => $orderId,
                'business_name' => $validated['businessName'],
                'business_desc' => $validated['businessDesc'],
                'client_name' => $validated['clientName'],
                'client_email' => $validated['clientEmail'],
                'client_phone' => $validated['clientPhone'],
                'selected_service' => $validated['selectedService'],
            ]);

            return response()->json([
                'message' => 'Order submitted successfully',
                'orderId' => $orderId
            ]);
        } catch (\Exception $e) {
            \Log::error('Order submission failed: ' . $e->getMessage());
            return response()->json(['message' => 'Failed to process order'], 500);
        }
    }
}
