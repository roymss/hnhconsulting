<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ServiceController extends Controller
{
    /**
     * Admin: Display a listing of services.
     */
    public function index(Request $request)
    {
        $query = Service::ordered();

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        $services = $query->paginate(15)->withQueryString();
        $categories = Service::select('category')->distinct()->pluck('category');

        return Inertia::render('Admin/Services/Index', [
            'services' => $services,
            'filters' => $request->only(['search', 'category']),
            'categories' => $categories,
        ]);
    }

    /**
     * Admin: Show form for creating a new service.
     */
    public function create()
    {
        return Inertia::render('Admin/Services/Form', [
            'service' => null,
        ]);
    }

    /**
     * Admin: Store a newly created service.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'icon' => 'nullable|string',
            'category' => 'required|string|max:100',
            'price' => 'nullable|string|max:100',
            'badge' => 'nullable|string|max:50',
            'is_featured' => 'boolean',
            'sort_order' => 'integer',
        ]);

        Service::create($validated);

        return redirect()->route('admin.services.index')
            ->with('success', 'Layanan berhasil ditambahkan.');
    }

    /**
     * Admin: Show form for editing a service.
     */
    public function edit(Service $service)
    {
        return Inertia::render('Admin/Services/Form', [
            'service' => $service,
        ]);
    }

    /**
     * Admin: Update the specified service.
     */
    public function update(Request $request, Service $service)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'icon' => 'nullable|string',
            'category' => 'required|string|max:100',
            'price' => 'nullable|string|max:100',
            'badge' => 'nullable|string|max:50',
            'is_featured' => 'boolean',
            'sort_order' => 'integer',
        ]);

        $service->update($validated);

        return redirect()->route('admin.services.index')
            ->with('success', 'Layanan berhasil diperbarui.');
    }

    /**
     * Admin: Remove the specified service.
     */
    public function destroy(Service $service)
    {
        $service->delete();

        return redirect()->route('admin.services.index')
            ->with('success', 'Layanan berhasil dihapus.');
    }

    /**
     * Public: Display all services grouped by category.
     */
    public function publicIndex()
    {
        $services = Service::ordered()->get()->groupBy('category');

        return Inertia::render('Services/Index', [
            'servicesByCategory' => $services,
        ]);
    }

    /**
     * Public: Display services for a specific category.
     */
    public function showCategory(string $category)
    {
        $decodedCategory = urldecode($category);

        // Map URL slugs to display names
        $categoryMap = [
            'badan-usaha' => 'Badan Usaha',
            'perizinan' => 'Perizinan',
            'lainnya' => 'Lainnya',
            'special-packages' => 'Special Packages',
        ];

        $categoryName = $categoryMap[$decodedCategory] ?? $decodedCategory;

        $services = Service::where('category', $categoryName)->ordered()->get();

        $allCategories = Service::select('category')->distinct()->pluck('category');

        return Inertia::render('Services/Category', [
            'services' => $services,
            'category' => $categoryName,
            'allCategories' => $allCategories,
        ]);
    }
}
