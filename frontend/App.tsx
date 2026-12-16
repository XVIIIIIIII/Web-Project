import React, { useEffect, useState } from 'react';
import { BackHandler, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DetailsScreen } from './src/DetailsScreen';
import { PropertiesScreen } from './src/PropertiesScreen';
import type { PropertyType, Status } from './src/properties';
import { s } from './src/ui';

// حفظ الفلاتر عند الدخول إلى التفاصيل والعودة منها
export default function App() {
  const [type, setType] = useState<PropertyType | ''>('');
  const [status, setStatus] = useState<Status | ''>('');
  const [id, setId] = useState<number | null>(null);

  // إعادة المستخدم إلى القائمة عند الضغط على زر الرجوع في أندرويد
  useEffect(() => {
    if (id === null) {
      return;
    }
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        setId(null);
        return true;
      },
    );
    return () => subscription.remove();
  }, [id]);

  // عرض الشاشة المختارة ضمن الحدود الآمنة للجهاز
  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.page}>
        <StatusBar barStyle="dark-content" />
        {id === null ? (
          <PropertiesScreen
            type={type}
            status={status}
            setType={setType}
            setStatus={setStatus}
            onOpen={setId}
          />
        ) : (
          <DetailsScreen id={id} onBack={() => setId(null)} />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
