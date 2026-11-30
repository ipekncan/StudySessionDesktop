'use client';
import { useState } from 'react';
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, format, isSameMonth, isToday,
  addMonths, subMonths
} from 'date-fns';
import { tr } from 'date-fns/locale';

export default function MonthlyCalendar() {
  const [mevcutAy, setMevcutAy] = useState(new Date());
  const [seciliGun, setSeciliGun] = useState(null); // başlangıçta hiçbir gün seçili değil

  const ayBaslangic = startOfMonth(mevcutAy);
  const ayBitis = endOfMonth(mevcutAy);
  const takvimBaslangic = startOfWeek(ayBaslangic, { weekStartsOn: 1 });
  const takvimBitis = endOfWeek(ayBitis, { weekStartsOn: 1 });
  const gunler = eachDayOfInterval({ start: takvimBaslangic, end: takvimBitis });

  const haftaGunleri = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      {/* Başlık + navigasyon */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => setMevcutAy(subMonths(mevcutAy, 1))} className="px-3 py-1 rounded border">←</button>
        <h2 className="text-lg font-semibold">
          {format(mevcutAy, 'MMMM yyyy', { locale: tr })}
        </h2>
        <button onClick={() => setMevcutAy(addMonths(mevcutAy, 1))} className="px-3 py-1 rounded border">→</button>
      </div>

      {/* Hafta günleri başlığı */}
      <div className="grid grid-cols-7 mb-1">
        {haftaGunleri.map((gun) => (
          <div key={gun} className="text-center text-sm font-medium text-gray-500 py-1">
            {gun}
          </div>
        ))}
      </div>

      {/* Günler grid'i */}
      <div className="grid grid-cols-7 border-t border-l">
        {gunler.map((gun) => {
          const seciliMi = seciliGun && gun.toDateString() === seciliGun.toDateString();
          return (
            <button
              key={gun.toISOString()}
              onClick={() => setSeciliGun(gun)}
              className={`
                min-h-[80px] border-r border-b p-1 text-sm text-left
                ${!isSameMonth(gun, mevcutAy) ? 'bg-gray-50 text-gray-400' : 'bg-white'}
                ${isToday(gun) ? 'bg-blue-50 font-bold' : ''}
                ${seciliMi ? 'ring-2 ring-blue-500' : ''}
              `}
            >
              <span className={isToday(gun) ? 'text-blue-600' : ''}>
                {format(gun, 'd')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Seçili gün kutusu */}
      <div className="mt-4 p-4 border rounded bg-white dark:bg-zinc-900">
        {seciliGun ? (
          <p className="text-sm">
            Seçili gün: <strong>{format(seciliGun, 'd MMMM yyyy, EEEE', { locale: tr })}</strong>
          </p>
        ) : (
          <p className="text-sm text-gray-500">Bir güne tıklayın</p>
        )}
      </div>
    </div>
  );
}