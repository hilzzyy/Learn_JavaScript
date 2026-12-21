window.JS_MODULES = [
  // ================= LEVEL: DASAR (1–8) =================
  {
    id: "pengenalan-js",
    level: "Dasar",
    title: "1. Pengenalan & Output Console",
    theory: `
      <h2>Apa itu JavaScript?</h2>
      <p>JavaScript adalah bahasa pemrograman yang membuat halaman web menjadi interaktif. Saat ini JavaScript juga berjalan di server (Node.js), aplikasi mobile, dan desktop.</p>
      <h2>Menampilkan Output</h2>
      <p>Gunakan <code>console.log()</code> untuk mencetak nilai ke panel console. Setiap pernyataan umumnya diakhiri titik koma (<code>;</code>) agar batas antar instruksi jelas.</p>
    `,
    examples: [
      {
        label: "Mencetak teks dan angka",
        code: `console.log("Halo, JavaScript!");\nconsole.log(10 + 5);\nconsole.warn("Ini contoh peringatan");`
      }
    ],
    exercise: {
      title: "Cetak teks pertamamu",
      prompt: "Gunakan <code>console.log()</code> untuk mencetak teks tepat <code>Halo, Dunia!</code> ke console.",
      hint: "Tulis: console.log(\"Halo, Dunia!\");",
      starter: `// Tulis console.log di bawah ini\n`,
      exportNames: [],
      tests: [
        {
          desc: "Output console berisi 'Halo, Dunia!'",
          fn: (_ctx, logs) => logs.some((l) => l.trim() === "Halo, Dunia!")
        }
      ]
    }
  },
  {
    id: "variabel-tipe-data",
    level: "Dasar",
    title: "2. Variabel & Tipe Data",
    theory: `
      <h2>const vs let</h2>
      <p>Gunakan <code>const</code> untuk nilai yang tidak di-reassign dan <code>let</code> jika nilai akan berubah. Hindari <code>var</code> pada kode modern.</p>
      <h2>Tipe Data Primitif</h2>
      <ul>
        <li><code>string</code>: teks (di dalam tanda kutip)</li>
        <li><code>number</code>: bilangan bulat atau desimal</li>
        <li><code>boolean</code>: <code>true</code> / <code>false</code></li>
        <li><code>null</code> &amp; <code>undefined</code>: kosong disengaja vs belum diisi</li>
      </ul>
    `,
    examples: [
      {
        label: "Deklarasi dan typeof",
        code: `const nama = "Raka";\nlet umur = 21;\numur = 22;\nconsole.log(nama, umur, typeof nama, typeof umur);`
      }
    ],
    exercise: {
      title: "Buat variabel profil",
      prompt: "Buat variabel <code>nama</code> bernilai <code>\"Raka\"</code> (string), <code>umur</code> bernilai <code>22</code> (number), dan <code>aktif</code> bernilai <code>true</code> (boolean). Cetak ketiganya dengan <code>console.log()</code>.",
      hint: "const nama = \"Raka\";\nconst umur = 22;\nconst aktif = true;\nconsole.log(nama, umur, aktif);",
      starter: `// Deklarasikan variabel nama, umur, dan aktif di sini\n`,
      exportNames: ["nama", "umur", "aktif"],
      tests: [
        { desc: "variabel nama === 'Raka'", fn: (c) => c.nama === "Raka" },
        { desc: "variabel umur === 22 (number)", fn: (c) => c.umur === 22 && typeof c.umur === "number" },
        { desc: "variabel aktif === true (boolean)", fn: (c) => c.aktif === true }
      ]
    }
  },
  {
    id: "konversi-tipe",
    level: "Dasar",
    title: "3. Konversi Tipe Data (Coercion)",
    theory: `
      <h2>Konversi Eksplisit</h2>
      <p>Gunakan <code>Number("42")</code>, <code>String(42)</code>, atau <code>Boolean(nilai)</code> agar perubahan tipe data selalu jelas dan terduga.</p>
      <h2>Truthy &amp; Falsy</h2>
      <p>Nilai falsy di JavaScript hanya: <code>false</code>, <code>0</code>, <code>""</code>, <code>null</code>, <code>undefined</code>, dan <code>NaN</code>. Selain itu dianggap truthy.</p>
    `,
    examples: [
      {
        label: "Number, String, Boolean",
        code: `console.log(Number("25") + 5);\nconsole.log(String(100) + "px");\nconsole.log(Boolean(""), Boolean("isi"));`
      }
    ],
    exercise: {
      title: "Ubah teks menjadi angka lalu jumlahkan",
      prompt: "Sudah tersedia variabel <code>a = \"12\"</code> dan <code>b = \"8\"</code>. Ubah keduanya menjadi <code>number</code> lalu simpan hasil penjumlahannya ke variabel <code>hasil</code> (harus bernilai <code>20</code>).",
      hint: "const hasil = Number(a) + Number(b);",
      starter: `const a = "12";\nconst b = "8";\n// Ubah ke number dan simpan ke variabel hasil\nconst hasil = 0;\n\nconsole.log(hasil);`,
      exportNames: ["hasil"],
      tests: [
        { desc: "hasil === 20 (bertipe number)", fn: (c) => c.hasil === 20 && typeof c.hasil === "number" }
      ]
    }
  },
  {
    id: "operator-logika",
    level: "Dasar",
    title: "4. Operator & Logika",
    theory: `
      <h2>Perbandingan Ketat</h2>
      <p>Selalu gunakan <code>===</code> dan <code>!==</code> untuk menghindari konversi tipe otomatis.</p>
      <h2>Logika &amp; Nullish Coalescing</h2>
      <p><code>&&</code> (AND), <code>||</code> (OR), <code>!</code> (NOT), dan <code>??</code> (fallback hanya untuk <code>null</code> atau <code>undefined</code>).</p>
    `,
    examples: [
      {
        label: "Strict Equality & ??",
        code: `console.log(5 === "5");\nconsole.log(0 || 100);\nconsole.log(0 ?? 100);\nconsole.log(null ?? "default");`
      }
    ],
    exercise: {
      title: "Cek syarat kelulusan",
      prompt: "Diberikan <code>nilai = 80</code> dan <code>absen = 2</code>. Isi variabel <code>lulus</code> dengan ekspresi logika: bernilai <code>true</code> jika <code>nilai &gt;= 75</code> <strong>dan</strong> <code>absen &lt;= 3</code>.",
      hint: "const lulus = nilai >= 75 && absen <= 3;",
      starter: `const nilai = 80;\nconst absen = 2;\n// Tulis ekspresi logika di bawah ini\nconst lulus = false;\n\nconsole.log(lulus);`,
      exportNames: ["lulus"],
      tests: [
        { desc: "lulus === true (boolean)", fn: (c) => c.lulus === true }
      ]
    }
  },
  {
    id: "percabangan",
    level: "Dasar",
    title: "5. Percabangan (if / else / switch)",
    theory: `
      <h2>Mengambil Keputusan</h2>
      <p><code>if / else if / else</code> dipakai untuk mengecek rentang atau kondisi berurutan. <code>switch</code> rapi untuk mencocokkan satu variabel dengan banyak nilai tetap. Ternary <code>kondisi ? a : b</code> ringkas untuk satu baris.</p>
    `,
    examples: [
      {
        label: "if-else dan ternary",
        code: `const jam = 14;\nif (jam < 12) console.log("Pagi");\nelse if (jam < 18) console.log("Siang");\nelse console.log("Malam");\nconsole.log(jam >= 18 ? "Malam" : "Terang");`
      }
    ],
    exercise: {
      title: "Tentukan grade nilai",
      prompt: "Diberikan <code>skor = 88</code>. Gunakan <code>if / else if / else</code> untuk mengisi variabel <code>grade</code>: &ge;85 = <code>\"A\"</code>, &ge;70 = <code>\"B\"</code>, &ge;55 = <code>\"C\"</code>, selainnya = <code>\"D\"</code>.",
      hint: "if (skor >= 85) { grade = \"A\"; } else if (skor >= 70) { ... }",
      starter: `const skor = 88;\nlet grade = "";\n\n// Tulis if / else if / else di sini\n\nconsole.log(grade);`,
      exportNames: ["grade"],
      tests: [
        { desc: "Untuk skor 88, grade === 'A'", fn: (c) => c.grade === "A" }
      ]
    }
  },
  {
    id: "perulangan",
    level: "Dasar",
    title: "6. Perulangan (for / while)",
    theory: `
      <h2>Mengulang Instruksi</h2>
      <p>Gunakan <code>for</code> saat jumlah iterasi jelas, <code>while</code> selama kondisi benar, dan <code>for...of</code> untuk membaca elemen array.</p>
    `,
    examples: [
      {
        label: "for dan for...of",
        code: `for (let i = 1; i <= 3; i++) console.log("Langkah", i);\nfor (const b of ["Apel", "Jeruk"]) console.log(b);`
      }
    ],
    exercise: {
      title: "Jumlahkan angka 1 sampai 10",
      prompt: "Gunakan perulangan <code>for</code> untuk menjumlahkan angka dari <code>1</code> sampai <code>10</code> ke dalam variabel <code>total</code> (hasil akhir harus <code>55</code>).",
      hint: "for (let i = 1; i <= 10; i++) { total += i; }",
      starter: `let total = 0;\n\n// Tulis loop for di sini\n\nconsole.log(total);`,
      exportNames: ["total"],
      tests: [
        { desc: "total === 55", fn: (c) => c.total === 55 }
      ]
    }
  },
  {
    id: "fungsi-dasar",
    level: "Dasar",
    title: "7. Fungsi & Arrow Function",
    theory: `
      <h2>Membungkus Logika</h2>
      <p>Sekarang kamu mulai membungkus kode ke dalam <strong>fungsi</strong> agar bisa dipakai ulang berkali-kali. Arrow function (<code>() => {}</code>) ringkas dan ideal untuk callback. Parameter dapat diberi nilai default seperti <code>l = p</code>.</p>
    `,
    examples: [
      {
        label: "Function & Arrow",
        code: `function tambah(a, b = 0) { return a + b; }\nconst kuadrat = (x) => x * x;\nconsole.log(tambah(4, 5), kuadrat(6));`
      }
    ],
    exercise: {
      title: "Hitung luas persegi panjang",
      prompt: "Buat fungsi <code>luas(p, l = p)</code> yang mengembalikan <code>p * l</code>.",
      hint: "Jika l tidak diberikan, nilainya otomatis sama dengan p.",
      starter: `const luas = (p, l = p) => {\n  \n};\n\nconsole.log(luas(5), luas(5, 3));`,
      exportNames: ["luas"],
      tests: [
        { desc: "luas(5) === 25", fn: (c) => c.luas(5) === 25 },
        { desc: "luas(5, 3) === 15", fn: (c) => c.luas(5, 3) === 15 }
      ]
    }
  },
  {
    id: "array-dasar",
    level: "Dasar",
    title: "8. Array Dasar & Method Mutasi",
    theory: `
      <h2>Menyimpan Daftar Data</h2>
      <p>Array menyimpan urutan elemen dengan indeks mulai dari <code>0</code>. Method dasar meliputi <code>push()</code>, <code>pop()</code>, <code>includes()</code>, dan properti <code>length</code>.</p>
    `,
    examples: [
      {
        label: "push, pop, includes",
        code: `const warna = ["merah", "hijau"];\nwarna.push("biru");\nconsole.log(warna.length, warna.includes("hijau"));`
      }
    ],
    exercise: {
      title: "Ambil elemen terakhir",
      prompt: "Buat fungsi <code>elemenTerakhir(arr)</code> yang mengembalikan elemen terakhir dari array <code>arr</code>, atau <code>null</code> jika array kosong.",
      hint: "Cek if (arr.length === 0) return null; lalu kembalikan arr[arr.length - 1].",
      starter: `function elemenTerakhir(arr) {\n  \n}\n\nconsole.log(elemenTerakhir([10, 20, 30]));`,
      exportNames: ["elemenTerakhir"],
      tests: [
        { desc: "elemenTerakhir([10,20,30]) === 30", fn: (c) => c.elemenTerakhir([10, 20, 30]) === 30 },
        { desc: "elemenTerakhir([]) === null", fn: (c) => c.elemenTerakhir([]) === null }
      ]
    }
  },

  // ================= LEVEL: MENENGAH (9–16) =================
  {
    id: "array-methods",
    level: "Menengah",
    title: "9. Array Higher-Order (map, filter, reduce)",
    theory: `
      <h2>Transformasi Tanpa Mutasi</h2>
      <ul>
        <li><code>map()</code>: mengubah tiap elemen menjadi array baru.</li>
        <li><code>filter()</code>: menyaring elemen yang lolos kondisi.</li>
        <li><code>reduce()</code>: meringkas seluruh array menjadi satu nilai.</li>
      </ul>
    `,
    examples: [
      {
        label: "Chain filter + map + reduce",
        code: `const angka = [1, 2, 3, 4, 5, 6];\nconst total = angka.filter(n => n % 2 === 0).map(n => n * 10).reduce((a, b) => a + b, 0);\nconsole.log("Total:", total);`
      }
    ],
    exercise: {
      title: "Genap kali dua",
      prompt: "Buat fungsi <code>genapKaliDua(arr)</code> yang menyaring angka genap dari <code>arr</code> lalu mengalikannya dengan 2.",
      hint: "Gunakan arr.filter(...).map(...).",
      starter: `function genapKaliDua(arr) {\n  \n}\n\nconsole.log(genapKaliDua([1, 2, 3, 4]));`,
      exportNames: ["genapKaliDua"],
      tests: [
        { desc: "[1,2,3,4] -> [4,8]", fn: (c) => JSON.stringify(c.genapKaliDua([1, 2, 3, 4])) === "[4,8]" },
        { desc: "[1,3,5] -> []", fn: (c) => JSON.stringify(c.genapKaliDua([1, 3, 5])) === "[]" }
      ]
    }
  },
  {
    id: "object-destructuring",
    level: "Menengah",
    title: "10. Object, Destructuring & Spread",
    theory: `
      <h2>Mengelola Properti Secara Ringkas</h2>
      <p>Gunakan destructuring <code>const { nama } = user</code> untuk mengekstrak properti, dan spread <code>{ ...user, role: "admin" }</code> untuk menyalin objek sambil memperbarui properti tanpa memutasi aslinya.</p>
    `,
    examples: [
      {
        label: "Destructuring & Spread",
        code: `const user = { nama: "Dina", role: "viewer" };\nconst admin = { ...user, role: "admin" };\nconsole.log(admin, user);`
      }
    ],
    exercise: {
      title: "Update role tanpa mutasi",
      prompt: "Buat fungsi <code>ubahRole(user, roleBaru)</code> yang mengembalikan objek baru dengan properti sama tetapi <code>role</code> diubah menjadi <code>roleBaru</code>.",
      hint: "return { ...user, role: roleBaru };",
      starter: `function ubahRole(user, roleBaru) {\n  \n}`,
      exportNames: ["ubahRole"],
      tests: [
        {
          desc: "Objek baru tanpa mengubah objek asli",
          fn: (c) => {
            const orig = { nama: "Dina", role: "user" };
            const res = c.ubahRole(orig, "admin");
            return res !== orig && res.role === "admin" && orig.role === "user";
          }
        }
      ]
    }
  },
  {
    id: "optional-chaining",
    level: "Menengah",
    title: "11. Optional Chaining & Rest Params",
    theory: `
      <h2>Akses Properti Bersarang yang Aman</h2>
      <p>Operator <code>?.</code> mencegah error saat membaca properti dari nilai <code>null</code> atau <code>undefined</code>. Rest parameter <code>...args</code> mengumpulkan sisa argumen fungsi menjadi array.</p>
    `,
    examples: [
      {
        label: "Optional Chaining",
        code: `const user = { alamat: null };\nconsole.log(user?.alamat?.kota ?? "Tidak diketahui");`
      }
    ],
    exercise: {
      title: "Ambil kota dengan aman",
      prompt: "Buat fungsi <code>ambilKota(user)</code> yang mengembalikan <code>user.alamat.kota</code> jika ada, atau <code>\"Tidak diketahui\"</code> jika null/undefined.",
      hint: "Gunakan return user?.alamat?.kota ?? \"Tidak diketahui\";",
      starter: `function ambilKota(user) {\n  \n}`,
      exportNames: ["ambilKota"],
      tests: [
        { desc: "User dengan kota", fn: (c) => c.ambilKota({ alamat: { kota: "Bali" } }) === "Bali" },
        { desc: "User tanpa alamat", fn: (c) => c.ambilKota({}) === "Tidak diketahui" }
      ]
    }
  },
  {
    id: "string-date-math",
    level: "Menengah",
    title: "12. String, Math & Date",
    theory: `
      <h2>Manipulasi Teks &amp; Waktu</h2>
      <p>Method string seperti <code>trim()</code>, <code>toLowerCase()</code>, dan <code>replace()</code> tidak mengubah string asli. Pada <code>Date</code>, indeks bulan dimulai dari <code>0</code> (Januari).</p>
    `,
    examples: [
      {
        label: "Slug & Tahun",
        code: `const raw = "  Belajar JS Modern  ";\nconsole.log(raw.trim().toLowerCase().replace(/\\s+/g, "-"));\nconsole.log(new Date().getFullYear());`
      }
    ],
    exercise: {
      title: "Buat slug URL",
      prompt: "Buat fungsi <code>buatSlug(judul)</code> yang menghapus spasi pinggir, mengubah ke huruf kecil, dan mengganti spasi menjadi <code>-</code>.",
      hint: "return judul.trim().toLowerCase().replace(/\\s+/g, '-');",
      starter: `function buatSlug(judul) {\n  \n}`,
      exportNames: ["buatSlug"],
      tests: [
        { desc: "'  Halo   JS  ' -> 'halo-js'", fn: (c) => c.buatSlug("  Halo   JS  ") === "halo-js" }
      ]
    }
  },
  {
    id: "regex-dasar",
    level: "Menengah",
    title: "13. Regular Expression (Regex)",
    theory: `
      <h2>Pencocokan Pola Teks</h2>
      <p>Regex memudahkan validasi dan pencarian pola string menggunakan <code>regex.test(str)</code> atau <code>str.match(regex)</code>.</p>
    `,
    examples: [
      {
        label: "Cek angka dengan Regex",
        code: `const hanyaAngka = /^\\d+$/;\nconsole.log(hanyaAngka.test("12345"), hanyaAngka.test("12a4"));`
      }
    ],
    exercise: {
      title: "Validasi email sederhana",
      prompt: "Buat fungsi <code>isEmailValid(str)</code> yang mengembalikan <code>true</code> jika string memiliki format dasar <code>teks@domain.ekstensi</code>.",
      hint: "Gunakan pola /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.",
      starter: `function isEmailValid(str) {\n  \n}`,
      exportNames: ["isEmailValid"],
      tests: [
        { desc: "user@domain.com -> true", fn: (c) => c.isEmailValid("user@domain.com") === true },
        { desc: "bukan-email -> false", fn: (c) => c.isEmailValid("bukan-email") === false }
      ]
    }
  },
  {
    id: "dom-events",
    level: "Menengah",
    title: "14. DOM & Events",
    theory: `
      <h2>Manipulasi Dokumen Aman</h2>
      <p>Gunakan <code>document.createElement()</code> dan <code>textContent</code> (aman dari XSS) dibanding <code>innerHTML</code> untuk teks dinamis. Pasang handler menggunakan <code>addEventListener()</code>.</p>
    `,
    examples: [
      {
        label: "Buat elemen button",
        code: `const btn = document.createElement("button");\nbtn.textContent = "Klik";\nbtn.className = "tombol";\nconsole.log(btn.outerHTML);`
      }
    ],
    exercise: {
      title: "Buat elemen badge",
      prompt: "Buat fungsi <code>buatBadge(teks)</code> yang mengembalikan elemen <code>&lt;span&gt;</code> dengan class <code>\"badge\"</code> dan <code>textContent</code> berisi <code>teks</code>.",
      hint: "createElement('span'), set className dan textContent.",
      starter: `function buatBadge(teks) {\n  \n}`,
      exportNames: ["buatBadge"],
      tests: [
        {
          desc: "Elemen <span> dengan class badge",
          fn: (c) => {
            const el = c.buatBadge("Pro");
            return el && el.tagName === "SPAN" && el.className === "badge" && el.textContent === "Pro";
          }
        }
      ]
    }
  },
  {
    id: "error-handling",
    level: "Menengah",
    title: "15. Error Handling (try / catch)",
    theory: `
      <h2>Gagal dengan Terkontrol</h2>
      <p>Tangani operasi berisiko menggunakan <code>try / catch / finally</code>. Lempar error deskriptif dengan <code>throw new Error("pesan")</code> saat input melanggar aturan.</p>
    `,
    examples: [
      {
        label: "Throw & Catch",
        code: `function bagi(a, b) {\n  if (b === 0) throw new Error("Pembagi tidak boleh 0");\n  return a / b;\n}\ntry { bagi(10, 0); } catch (e) { console.error(e.message); }`
      }
    ],
    exercise: {
      title: "Parse JSON aman",
      prompt: "Buat fungsi <code>parseAman(str)</code> yang mengembalikan hasil <code>JSON.parse(str)</code>, atau <code>null</code> jika gagal.",
      hint: "Bungkus JSON.parse(str) di dalam try/catch.",
      starter: `function parseAman(str) {\n  \n}`,
      exportNames: ["parseAman"],
      tests: [
        { desc: "JSON valid -> objek", fn: (c) => c.parseAman('{"ok":true}').ok === true },
        { desc: "JSON invalid -> null", fn: (c) => c.parseAman("{rusak") === null }
      ]
    }
  },
  {
    id: "storage-json",
    level: "Menengah",
    title: "16. JSON & Web Storage",
    theory: `
      <h2>Serialisasi Data</h2>
      <p><code>localStorage</code> hanya menyimpan string. Gunakan <code>JSON.stringify()</code> dan <code>JSON.parse()</code>. Jangan simpan kredensial atau token sensitif di <code>localStorage</code>.</p>
    `,
    examples: [
      {
        label: "Serialize & Deserialize",
        code: `const cfg = { tema: "gelap" };\nconst s = JSON.stringify(cfg);\nconsole.log(s, JSON.parse(s).tema);`
      }
    ],
    exercise: {
      title: "Tambah properti JSON",
      prompt: "Buat fungsi <code>tambahPropertiJson(jsonStr, key, val)</code> yang mem-parse string JSON, menambahkan <code>key: val</code>, lalu mengembalikan string JSON baru.",
      hint: "Parse, ubah obj[key] = val, stringify kembali.",
      starter: `function tambahPropertiJson(jsonStr, key, val) {\n  \n}`,
      exportNames: ["tambahPropertiJson"],
      tests: [
        { desc: "Menambah properti b:2", fn: (c) => c.tambahPropertiJson('{"a":1}', "b", 2) === '{"a":1,"b":2}' }
      ]
    }
  },

  // ================= LEVEL: MAHIR (17–24) =================
  {
    id: "closure-scope",
    level: "Mahir",
    title: "17. Closure & Lexical Environment",
    theory: `
      <h2>Enkapsulasi State</h2>
      <p>Closure terbentuk saat fungsi di dalam menyimpan referensi variabel dari fungsi luar meskipun fungsi luar sudah selesai dieksekusi.</p>
    `,
    examples: [
      {
        label: "Counter privat",
        code: `function buatCounter(n = 0) {\n  return { naik: () => ++n, nilai: () => n };\n}\nconst c = buatCounter(5);\nconsole.log(c.naik(), c.nilai());`
      }
    ],
    exercise: {
      title: "Factory pengali",
      prompt: "Buat fungsi <code>buatPengali(faktor)</code> yang mengembalikan fungsi baru yang mengalikan argumennya dengan <code>faktor</code>.",
      hint: "return (angka) => angka * faktor;",
      starter: `function buatPengali(faktor) {\n  \n}`,
      exportNames: ["buatPengali"],
      tests: [
        { desc: "buatPengali(3)(5) === 15", fn: (c) => c.buatPengali(3)(5) === 15 },
        { desc: "buatPengali(10)(4) === 40", fn: (c) => c.buatPengali(10)(4) === 40 }
      ]
    }
  },
  {
    id: "promise-async",
    level: "Mahir",
    title: "18. Promise, Async/Await & Event Loop",
    theory: `
      <h2>Eksekusi Asinkron</h2>
      <p>Microtask (<code>Promise</code>) selalu dijalankan sebelum macrotask (<code>setTimeout</code>). Gunakan <code>Promise.all()</code> untuk menjalankan operasi independen secara paralel.</p>
    `,
    examples: [
      {
        label: "Promise.all",
        code: `async function main() {\n  const [a, b] = await Promise.all([Promise.resolve(2), Promise.resolve(3)]);\n  console.log(a + b);\n}\nmain();`
      }
    ],
    exercise: {
      title: "Jumlahkan dua Promise",
      prompt: "Buat fungsi async <code>jumlahPromise(p1, p2)</code> yang menunggu kedua Promise selesai dan mengembalikan hasil penjumlahannya.",
      hint: "const [a, b] = await Promise.all([p1, p2]); return a + b;",
      starter: `async function jumlahPromise(p1, p2) {\n  \n}`,
      exportNames: ["jumlahPromise"],
      tests: [
        { desc: "Menjumlahkan hasil dua Promise", fn: async (c) => (await c.jumlahPromise(Promise.resolve(12), Promise.resolve(8))) === 20 }
      ]
    }
  },
  {
    id: "fetch-abort",
    level: "Mahir",
    title: "19. Fetch API & AbortController",
    theory: `
      <h2>HTTP Request Modern</h2>
      <p><code>fetch()</code> hanya menolak Promise saat error jaringan, bukan status HTTP 404/500. Selalu cek <code>res.ok</code> sebelum memanggil <code>res.json()</code>. Gunakan <code>AbortController</code> untuk membatalkan request yang terlalu lama.</p>
    `,
    examples: [
      {
        label: "Cek res.ok & timeout",
        code: `const controller = new AbortController();\nsetTimeout(() => controller.abort(), 3000);\nconsole.log("Signal aborted:", controller.signal.aborted);`
      }
    ],
    exercise: {
      title: "Bangun URL Query",
      prompt: "Buat fungsi <code>bangunUrl(base, params)</code> yang menggabungkan URL dasar dengan objek query string menggunakan <code>URLSearchParams</code>.",
      hint: "const qs = new URLSearchParams(params).toString(); return qs ? `${base}?${qs}` : base;",
      starter: `function bangunUrl(base, params) {\n  \n}`,
      exportNames: ["bangunUrl"],
      tests: [
        { desc: "Membangun query string valid", fn: (c) => c.bangunUrl("/api", { page: 2, q: "js" }) === "/api?page=2&q=js" }
      ]
    }
  },
  {
    id: "oop-prototype",
    level: "Mahir",
    title: "20. OOP, Class & Private Fields",
    theory: `
      <h2>Enkapsulasi Class</h2>
      <p>Gunakan awalan <code>#</code> untuk membuat field benar-benar privat di dalam class. Gunakan <code>extends</code> dan <code>super()</code> untuk pewarisan.</p>
    `,
    examples: [
      {
        label: "Private field #saldo",
        code: `class Dompet {\n  #saldo = 0;\n  setor(n) { this.#saldo += n; }\n  get saldo() { return this.#saldo; }\n}\nconst d = new Dompet();\nd.setor(50);\nconsole.log(d.saldo);`
      }
    ],
    exercise: {
      title: "Class BankAccount",
      prompt: "Buat class <code>BankAccount</code> dengan method <code>setor(n)</code>, <code>tarik(n)</code> (hanya jika saldo cukup), dan getter <code>saldo</code>.",
      hint: "Gunakan #saldo dan cek if (n <= this.#saldo).",
      starter: `class BankAccount {\n  #saldo = 0;\n  constructor(awal = 0) { this.#saldo = awal; }\n  setor(n) {}\n  tarik(n) {}\n  get saldo() { return this.#saldo; }\n}`,
      exportNames: ["BankAccount"],
      tests: [
        {
          desc: "setor & tarik dengan validasi saldo",
          fn: (c) => {
            const acc = new c.BankAccount(100);
            acc.setor(50);
            acc.tarik(40);
            acc.tarik(500);
            return acc.saldo === 110;
          }
        }
      ]
    }
  },
  {
    id: "functional-patterns",
    level: "Mahir",
    title: "21. Functional Programming & Memoization",
    theory: `
      <h2>Pure Function &amp; Cache</h2>
      <p>Pure function selalu menghasilkan output sama untuk input yang sama tanpa efek samping, sehingga aman untuk di-cache dengan memoization.</p>
    `,
    examples: [
      {
        label: "Memoize dengan Map",
        code: `function memoize(fn) {\n  const cache = new Map();\n  return (x) => {\n    if (cache.has(x)) return cache.get(x);\n    const r = fn(x);\n    cache.set(x, r);\n    return r;\n  };\n}`
      }
    ],
    exercise: {
      title: "Fungsi compose",
      prompt: "Buat fungsi <code>compose(f, g)</code> yang mengembalikan <code>(x) => f(g(x))</code>.",
      hint: "return (x) => f(g(x));",
      starter: `function compose(f, g) {\n  \n}`,
      exportNames: ["compose"],
      tests: [
        { desc: "compose(x*2, x+1)(4) === 10", fn: (c) => c.compose((x) => x * 2, (x) => x + 1)(4) === 10 }
      ]
    }
  },
  {
    id: "proxy-generator",
    level: "Mahir",
    title: "22. Generator & Iterator",
    theory: `
      <h2>Lazy Evaluation</h2>
      <p>Fungsi generator (<code>function*</code>) menghasilkan nilai satu per satu menggunakan <code>yield</code> sehingga hemat memori untuk urutan data besar.</p>
    `,
    examples: [
      {
        label: "Generator rentang angka",
        code: `function* rentang(n) {\n  for (let i = 1; i <= n; i++) yield i;\n}\nconsole.log([...rentang(4)]);`
      }
    ],
    exercise: {
      title: "Generator bilangan genap",
      prompt: "Buat generator <code>genapSampai(n)</code> yang men-yield bilangan genap dari <code>2</code> hingga <code>n</code>.",
      hint: "function* genapSampai(n) { for (let i = 2; i <= n; i += 2) yield i; }",
      starter: `function* genapSampai(n) {\n  \n}`,
      exportNames: ["genapSampai"],
      tests: [
        { desc: "[...genapSampai(8)] -> [2,4,6,8]", fn: (c) => JSON.stringify([...c.genapSampai(8)]) === "[2,4,6,8]" }
      ]
    }
  },
  {
    id: "performance-debounce",
    level: "Mahir",
    title: "23. Debounce & Optimasi Performa",
    theory: `
      <h2>Mengendalikan Frekuensi Event</h2>
      <p><strong>Debounce</strong> menunda eksekusi fungsi sampai pengguna berhenti memicu event selama durasi <code>delay</code> ms, berguna untuk input pencarian dan resize window.</p>
    `,
    examples: [
      {
        label: "Implementasi debounce",
        code: `function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}`
      }
    ],
    exercise: {
      title: "Implementasi debounce",
      prompt: "Buat fungsi <code>debounce(fn, delay)</code> yang hanya memanggil <code>fn</code> sekali setelah <code>delay</code> ms dari panggilan terakhir.",
      hint: "Simpan ID timer di closure, panggil clearTimeout sebelum setTimeout baru.",
      starter: `function debounce(fn, delay) {\n  \n}`,
      exportNames: ["debounce"],
      tests: [
        {
          desc: "Hanya mengeksekusi panggilan terakhir",
          fn: (c) =>
            new Promise((resolve) => {
              let count = 0;
              let last = "";
              const d = c.debounce((val) => { count++; last = val; }, 40);
              d("a"); d("b"); d("c");
              setTimeout(() => resolve(count === 1 && last === "c"), 90);
            })
        }
      ]
    }
  },
  {
    id: "algoritma-struktur-data",
    level: "Mahir",
    title: "24. Struktur Data (Map, Set) & Algoritma",
    theory: `
      <h2>Lookup O(1)</h2>
      <p><code>Set</code> menjaga nilai unik dan <code>Map</code> menyimpan pasangan key-value dengan lookup konstan, sering mengubah algoritma dari <code>O(n²)</code> menjadi <code>O(n)</code>.</p>
    `,
    examples: [
      {
        label: "Hapus duplikat dengan Set",
        code: `console.log([...new Set([1, 2, 2, 3, 4, 4])]);`
      }
    ],
    exercise: {
      title: "Two Sum (O(n))",
      prompt: "Buat fungsi <code>twoSum(nums, target)</code> yang mengembalikan dua indeks <code>[i, j]</code> sedemikian hingga <code>nums[i] + nums[j] === target</code> menggunakan <code>Map</code>.",
      hint: "Simpan nilai -> indeks di Map, lalu cek apakah target - nums[i] sudah ada.",
      starter: `function twoSum(nums, target) {\n  \n}`,
      exportNames: ["twoSum"],
      tests: [
        { desc: "twoSum([2,7,11,15], 9) -> [0,1]", fn: (c) => JSON.stringify(c.twoSum([2, 7, 11, 15], 9)) === "[0,1]" },
        { desc: "twoSum([3,2,4], 6) -> [1,2]", fn: (c) => JSON.stringify(c.twoSum([3, 2, 4], 6)) === "[1,2]" }
      ]
    }
  }
];
