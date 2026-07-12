<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\ArticleController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ServiceController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Public Article routes
Route::get('/articles', [ArticleController::class, 'publicIndex'])->name('articles.index');
Route::get('/articles/{slug}', [ArticleController::class, 'show'])->name('articles.show');

// Order Submission
Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');

// Public Service routes
Route::get('/services', [ServiceController::class, 'publicIndex'])->name('services.index');
Route::get('/services/{category}', [ServiceController::class, 'showCategory'])->name('services.category');

// Admin Dashboard routes (authenticated)
Route::middleware(['auth', 'verified', \App\Http\Middleware\IsAdmin::class])->group(function () {
    // Main Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Admin Articles CRUD
    Route::get('/dashboard/articles', [ArticleController::class, 'index'])->name('admin.articles.index');
    Route::get('/dashboard/articles/create', [ArticleController::class, 'create'])->name('admin.articles.create');
    Route::post('/dashboard/articles', [ArticleController::class, 'store'])->name('admin.articles.store');
    Route::get('/dashboard/articles/{article}/edit', [ArticleController::class, 'edit'])->name('admin.articles.edit');
    Route::put('/dashboard/articles/{article}', [ArticleController::class, 'update'])->name('admin.articles.update');
    Route::delete('/dashboard/articles/{article}', [ArticleController::class, 'destroy'])->name('admin.articles.destroy');

    // Admin Services CRUD
    Route::get('/dashboard/services', [ServiceController::class, 'index'])->name('admin.services.index');
    Route::get('/dashboard/services/create', [ServiceController::class, 'create'])->name('admin.services.create');
    Route::post('/dashboard/services', [ServiceController::class, 'store'])->name('admin.services.store');
    Route::get('/dashboard/services/{service}/edit', [ServiceController::class, 'edit'])->name('admin.services.edit');
    Route::put('/dashboard/services/{service}', [ServiceController::class, 'update'])->name('admin.services.update');
    Route::delete('/dashboard/services/{service}', [ServiceController::class, 'destroy'])->name('admin.services.destroy');
    // Admin Orders
    Route::get('/dashboard/orders', [\App\Http\Controllers\Admin\OrderController::class, 'index'])->name('admin.orders.index');
    Route::get('/dashboard/orders/{order}/pdf', [\App\Http\Controllers\Admin\OrderController::class, 'downloadPdf'])->name('admin.orders.pdf');
});


Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';

