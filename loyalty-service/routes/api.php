<?php

use App\Http\Controllers\PointsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/points/grant', [PointsController::class, 'grantPoints']);
Route::post('/points/redeem', [PointsController::class, 'redeemPoints']);
Route::get('/points/user/{id}', [PointsController::class, 'getUserPoints']);
