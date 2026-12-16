# عقد REST API للعقارات

## GET /api/properties

يعيد 200 وكائناً يحتوي على مصفوفة data. يقبل type وstatus بالقيم apartment وwarehouse وshop للنوع، وavailable وoccupied للحالة. عند اختيار All يُحذف المعامل. عند إرسال الاثنين يجب تحقق الشرطين. غياب الفلاتر يعيد كل العقارات. القائمة الفارغة استجابة ناجحة بقيمة {"data":[]}.

تُرتّب النتائج حسب المعرّف تصاعدياً. مثال يعرض البطاقة الأولى لطلب GET /api/properties?type=shop&status=available واستجابته التوضيحية:

```json
{"data":[{"id":9,"title":"Market Street Shop","type":"shop","status":"available","city":"Ramallah","monthly_rent":"2400.00","currency":"ILS","area":"65.00","image":"http://10.0.2.2:8000/images/shop.png"}]}
```

قيمة غير مقبولة مثل type=house تعيد 422:

```json
{"message":"Invalid filters.","errors":{"type":["The selected type is invalid."]}}
```

## GET /api/properties/{id}

يعيد 200 مع كائن data واحد يشمل حقول البطاقة والتفاصيل:

```json
{"data":{"id":9,"title":"Market Street Shop","type":"shop","status":"available","city":"Ramallah","monthly_rent":"2400.00","currency":"ILS","area":"65.00","image":"http://10.0.2.2:8000/images/shop.png","description":"A small street-level shop with a wide storefront.","address":"12 Market Street","bedrooms":null,"bathrooms":1,"floor":0,"is_furnished":false,"contact_number":null,"created_at":"2026-01-01T10:00:00Z","updated_at":"2026-01-01T10:00:00Z"}}
```

المعرّف غير الموجود يعيد 404 مع {"message":"Property not found."}. العنوان في مثال الصورة مخصص لمحاكي Android القياسي. يستخدم الهاتف عنوان المضيف المتاح على الشبكة المحلية.
