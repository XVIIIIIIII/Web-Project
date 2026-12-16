import { useEffect, useState } from 'react';
import { API_BASE_URL } from './config';

// تحديد الحقول التي يعيدها الخادم لكل بطاقة ولشاشة التفاصيل
export type PropertyType = 'apartment' | 'warehouse' | 'shop';
export type Status = 'available' | 'occupied';

export interface CardData {
  id: number;
  title: string;
  type: PropertyType;
  status: Status;
  city: string;
  monthly_rent: string;
  currency: string;
  area: string;
  image: string;
}

export interface Details extends CardData {
  description: string;
  address: string;
  bedrooms: number | null;
  bathrooms: number | null;
  floor: number | null;
  is_furnished: boolean | null;
  contact_number: string | null;
}

// إضافة الفلاتر المحددة فقط إلى طلب القائمة
export function listPath(type: PropertyType | '', status: Status | '') {
  const filters = [];
  if (type) {
    filters.push('type=' + type);
  }
  if (status) {
    filters.push('status=' + status);
  }
  return '/properties' + (filters.length ? '?' + filters.join('&') : '');
}

// الفصل بين الانتظار والنجاح والخطأ عند عرض الطلب
type Result<T> =
  | { state: 'loading' }
  | { state: 'error' }
  | { state: 'ready'; data: T };

// جلب البيانات مجدداً عند تغيير المسار أو الضغط على إعادة المحاولة
export function usePropertyRequest<T>(path: string) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result<T>>({ state: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    setResult({ state: 'loading' });

    // تجاهل الرد القديم إذا غادر المستخدم الشاشة أو غيّر الفلتر
    async function load() {
      try {
        const response = await fetch(API_BASE_URL + path, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(String(response.status));
        }
        const body = await response.json();
        if (!controller.signal.aborted) {
          setResult({ state: 'ready', data: body.data });
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({ state: 'error' });
        }
      }
    }
    load();
    return () => controller.abort();
  }, [path, attempt]);

  return { result, retry: () => setAttempt(value => value + 1) };
}
