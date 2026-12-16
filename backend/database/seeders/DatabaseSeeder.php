<?php

namespace Database\Seeders;

use App\Models\Property;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

// توفير مجموعة عقارات تجريبية ثابتة لعرض المشروع
class DatabaseSeeder extends Seeder
{
    // تحديد مواصفات كل عقار وإدراج السجلات الناقصة فقط
    public function run(): void
    {
        // تغطية النوع والحالة والحقول الاختيارية بأمثلة متنوعة
        $listings = [
            [
                'title' => 'Olive Terrace Apartment',
                'type' => 'apartment',
                'status' => 'available',
                'city' => 'Ramallah',
                'address' => '14 Olive Lane',
                'monthly_rent' => 2800,
                'area' => 110,
                'bedrooms' => 3,
                'bathrooms' => 2,
                'floor' => 2,
                'is_furnished' => true,
                'description' => 'A bright family apartment with a shaded balcony overlooking a shared courtyard.',
            ],
            [
                'title' => 'East Garden Flat',
                'type' => 'apartment',
                'status' => 'occupied',
                'city' => 'Nablus',
                'address' => '8 East Garden Road',
                'monthly_rent' => 1900,
                'area' => 82,
                'bedrooms' => 2,
                'bathrooms' => 1,
                'floor' => 0,
                'is_furnished' => false,
                'description' => 'A ground-floor flat with a separate kitchen and a small garden entrance.',
            ],
            [
                'title' => 'Hillside Studio',
                'type' => 'apartment',
                'status' => 'available',
                'city' => 'Bethlehem',
                'address' => '21 Hillside Lane',
                'monthly_rent' => 1250,
                'area' => 36,
                'bedrooms' => 0,
                'bathrooms' => 1,
                'floor' => 3,
                'is_furnished' => true,
                'description' => 'A furnished studio with an open living area and space for a study desk.',
            ],
            [
                'title' => 'Courtyard Apartment',
                'type' => 'apartment',
                'status' => 'occupied',
                'city' => 'Jenin',
                'address' => '6 Cedar Court',
                'monthly_rent' => 2100,
                'area' => 94,
                'bedrooms' => 2,
                'bathrooms' => 2,
                'floor' => 1,
                'is_furnished' => false,
                'description' => 'Two bedrooms face a quiet courtyard, with a separate dining room near the kitchen.',
            ],
            [
                'title' => 'North Gate Depot',
                'type' => 'warehouse',
                'status' => 'available',
                'city' => 'Nablus',
                'address' => '3 North Gate Road',
                'monthly_rent' => 4400,
                'area' => 320,
                'bedrooms' => null,
                'bathrooms' => 1,
                'floor' => 0,
                'is_furnished' => null,
                'description' => 'A single-level storage hall with a wide loading entrance and a small office.',
            ],
            [
                'title' => 'Valley Storage Hall',
                'type' => 'warehouse',
                'status' => 'occupied',
                'city' => 'Jericho',
                'address' => '12 Valley Road',
                'monthly_rent' => 3600,
                'area' => 260,
                'bedrooms' => null,
                'bathrooms' => null,
                'floor' => 0,
                'is_furnished' => null,
                'description' => 'A covered hall with a high ceiling and a paved approach for deliveries.',
            ],
            [
                'title' => 'Cedar Workshop Store',
                'type' => 'warehouse',
                'status' => 'available',
                'city' => 'Hebron',
                'address' => '19 Cedar Works Road',
                'monthly_rent' => 3100,
                'area' => 175,
                'bedrooms' => null,
                'bathrooms' => 1,
                'floor' => 0,
                'is_furnished' => null,
                'description' => 'A compact storage building with shelving space and a separate service entrance.',
            ],
            [
                'title' => 'West Yard Warehouse',
                'type' => 'warehouse',
                'status' => 'occupied',
                'city' => 'Jenin',
                'address' => '7 West Yard Lane',
                'monthly_rent' => 5100,
                'area' => 410,
                'bedrooms' => null,
                'bathrooms' => 2,
                'floor' => 0,
                'is_furnished' => null,
                'description' => 'A large warehouse with two loading bays and an enclosed service yard.',
            ],
            [
                'title' => 'Market Street Shop',
                'type' => 'shop',
                'status' => 'available',
                'city' => 'Ramallah',
                'address' => '12 Market Street',
                'monthly_rent' => 2400,
                'area' => 65,
                'bedrooms' => null,
                'bathrooms' => 1,
                'floor' => 0,
                'is_furnished' => false,
                'description' => 'A street-level retail unit with a wide display window and a back room.',
            ],
            [
                'title' => 'Arcade Corner Shop',
                'type' => 'shop',
                'status' => 'occupied',
                'city' => 'Bethlehem',
                'address' => '4 Arcade Walk',
                'monthly_rent' => 1850,
                'area' => 47,
                'bedrooms' => null,
                'bathrooms' => null,
                'floor' => 0,
                'is_furnished' => null,
                'description' => 'A corner storefront in a covered arcade with two display windows.',
            ],
            [
                'title' => 'Stationery Lane Shop',
                'type' => 'shop',
                'status' => 'available',
                'city' => 'Tulkarm',
                'address' => '11 Paper Lane',
                'monthly_rent' => 1600,
                'area' => 42,
                'bedrooms' => null,
                'bathrooms' => 1,
                'floor' => 0,
                'is_furnished' => false,
                'description' => 'A small shop with a display counter area and space for stock behind the sales floor.',
            ],
            [
                'title' => 'Stone Steps Boutique',
                'type' => 'shop',
                'status' => 'occupied',
                'city' => 'Hebron',
                'address' => '9 Stone Steps',
                'monthly_rent' => 2200,
                'area' => 58,
                'bedrooms' => null,
                'bathrooms' => 1,
                'floor' => 1,
                'is_furnished' => true,
                'description' => 'A fitted retail space above a pedestrian lane with shelves and changing rooms.',
            ],
        ];

        // حفظ المجموعة دفعة واحدة مع الاحتفاظ بالسجلات الموجودة عند التكرار
        DB::transaction(function () use ($listings) {
            foreach ($listings as $listing) {
                Property::firstOrCreate(
                    ['title' => $listing['title'], 'address' => $listing['address']],
                    $listing + [
                        'currency' => 'ILS',
                        'image' => 'images/'.$listing['type'].'.png',
                        'contact_number' => null,
                    ]
                );
            }
        });
    }
}
