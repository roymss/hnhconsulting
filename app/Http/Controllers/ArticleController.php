<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ArticleController extends Controller
{
    /**
     * Admin: Display a listing of articles.
     */
    public function index(Request $request)
    {
        $query = Article::with('author')->latest();

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('excerpt', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            if ($request->status === 'published') {
                $query->where('is_published', true);
            } elseif ($request->status === 'draft') {
                $query->where('is_published', false);
            }
        }

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        $articles = $query->paginate(10)->withQueryString();

        $categories = Article::select('category')->distinct()->pluck('category');

        return Inertia::render('Admin/Articles/Index', [
            'articles' => $articles,
            'filters' => $request->only(['search', 'status', 'category']),
            'categories' => $categories,
        ]);
    }

    /**
     * Admin: Show the form for creating a new article.
     */
    public function create()
    {
        return Inertia::render('Admin/Articles/Form', [
            'article' => null,
        ]);
    }

    /**
     * Admin: Store a newly created article.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'nullable|string|max:500',
            'body' => 'required|string',
            'category' => 'required|string|max:100',
            'is_published' => 'boolean',
            'thumbnail' => 'nullable|image|max:2048',
        ]);

        $validated['author_id'] = Auth::id();
        $validated['slug'] = Str::slug($validated['title']);

        if ($validated['is_published'] ?? false) {
            $validated['published_at'] = now();
        }

        if ($request->hasFile('thumbnail')) {
            $validated['thumbnail'] = $request->file('thumbnail')->store('articles', 'public');
        }

        Article::create($validated);

        return redirect()->route('admin.articles.index')
            ->with('success', 'Artikel berhasil dibuat.');
    }

    /**
     * Admin: Show the form for editing an article.
     */
    public function edit(Article $article)
    {
        return Inertia::render('Admin/Articles/Form', [
            'article' => $article->load('author'),
        ]);
    }

    /**
     * Admin: Update the specified article.
     */
    public function update(Request $request, Article $article)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'nullable|string|max:500',
            'body' => 'required|string',
            'category' => 'required|string|max:100',
            'is_published' => 'boolean',
            'thumbnail' => 'nullable|image|max:2048',
        ]);

        if (($validated['is_published'] ?? false) && !$article->published_at) {
            $validated['published_at'] = now();
        }

        if (!($validated['is_published'] ?? false)) {
            $validated['published_at'] = null;
        }

        if ($request->hasFile('thumbnail')) {
            // Delete old thumbnail if exists
            if ($article->thumbnail && \Storage::disk('public')->exists($article->thumbnail)) {
                \Storage::disk('public')->delete($article->thumbnail);
            }
            $validated['thumbnail'] = $request->file('thumbnail')->store('articles', 'public');
        } else {
            // Keep the current thumbnail
            unset($validated['thumbnail']);
        }

        $article->update($validated);

        return redirect()->route('admin.articles.index')
            ->with('success', 'Artikel berhasil diperbarui.');
    }

    /**
     * Admin: Remove the specified article.
     */
    public function destroy(Article $article)
    {
        if ($article->thumbnail && \Storage::disk('public')->exists($article->thumbnail)) {
            \Storage::disk('public')->delete($article->thumbnail);
        }

        $article->delete();

        return redirect()->route('admin.articles.index')
            ->with('success', 'Artikel berhasil dihapus.');
    }

    /**
     * Public: Display all published articles.
     */
    public function publicIndex(Request $request)
    {
        $query = Article::published()->with('author')->latest('published_at');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('excerpt', 'like', "%{$search}%");
            });
        }

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        $articles = $query->paginate(9)->withQueryString();
        $categories = Article::published()->select('category')->distinct()->pluck('category');

        return Inertia::render('Articles/Index', [
            'articles' => $articles,
            'filters' => $request->only(['search', 'category']),
            'categories' => $categories,
        ]);
    }

    /**
     * Public: Display a single article.
     */
    public function show(string $slug)
    {
        $article = Article::published()->with('author')->where('slug', $slug)->firstOrFail();

        $relatedArticles = Article::published()
            ->where('category', $article->category)
            ->where('id', '!=', $article->id)
            ->latest('published_at')
            ->take(3)
            ->get();

        return Inertia::render('Articles/Show', [
            'article' => $article,
            'relatedArticles' => $relatedArticles,
        ]);
    }
}
