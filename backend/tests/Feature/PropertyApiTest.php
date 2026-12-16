<?php

namespace Tests\Feature;

use App\Models\Property;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

// فحص الطلبات من خلال مسارات التطبيق وقاعدة الاختبار
class PropertyApiTest extends TestCase
{
    use RefreshDatabase;

    // تحميل السجلات التجريبية قبل كل اختبار في قاعدة الذاكرة
    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    // التأكد من جميع حقول البطاقة وشكل الرابط كما يراه المحاكي
    public function test_list_returns_all_cards(): void
    {
        $response = $this->getJson('http://10.0.2.2:8000/api/properties')
            ->assertOk()->assertJsonCount(12, 'data');
        $this->assertEqualsCanonicalizing(
            ['id', 'title', 'type', 'status', 'city', 'monthly_rent', 'currency', 'area', 'image'],
            array_keys($response->json('data.0'))
        );
        $response->assertJsonPath('data.0.image', 'http://10.0.2.2:8000/images/apartment.png')
            ->assertJsonPath('data.0.monthly_rent', '2800.00');
    }

    // تحديد العدد المتوقع لكل نوع وحالة وللشرطين معاً
    public static function filters(): array
    {
        return [
            [['type' => 'apartment'], 4],
            [['type' => 'warehouse'], 4],
            [['type' => 'shop'], 4],
            [['status' => 'available'], 6],
            [['status' => 'occupied'], 6],
            [['type' => 'shop', 'status' => 'available'], 2],
        ];
    }

    // التحقق من العدد ومن مطابقة كل بطاقة لكل شرط
    #[DataProvider('filters')]
    public function test_matching_cards(array $filters, int $count): void
    {
        $response = $this->getJson('/api/properties?'.http_build_query($filters))
            ->assertOk()->assertJsonCount($count, 'data');

        foreach ($response->json('data') as $card) {
            foreach ($filters as $field => $value) {
                $this->assertSame($value, $card[$field]);
            }
        }
    }

    // إزالة التقاطع المطلوب فقط من بيانات الاختبار للتأكد من القائمة الفارغة
    public function test_valid_filters_with_no_matches(): void
    {
        Property::where('type', 'shop')->where('status', 'available')->delete();
        $this->getJson('/api/properties?type=shop&status=available')
            ->assertOk()->assertExactJson(['data' => []]);
    }

    // رفض القيم غير الصالحة حتى عند فتح الرابط مباشرة من المتصفح
    public function test_invalid_filters_return_json_errors(): void
    {
        foreach (['type=house' => 'type', 'status=all' => 'status', 'type=' => 'type', 'status[]=occupied' => 'status'] as $query => $field) {
            $this->get('/api/properties?'.$query)->assertUnprocessable()
                ->assertJsonPath('message', 'Invalid filters.')->assertJsonValidationErrors($field);
        }
    }

    // مطابقة جميع حقول التفاصيل بما فيها القيم الفارغة والطابق الأرضي والتأثيث
    public function test_details_return_the_selected_property(): void
    {
        $shop = Property::where('title', 'Market Street Shop')->firstOrFail();
        $expected = $shop->toArray();
        $expected['image'] = 'http://10.0.2.2:8000/images/shop.png';
        $this->getJson('http://10.0.2.2:8000/api/properties/'.$shop->id)
            ->assertOk()->assertExactJson(['data' => $expected])
            ->assertJsonPath('data.floor', 0)->assertJsonPath('data.is_furnished', false)
            ->assertJsonPath('data.bedrooms', null);
    }

    // إعادة خطأ واضح للمعرّف المفقود أو غير الرقمي
    public function test_missing_property_returns_json(): void
    {
        foreach (['999999', 'unknown'] as $id) {
            $this->get('/api/properties/'.$id)->assertNotFound()
                ->assertExactJson(['message' => 'Property not found.']);
        }
    }
}
