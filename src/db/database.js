import SQLite from 'react-native-sqlite-storage';
SQLite.enablePromise(true);
let db;

export async function initDb() {
  db = await SQLite.openDatabase({name: 'expense.db', location: 'default'});
  await db.executeSql(`CREATE TABLE IF NOT EXISTS transactions(
    id INTEGER PRIMARY KEY AUTOINCREMENT, type TEXT NOT NULL, amount REAL NOT NULL,
    category TEXT NOT NULL, note TEXT, date TEXT NOT NULL)`);
  await db.executeSql('CREATE TABLE IF NOT EXISTS budgets(category TEXT PRIMARY KEY, limit_amount REAL NOT NULL)');
  await db.executeSql(`CREATE TABLE IF NOT EXISTS categories(
    name TEXT PRIMARY KEY, icon TEXT NOT NULL, color TEXT NOT NULL, kind TEXT NOT NULL)`);
}
const rows = r => Array.from({length: r[0].rows.length}, (_, i) => r[0].rows.item(i));

export const getTransactions = async () =>
  rows(await db.executeSql('SELECT * FROM transactions ORDER BY date DESC, id DESC'));
export const addTransaction = t =>
  db.executeSql('INSERT INTO transactions(type,amount,category,note,date) VALUES(?,?,?,?,?)',
    [t.type, t.amount, t.category, t.note, t.date]);
export const updateTransaction = t =>
  db.executeSql('UPDATE transactions SET type=?,amount=?,category=?,note=?,date=? WHERE id=?',
    [t.type, t.amount, t.category, t.note, t.date, t.id]);
export const deleteTransaction = id => db.executeSql('DELETE FROM transactions WHERE id=?', [id]);

export async function getBudgets() {
  const out = {};
  rows(await db.executeSql('SELECT * FROM budgets')).forEach(b => (out[b.category] = b.limit_amount));
  return out;
}
export const saveBudget = (category, limit) =>
  limit > 0
    ? db.executeSql('INSERT OR REPLACE INTO budgets(category,limit_amount) VALUES(?,?)', [category, limit])
    : db.executeSql('DELETE FROM budgets WHERE category=?', [category]);

// ---- custom categories ----
export const getCategories = async () => rows(await db.executeSql('SELECT * FROM categories ORDER BY rowid'));
export const addCategory = c =>
  db.executeSql('INSERT INTO categories(name,icon,color,kind) VALUES(?,?,?,?)', [c.name, c.icon, c.color, c.kind]);
// Deleting a category moves its transactions to "Other" so no data is lost.
export async function deleteCategory(name) {
  await db.executeSql("UPDATE transactions SET category='Other' WHERE category=?", [name]);
  await db.executeSql('DELETE FROM budgets WHERE category=?', [name]);
  await db.executeSql('DELETE FROM categories WHERE name=?', [name]);
}
// Edit a custom category. If it was renamed, transactions and budgets follow the new name.
export async function updateCategory(oldName, c) {
  await db.executeSql('UPDATE categories SET name=?, icon=?, color=?, kind=? WHERE name=?', [c.name, c.icon, c.color, c.kind, oldName]);
  if (oldName !== c.name) {
    await db.executeSql('UPDATE transactions SET category=? WHERE category=?', [c.name, oldName]);
    await db.executeSql('UPDATE budgets SET category=? WHERE category=?', [c.name, oldName]);
  }
}