import React from 'react';
import { Text } from 'react-native';
import Renderer, { act } from 'react-test-renderer';
import App from '../App';

// تمثيل الحواف الآمنة أثناء اختبار الواجهة خارج الجهاز
jest.mock('react-native-safe-area-context', () => {
  const { View: Container } = require('react-native');
  return { SafeAreaProvider: Container, SafeAreaView: Container };
});

// إعداد بيانات محدودة للاختبار واستبدال الاتصال بالشبكة
const card = {
  id: 9,
  title: 'Test Shop',
  type: 'shop',
  status: 'available',
  city: 'Ramallah',
  monthly_rent: '2400.00',
  currency: 'ILS',
  area: '65.00',
  image: 'http://example.test/shop.png',
};
const details = {
  ...card,
  description: 'Street level',
  address: '12 Market St',
  bedrooms: null,
  bathrooms: 1,
  floor: 0,
  is_furnished: false,
  contact_number: null,
};
const request = jest.fn();
const originalFetch = globalThis.fetch;
let app: Renderer.ReactTestRenderer;

// تشغيل كل اختبار باتصال يمكن تحديد استجابته
beforeEach(() => {
  request.mockReset();
  globalThis.fetch = request;
});

// تنظيف الشاشة واستعادة الاتصال بعد كل اختبار
afterEach(async () => {
  await act(async () => {
    app.unmount();
  });
  globalThis.fetch = originalFetch;
});

// تجهيز استجابة ناجحة للطلب التالي
function respond(data: unknown) {
  request.mockResolvedValueOnce({ ok: true, json: async () => ({ data }) });
}

// تشغيل التطبيق وانتظار تحديث الواجهة
async function open() {
  await act(async () => {
    app = Renderer.create(<App />);
  });
}

// الضغط على زر بنصه كما يظهر في الواجهة
async function tap(label: string) {
  const button = app.root
    .findAll(
      node =>
        node.props.accessibilityRole === 'button' &&
        typeof node.props.onPress === 'function',
    )
    .find(item =>
      item.findAllByType(Text).some(text => text.props.children === label),
    );
  if (!button) {
    throw new Error('Missing button: ' + label);
  }
  await act(async () => {
    button.props.onPress();
  });
}

// فحص نصوص الواجهة التي تتكون أحياناً من أكثر من جزء
function hasText(label: string) {
  return app.root
    .findAllByType(Text)
    .some(node => [node.props.children].flat().join('') === label);
}

// التأكد من أن الفلاتر والتفاصيل والرجوع تستخدم بيانات المسار الصحيح
test('filters, opens details, returns and resets', async () => {
  respond([card]);
  await open();
  expect(request.mock.calls[0][0]).toMatch(/\/properties$/);
  respond([card]);
  await tap('Shops');
  respond([card]);
  await tap('Available');
  expect(request.mock.calls[request.mock.calls.length - 1][0]).toMatch(
    /\?type=shop&status=available$/,
  );
  respond(details);
  await tap('Test Shop');
  expect(request.mock.calls[request.mock.calls.length - 1][0]).toMatch(
    /\/properties\/9$/,
  );
  expect(hasText('Not furnished')).toBe(true);
  expect(hasText('Floor: 0')).toBe(true);
  expect(hasText('Bedrooms: ')).toBe(false);
  respond([card]);
  await tap('Back to properties');
  expect(request.mock.calls[request.mock.calls.length - 1][0]).toMatch(
    /\?type=shop&status=available$/,
  );
  respond([]);
  await tap('Reset filters');
  expect(request.mock.calls[request.mock.calls.length - 1][0]).toMatch(
    /\/properties$/,
  );
  expect(hasText('No properties match your selection.')).toBe(true);
});

// فحص حالة التحميل ثم الخطأ وإعادة المحاولة
test('retries a failed request', async () => {
  let fail!: (reason: Error) => void;
  request.mockImplementationOnce(
    () =>
      new Promise((_, reject) => {
        fail = reject;
      }),
  );
  await open();
  expect(
    app.root.findAllByProps({ accessibilityLabel: 'Loading properties' })
      .length,
  ).toBeGreaterThan(0);
  await act(async () => {
    fail(new Error('Offline'));
  });
  expect(hasText('Could not load properties. Check your connection.')).toBe(
    true,
  );
  respond([card]);
  await tap('Retry');
  expect(hasText('Test Shop')).toBe(true);
});

// إبقاء زر الرجوع متاحاً عند تعذّر جلب التفاصيل ثم إعادة طلب المعرّف نفسه
test('retries the same property after a detail error', async () => {
  respond([card]);
  await open();
  request.mockResolvedValueOnce({ ok: false, status: 404 });
  await tap('Test Shop');
  expect(hasText('Could not load property details.')).toBe(true);
  expect(hasText('Back to properties')).toBe(true);
  respond(details);
  await tap('Retry');
  expect(request.mock.calls[request.mock.calls.length - 1][0]).toMatch(
    /\/properties\/9$/,
  );
  expect(hasText('Street level')).toBe(true);
});

// التأكد من أن وصول رد الفلتر السابق متأخراً لا يستبدل القائمة الحالية
test('ignores a response from an earlier filter', async () => {
  let finish!: (response: unknown) => void;
  request.mockImplementationOnce(
    () =>
      new Promise(resolve => {
        finish = resolve;
      }),
  );
  await open();
  respond([]);
  await tap('Shops');
  await act(async () => {
    finish({ ok: true, json: async () => ({ data: [card] }) });
  });
  expect(hasText('No properties match your selection.')).toBe(true);
  expect(hasText('Test Shop')).toBe(false);
});
