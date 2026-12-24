import { useCallback, useEffect, useState } from 'react';
import type { Pizza } from './data';

export interface CartLine {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([]);

  const add = useCallback((pizza: Pizza) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.id === pizza.id);
      if (existing) {
        return prev.map((l) =>
          l.id === pizza.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [
        ...prev,
        { id: pizza.id, name: pizza.name, price: pizza.price, image: pizza.image, qty: 1 },
      ];
    });
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const increment = useCallback((id: string) => {
    setLines((prev) =>
      prev.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l))
    );
  }, []);

  const decrement = useCallback((id: string) => {
    setLines((prev) =>
      prev
        .map((l) => (l.id === id ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0)
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const total = lines.reduce((sum, l) => sum + l.qty * l.price, 0);

  return { lines, add, remove, increment, decrement, clear, count, total };
}

export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document
      .querySelectorAll('.reveal:not(.is-visible)')
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
