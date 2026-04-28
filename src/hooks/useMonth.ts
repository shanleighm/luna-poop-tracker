import { useState } from 'react';
import { addMonths, startOfMonth, subMonths } from 'date-fns';

export function useMonth(initialDate: Date = new Date()) {
  const [current, setCurrent] = useState<Date>(startOfMonth(initialDate));

  return {
    current,
    goToPrev: () => setCurrent((d) => subMonths(d, 1)),
    goToNext: () => setCurrent((d) => addMonths(d, 1)),
    goToToday: () => setCurrent(startOfMonth(new Date())),
  };
}
