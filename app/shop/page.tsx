'use client';

import { useEffect, useState } from 'react';
import { THEMES } from '@/app/lib/themes';
import { ITEMS_BY_THEME } from '@/app/lib/items';




export default function ShopPage() {
  const [error, setError] = useState('');
  const [inventory, setInventory] = useState<string[]>([]);
  const [themeName, setThemeName] = useState('neutral');
  const [coins, setCoins] = useState(0);

  const items = ITEMS_BY_THEME[themeName] ?? ITEMS_BY_THEME.neutral;

  type Item = {
    id: string;
    name: string;
    price: number;
  };


  useEffect(() => {
    const savedTheme = localStorage.getItem('numo-theme') ?? 'neutral';
    setThemeName(savedTheme);

    const savedCoins = Number(localStorage.getItem('numo-coins') ?? 0);
    setCoins(savedCoins);

    const savedInventory = JSON.parse(localStorage.getItem('numo-inventory') ?? '[]');
    setInventory(savedInventory);
  }, []);

  const theme = THEMES[themeName] ?? THEMES.neutral;

  const handleBuy = (item: Item) => {
    if (coins < item.price) {
        setError('Not enough coins');
        return;
      }
    if (coins >= item.price && !inventory.includes(item.id)) {
      const newCoins = coins - item.price;
      const newInventory = [...inventory, item.id];
  
      setCoins(newCoins);
      setInventory(newInventory);
  
      localStorage.setItem('numo-coins', String(newCoins));
      localStorage.setItem('numo-inventory', JSON.stringify(newInventory));
    }
  };

  return (
    <div className={`min-h-screen ${theme.background} ${theme.textPrimary} p-6`}>
      
      <h1 className="text-3xl font-bold mb-6">🛍️ Shop</h1>

      <p className="mb-6">Coins: {coins}</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {items.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-2xl ${theme.card} border ${theme.border}`}
          >
            <h2 className="text-lg font-semibold">{item.name}</h2>
            <p className={`${theme.textSecondary}`}>{item.price} coins</p>

            <button
                onClick={() => handleBuy(item)}
                disabled={inventory.includes(item.id)}
                className={`mt-4 px-4 py-2 rounded-xl text-white ${theme.button} ${
                    inventory.includes(item.id) ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                >
                {inventory.includes(item.id) ? 'Owned' : 'Buy'}
                </button>
          </div>
        ))}
      </div>
    </div>
  );
}