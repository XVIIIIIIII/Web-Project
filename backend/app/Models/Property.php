<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

// تمثيل سجل عقار من جدول العقارات
class Property extends Model
{
    // تثبيت دقة الأرقام وتفسير حالة التأثيث عند قراءة السجل
    protected function casts(): array
    {
        return [
            'monthly_rent' => 'decimal:2',
            'area' => 'decimal:2',
            'is_furnished' => 'boolean',
        ];
    }
}
