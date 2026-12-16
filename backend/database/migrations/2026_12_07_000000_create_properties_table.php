<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

// إنشاء جدول العقارات وفرض قيود القيم داخل قاعدة البيانات
return new class extends Migration
{
    // حفظ المبالغ والمساحات والأعداد ضمن الحدود المسموحة
    public function up(): void
    {
        DB::statement(<<<'SQL'
            CREATE TABLE properties (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title VARCHAR(150) NOT NULL,
                description TEXT NOT NULL,
                type VARCHAR(20) NOT NULL CHECK (type IN ('apartment', 'warehouse', 'shop')),
                status VARCHAR(20) NOT NULL CHECK (status IN ('available', 'occupied')),
                city VARCHAR(100) NOT NULL,
                address VARCHAR(255) NOT NULL,
                monthly_rent DECIMAL(10,2) NOT NULL CHECK (typeof(monthly_rent) IN ('integer','real') AND monthly_rent >= 0),
                currency VARCHAR(3) NOT NULL,
                area DECIMAL(10,2) NOT NULL CHECK (typeof(area) IN ('integer','real') AND area > 0),
                bedrooms INTEGER CHECK (bedrooms IS NULL OR (typeof(bedrooms) = 'integer' AND bedrooms >= 0)),
                bathrooms INTEGER CHECK (bathrooms IS NULL OR (typeof(bathrooms) = 'integer' AND bathrooms >= 0)),
                floor INTEGER CHECK (floor IS NULL OR typeof(floor) = 'integer'),
                is_furnished INTEGER CHECK (is_furnished IN (0, 1)),
                image VARCHAR(255) NOT NULL,
                contact_number VARCHAR(50),
                created_at DATETIME,
                updated_at DATETIME
            )
        SQL);
    }

    // التراجع عن إنشاء الجدول عند طلب الرجوع عن الترحيل
    public function down(): void
    {
        Schema::dropIfExists('properties');
    }
};
