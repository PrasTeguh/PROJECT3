export const demoItems = [
  { id: 1, name: 'Beras Premium', category: 'Bahan Pokok', qty: 8, unit: 'kg', minimum: 3, location: 'Dapur', expiry: '2026-11-20', icon: '🌾' },
  { id: 2, name: 'Minyak Goreng', category: 'Bahan Pokok', qty: 1, unit: 'liter', minimum: 2, location: 'Dapur', expiry: '2027-03-12', icon: '🫗' },
  { id: 3, name: 'Susu UHT', category: 'Minuman', qty: 4, unit: 'kotak', minimum: 2, location: 'Kulkas', expiry: '2026-12-30', icon: '🥛' },
  { id: 4, name: 'Telur Ayam', category: 'Protein', qty: 0, unit: 'butir', minimum: 6, location: 'Kulkas', expiry: '2026-12-29', icon: '🥚' },
  { id: 5, name: 'Mi Instan', category: 'Makanan', qty: 12, unit: 'bungkus', minimum: 5, location: 'Rak Makanan', expiry: '2027-06-01', icon: '🍜' },
  { id: 6, name: 'Sabun Cuci', category: 'Kebersihan', qty: 2, unit: 'botol', minimum: 1, location: 'Area Cuci', expiry: '', icon: '🧴' }
];

export const demoShopping = [
  { id: 1, name: 'Minyak Goreng', qty: '2 liter', checked: false, source: 'Stok Rendah' },
  { id: 2, name: 'Telur Ayam', qty: '1 tray', checked: false, source: 'Stok Habis' },
  { id: 3, name: 'Bawang Merah', qty: '500 gram', checked: true, source: 'Manual' }
];

export const demoTransactions = [
  { id: 1, item: 'Beras Premium', type: 'Stock In', qty: '+5 kg', date: 'Hari Ini, 09:42', note: 'Belanja mingguan' },
  { id: 2, item: 'Susu UHT', type: 'Stock Out', qty: '-2 kotak', date: 'Kemarin, 20:15', note: 'Konsumsi rumah' },
  { id: 3, item: 'Minyak Goreng', type: 'Stock In', qty: '+1 liter', date: '24 Des 2026, 10:30', note: 'Pembelian' }
];