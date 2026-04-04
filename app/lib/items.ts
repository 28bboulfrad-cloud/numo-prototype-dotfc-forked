export type Item = {
    id: string;
    name: string;
    price: number;
  };
  
  export const ITEMS_BY_THEME: Record<string, Item[]> = {
    neutral: [
      { id: 'hat', name: 'Cool Hat', price: 10 },
      { id: 'pet', name: 'Mini Pet', price: 20 },
      { id: 'badge', name: 'Gold Badge', price: 15 },
    ],
  
    space: [
      { id: 'rocket', name: 'Rocket', price: 25 },
      { id: 'alien', name: 'Alien Pet', price: 30 },
    ],
  
    dinosaurs: [
      { id: 'trex', name: 'T-Rex', price: 40 },
      { id: 'egg', name: 'Dino Egg', price: 20 },
    ],
}