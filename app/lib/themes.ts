export type Theme = {
    name: string;
    background: string;
    card: string;
    border: string;
    textPrimary: string;
    textSecondary: string;
    button: string;
  };

  export const THEMES: Record<string, Theme> = {
    neutral: {
      name: 'neutral',
      background: 'bg-[#F7F4EC]',
      card: 'bg-white/70',
      border: 'border-[#E6DEC7]',
      textPrimary: 'text-[#1f2937]',
      textSecondary: 'text-[#6b7280]',
      button: 'bg-[#6E93B8]',
    },
  
    // future themes
    space: {
      name: 'space',
      background: 'bg-black',
      card: 'bg-white/10',
      border: 'border-purple-500',
      textPrimary: 'text-white',
      textSecondary: 'text-gray-300',
      button: 'bg-purple-600',
    },
  
    dinosaurs: {
      name: 'dinosaurs',
      background: 'bg-green-100',
      card: 'bg-white/80',
      border: 'border-green-300',
      textPrimary: 'text-green-900',
      textSecondary: 'text-green-700',
      button: 'bg-green-600',
    },
  };
     
  