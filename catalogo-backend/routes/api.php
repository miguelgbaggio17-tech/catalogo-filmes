<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MoviesController;


Route::get('/movies', [MoviesController::class, 'index']);
Route::post('/movies', [MoviesController::class, 'store']);
Route::get('/movies/{movie}', [MoviesController::class, 'show']);
Route::put('/movies/{movie}', [MoviesController::class, 'update']);
Route::delete('/movies/{movie}', [MoviesController::class, 'destroy']);
Route::get('/categories', [MoviesController::class, 'categories']);
Route::get('/users', [MoviesController::class, 'users']);
