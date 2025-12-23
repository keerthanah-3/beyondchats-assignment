<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    // GET /api/articles
    public function index()
    {
        return response()->json(Article::all(), 200);
    }

    // POST /api/articles
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string',
            'content' => 'required|string',
            'source_url' => 'nullable|string'
        ]);

        $article = Article::create([
            'title' => $request->title,
            'content' => $request->content,
            'source_url' => $request->source_url
        ]);

        return response()->json($article, 201);
    }
}
