<?php

namespace App\Http\Controllers;

use App\Http\Requests\MoviesRequest;
use App\Models\Category;
use App\Models\Movie;
use App\Models\User;
use Illuminate\Http\Request;

class MoviesController extends Controller
{
    public function index(Request $request)
    {
        $moviesQuery = Movie::with(['category', 'user']);

        if ($request->filled('year')) {
            $moviesQuery->where('year', $request->integer('year'));
        }

        if ($request->filled('category_id')) {
            $moviesQuery->where('category_id', $request->integer('category_id'));
        }

        $movies = $moviesQuery->latest()->get();

        $movies->transform(function (Movie $movie) {
            $movie->cover = $this->resolveCoverUrl($movie->cover);

            return $movie;
        });

        return response()->json([
            'success' => true,
            'data' => $movies
        ], 200);
    }

    public function store(MoviesRequest $request)
    {
        $data = $request->validated();
        $cover = $request->hasFile('cover')
            ? $request->file('cover')->store('movies', 'public')
            : $data['cover'];

        $data['cover'] = $cover;
        $movies = Movie::create($data);

        $movies->cover = $this->resolveCoverUrl($movies->cover);

        return response()->json([
            'success' => true,
            'data' => $movies
        ]);
    }

    public function show(Movie $movie)
    {
        $movie->load(['category', 'user']);
        $movie->cover = $this->resolveCoverUrl($movie->cover);

        return response()->json([
            'success' => true,
            'data' => $movie
        ]);
    }

    public function update(MoviesRequest $request, Movie $movie)
    {
        $data = $request->validated();

        if ($request->hasFile('cover')) {
            $data['cover'] = $request->file('cover')->store('movies', 'public');
        } elseif (empty($data['cover'])) {
            unset($data['cover']);
        }

        $movie->update($data);
        $movie->load(['category', 'user']);
        $movie->cover = $this->resolveCoverUrl($movie->cover);

        return response()->json([
            'success' => true,
            'data' => $movie
        ]);
    }

    public function destroy(Movie $movie)
    {
        $movie->delete();

        return response()->json([
            'success' => true
        ]);
    }

    public function categories()
    {
        return response()->json(
            Category::query()->orderBy('name')->get(['id', 'name'])
        );
    }

    public function users()
    {
        return response()->json(
            User::query()->orderBy('username')->get(['id', 'username'])
        );
    }

    private function resolveCoverUrl(string $cover): string
    {
        if (filter_var($cover, FILTER_VALIDATE_URL)) {
            return $cover;
        }

        return request()->getSchemeAndHttpHost() . '/storage/' . ltrim($cover, '/');
    }
}
