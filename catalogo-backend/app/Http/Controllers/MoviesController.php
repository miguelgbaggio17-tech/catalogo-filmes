<?php

namespace App\Http\Controllers;

use App\Http\Requests\MoviesRequest;
use App\Models\Movie;
use Illuminate\Http\Request;

class MoviesController extends Controller
{
    public function index()
    {
        $movies = Movie::with(['name', 'synopsis', 'year', 'category_id', 'cover', 'link', 'user_id'])
            ->orderBy('created_at', 'desc')
            ->latest()
            ->get();

        return response()->json([
            'sucess' => true,
            'data' => $movies
        ], 200);
    }

    public function store(MoviesRequest $request)
    {
        $movies = Movie::create(
            [
                'name' => $request->name,
                'synopsis' => $request->synopsis,
                'year' => $request->year,
                'category_id' => $request->category_id,
                'cover' => $request->file('cover')->store('movies', 'public'),
                'link' => $request->link,
                'user_id' => $request->user_id
            ]
        );

        return response()->json([
            'success' => true,
            'data' => $movies
        ]);
    }
}
