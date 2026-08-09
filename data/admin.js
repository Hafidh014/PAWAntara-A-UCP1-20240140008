// data/admin.js
// Akun admin/kasir "di-seed" manual (bukan self-register) sesuai PRD.
// Password TIDAK disimpan plain text — hanya hash bcrypt yang di-commit,
// jadi aman kalau file ini ikut ter-push ke repo publik.
//
// Kredensial asli untuk login (dipakai asisten dosen buat cek, lihat README):
//   username: admin
//   password: admin123

module.exports = {
  username: "admin",
  passwordHash: "$2a$10$DJRDxXuG18Dp8uCQ6dZK6eB0jcbArVIwZM2hJEpg0DWCxzBCAUqLS",
  name: "Ibu Aries",
};
