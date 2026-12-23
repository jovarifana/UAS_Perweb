
const tombol = document.querySelectorAll('[data-filter]');
const item = document.querySelectorAll('.item');
const cari = document.getElementById('cari');
let kategori = 'semua';

function tampilkan() {
  const kata = cari.value.trim().toLowerCase();
  let jumlah = 0;
  item.forEach(el => {
    const cocok = (kategori === 'semua' || el.dataset.kategori === kategori)
      && el.textContent.toLowerCase().includes(kata);
    el.hidden = !cocok;
    if (cocok) jumlah++;
  });
  document.getElementById('kosong').hidden = jumlah > 0;
}

tombol.forEach(t => t.addEventListener('click', () => {
  kategori = t.dataset.filter;
  tombol.forEach(b => b.setAttribute('aria-pressed', b === t));
  tampilkan();
}));
cari.addEventListener('input', tampilkan);

const form = document.getElementById('form');
const sukses = document.getElementById('sukses');

function periksa(input) {
  let galat = '';
  if (!input.value.trim()) galat = 'Kolom ini wajib diisi.';
  else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()))
    galat = 'Gunakan format email seperti nama@contoh.com.';
  document.getElementById('e-' + input.id).textContent = galat;
  input.setAttribute('aria-invalid', galat !== '');
  return galat === '';
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const kolom = [...form.querySelectorAll('input, select, textarea')];
  const salah = kolom.filter(k => !periksa(k));
  if (salah.length) {
    sukses.textContent = '';
    salah[0].focus();
    return;
  }
  sukses.textContent = 'Terima kasih, ' + form.nama.value.trim() +
    '. Permintaan Anda tercatat (simulasi, tidak dikirim ke server).';
  form.reset();
  kolom.forEach(k => k.removeAttribute('aria-invalid'));
});