const base = {primary: '#4F46E5', income: '#10B981', expense: '#EF4444', warn: '#F59E0B'};
export const light = {...base, bg: '#F5F6FA', card: '#FFFFFF', text: '#111827', sub: '#6B7280', border: '#E8EAF0', soft: '#EEF2FF', hero: '#4338CA'};
export const darkTheme = {...base, bg: '#0B0D12', card: '#14171F', text: '#F3F4F6', sub: '#9AA3B2', border: '#232836', soft: '#1E2140', hero: '#3730A3'};

// kind: which transaction type the category can be used for ('expense' | 'income' | 'both')
export const CATEGORIES = [
  {name: 'Food', icon: 'food', color: '#F97316', kind: 'expense'},
  {name: 'Travel', icon: 'travel', color: '#3B82F6', kind: 'expense'},
  {name: 'Shopping', icon: 'shopping', color: '#EC4899', kind: 'expense'},
  {name: 'Bills', icon: 'bills', color: '#EAB308', kind: 'expense'},
  {name: 'Health', icon: 'health', color: '#14B8A6', kind: 'expense'},
  {name: 'Salary', icon: 'salary', color: '#10B981', kind: 'income'},
  {name: 'Other', icon: 'other', color: '#8B5CF6', kind: 'both'},
];

// Custom (user-created) categories are kept here so catOf() can find them anywhere in the app.
let custom = [];
export const setCustomCategories = list => { custom = list; };
export const catOf = n =>
  CATEGORIES.find(c => c.name === n) || custom.find(c => c.name === n) || CATEGORIES[CATEGORIES.length - 1];

export const ICONS = ['food', 'coffee', 'cart', 'shopping', 'travel', 'car', 'plane', 'home', 'bills', 'phone',
  'health', 'gym', 'book', 'film', 'music', 'gift', 'salary', 'other'];
export const COLORS = ['#F97316', '#EF4444', '#EC4899', '#8B5CF6', '#4F46E5', '#3B82F6', '#06B6D4', '#14B8A6', '#10B981', '#EAB308'];