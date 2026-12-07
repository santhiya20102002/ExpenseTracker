import notifee, {AndroidImportance} from '@notifee/react-native';

const pad = n => String(n).padStart(2, '0');
// Local YYYY-MM-DD (toISOString() is UTC and gives the wrong day between 00:00-05:30 IST)
export const toISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const money = n => '₹' + (Math.round(n * 100) / 100).toLocaleString('en-IN');
export const today = () => toISO(new Date());
export const monthKey = (d = new Date()) => toISO(d).slice(0, 7);
export const sum = (list, type) => list.filter(t => t.type === type).reduce((s, t) => s + t.amount, 0);
export const inMonth = (list, key = monthKey()) => list.filter(t => t.date.startsWith(key));

export async function initNotify() {
  try {
    await notifee.requestPermission();
    await notifee.createChannel({id: 'budget', name: 'Budget alerts', importance: AndroidImportance.HIGH});
  } catch (e) {}
}

// Notify when a category (or total) spend crosses 80% / 100% of its monthly limit
export async function checkBudgets(txns, budgets, category) {
  const month = inMonth(txns).filter(t => t.type === 'expense');
  const checks = [
    ['TOTAL', 'Overall', month.reduce((s, t) => s + t.amount, 0)],
    [category, category, month.filter(t => t.category === category).reduce((s, t) => s + t.amount, 0)],
  ];
  for (const [key, label, spent] of checks) {
    const limit = budgets[key];
    if (!limit) continue;
    const pct = (spent / limit) * 100;
    if (pct >= 80) {
      await notifee.displayNotification({
        title: pct >= 100 ? `⚠️ ${label} budget exceeded` : `${label} budget at ${Math.round(pct)}%`,
        body: `Spent ${money(spent)} of ${money(limit)} this month.`,
        android: {channelId: 'budget', pressAction: {id: 'default'}},
      });
    }
  }
}

export function dateLabel(d) {
  const t0 = new Date(); t0.setHours(12, 0, 0, 0);
  const diff = Math.round((t0 - new Date(d + 'T12:00:00')) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  return new Date(d + 'T12:00:00').toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'});
}
export const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return toISO(d); };
export const monthName = () => new Date().toLocaleDateString('en-IN', {month: 'long', year: 'numeric'});
export const toCsv = list =>
  ['Date,Type,Category,Note,Amount']
    .concat(list.map(x => [x.date, x.type, x.category, `"${(x.note || '').replace(/"/g, '""')}"`, x.amount].join(',')))
    .join('\n');