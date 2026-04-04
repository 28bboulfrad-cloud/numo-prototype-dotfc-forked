export type ShopItem = {
  id: string;
  name: { en: string; ar: string };
  emoji: string;
  cost: number;
  description: { en: string; ar: string };
};

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'star-badge',
    emoji: '⭐',
    cost: 100,
    name: { en: 'Star Badge', ar: 'شارة النجمة' },
    description: { en: 'A shiny star for your profile!', ar: 'نجمة لامعة لملفك الشخصي!' },
  },
  {
    id: 'rocket',
    emoji: '🚀',
    cost: 200,
    name: { en: 'Rocket', ar: 'صاروخ' },
    description: { en: 'To the moon and beyond!', ar: 'إلى القمر وما وراءه!' },
  },
  {
    id: 'crown',
    emoji: '👑',
    cost: 300,
    name: { en: 'Crown', ar: 'تاج' },
    description: { en: 'Rule the classroom!', ar: 'سيّد الفصل!' },
  },
  {
    id: 'rainbow',
    emoji: '🌈',
    cost: 150,
    name: { en: 'Rainbow', ar: 'قوس قزح' },
    description: { en: 'Colour your learning journey!', ar: 'لوّن رحلة تعلّمك!' },
  },
  {
    id: 'trophy',
    emoji: '🏆',
    cost: 500,
    name: { en: 'Trophy', ar: 'كأس' },
    description: { en: 'The ultimate achievement!', ar: 'الإنجاز الأعلى!' },
  },
  {
    id: 'magic-wand',
    emoji: '🪄',
    cost: 250,
    name: { en: 'Magic Wand', ar: 'عصا سحرية' },
    description: { en: 'Make maths feel like magic!', ar: 'اجعل الرياضيات تبدو كالسحر!' },
  },
];

export const POINTS_PER_LESSON = 100;
