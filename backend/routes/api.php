<?php

use App\Http\Controllers\PropertyController;
use Illuminate\Support\Facades\Route;

// ربط طلبات قراءة قائمة العقارات وتفاصيل العقار بالمتحكم
Route::get('/properties', [PropertyController::class, 'index']);
Route::get('/properties/{id}', [PropertyController::class, 'show']);
