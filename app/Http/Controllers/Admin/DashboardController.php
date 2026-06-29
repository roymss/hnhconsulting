<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Service;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the admin dashboard overview.
     */
    public function index()
    {
        $stats = [
            'totalArticles' => Article::count(),
            'publishedArticles' => Article::where('is_published', true)->count(),
            'draftArticles' => Article::where('is_published', false)->count(),
            'totalServices' => Service::count(),
            'featuredServices' => Service::where('is_featured', true)->count(),
        ];

        $recentArticles = Article::with('author')
            ->latest()
            ->take(5)
            ->get();

        $recentServices = Service::ordered()
            ->take(5)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentArticles' => $recentArticles,
            'recentServices' => $recentServices,
        ]);
    }
}
