<?php

namespace App\Http\Controllers;

use App\Models\Property;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

// استقبال طلبات تصفح العقارات وإرجاع بياناتها
class PropertyController extends Controller
{
    // جلب بطاقات العقارات التي تطابق الفلاتر المرسلة
    public function index(Request $request): JsonResponse
    {
        // رفض القيم غير المعروفة أو الفارغة للمعاملات المرسلة
        $validator = Validator::make($request->query(), [
            'type' => ['sometimes', 'required', 'string', Rule::in(['apartment', 'warehouse', 'shop'])],
            'status' => ['sometimes', 'required', 'string', Rule::in(['available', 'occupied'])],
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => 'Invalid filters.', 'errors' => $validator->errors()], 422);
        }

        // اختيار حقول البطاقة وتطبيق الشروط معاً قبل قراءة النتائج
        $query = Property::query()->select([
            'id', 'title', 'type', 'status', 'city', 'monthly_rent', 'currency', 'area', 'image',
        ])->orderBy('id');

        foreach ($validator->validated() as $field => $value) {
            $query->where($field, $value);
        }

        // تجهيز روابط الصور باستخدام عنوان الخادم الذي اتصل به الجهاز
        $properties = $query->get();
        foreach ($properties as $property) {
            $property->image = url($property->image);
        }

        return response()->json(['data' => $properties]);
    }

    // قراءة التفاصيل الكاملة أو إبلاغ الجهاز بأن العقار غير موجود
    public function show(string $id): JsonResponse
    {
        $property = ctype_digit($id) ? Property::find($id) : null;
        if ($property === null) {
            return response()->json(['message' => 'Property not found.'], 404);
        }

        // تحويل مسار الصورة المحلي إلى رابط كامل ضمن الاستجابة
        $property->image = url($property->image);

        return response()->json(['data' => $property]);
    }
}
