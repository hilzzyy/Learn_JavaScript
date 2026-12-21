window.JS_MODULES = [
  {
    id: "variabel-tipe-data",
    title: "1. Variabel & Tipe Data",
    theory: `
      <h2>Deklarasi Variabel</h2>
      <p>JavaScript memiliki tiga kata kunci untuk membuat variabel: <code>const</code>, <code>let</code>, dan <code>var</code>. Gunakan <code>const</code> untuk nilai yang tidak di-reassign, dan <code>let</code> saat nilai akan berubah. Hindari <code>var</code> pada kode modern karena sifat function-scope dan hoisting yang rawan bug.</p>
      <h2>Tipe Data Primitif</h2>
      <ul>
        <li><code>string</code>: teks (contoh: <code>"Halo"</code>)</li>
        <li><code>number</code>: angka bulat atau desimal (<code>42</code>, <code>3.14</code>)</li>
        <li><code>boolean</code>: <code>true</code> atau <code>false</code></li>
        <li><code>null</code> &amp; <code>undefined</code>: nilai kosong yang disengaja vs belum diinisialisasi</li>
        <li><code>bigint</code> &amp; <code>symbol</code>: bilangan bulat sangat besar dan identifier unik</li>
      </ul>
    `,
    examples: [
      {
        label: "Contoh Variabel",
        code: `const nama = "Budi";\nlet umur = 20;\numur = umur + 1;\n\nconsole.log(nama, umur);\nconsole.log(typeof nama, typeof umur);`
      }
    ],
    exercise: {
      title: "Buat variabel profil",
      prompt: "Buat fungsi <code>buatProfil(nama, umur)</code> yang mengembalikan string dengan format: <code>\"Nama: Budi, Umur: 20\"</code>.",
      starter: `function buatProfil(nama, umur) {\n  // tulis kode kamu di sini\n  \n}\n\nconsole.log(buatProfil("Budi", 20));`,
      tests: [
        {
          desc: "buatProfil('Budi', 20) mengembalikan 'Nama: Budi, Umur: 20'",
          fn: (ctx) => ctx.buatProfil("Budi", 20) === "Nama: Budi, Umur: 20"
        },
        {
          desc: "buatProfil('Siti', 25) mengembalikan 'Nama: Siti, Umur: 25'",
          fn: (ctx) => ctx.buatProfil("Siti", 25) === "Nama: Siti, Umur: 25"
        }
      ],
      exportNames: ["buatProfil"]
    }
  },
  {
    id: "operator-logika",
    title: "2. Operator & Logika",
    theory: `
      <h2>Operator Perbandingan</h2>
      <p>Selalu gunakan perbandingan ketat <code>===</code> dan <code>!==</code> agar tidak terkena konversi tipe otomatis (coercion) yang membingungkan.</p>
      <h2>Operator Logika</h2>
      <p><code>&&</code> (AND), <code>||</code> (OR), <code>!</code> (NOT), dan <code>??</code> (Nullish Coalescing untuk nilai <code>null</code> atau <code>undefined</code> saja).</p>
    `,
    examples: [
      {
        label: "Strict Equality & Nullish",
        code: `console.log(5 === "5"); // false\nconsole.log(5 == "5");  // true (hindari)\n\nconst skor = 0;\nconsole.log(skor || 10); // 10 (karena 0 falsy)\nconsole.log(skor ?? 10); // 0 (nullish hanya null/undefined)`
      }
    ],
    exercise: {
      title: "Cek kelulusan",
      prompt: "Buat fungsi <code>lulusUjian(nilai, absen)</code> yang mengembalikan <code>true</code> jika <code>nilai >= 75</code> dan <code>absen <= 3</code>.",
      starter: `function lulusUjian(nilai, absen) {\n  // kembalikan boolean\n  \n}\n\nconsole.log(lulusUjian(80, 2));`,
      tests: [
        { desc: "lulusUjian(80, 2) === true", fn: (c) => c.lulusUjian(80, 2) === true },
        { desc: "lulusUjian(70, 0) === false", fn: (c) => c.lulusUjian(70, 0) === false },
        { desc: "lulusUjian(90, 5) === false", fn: (c) => c.lulusUjian(90, 5) === false }
      ],
      exportNames: ["lulusUjian"]
    }
  },
  {
    id: "percabangan",
    title: "3. Percabangan (if / switch)",
    theory: `
      <h2>Kontrol Alur</h2>
      <p>Gunakan <code>if / else if / else</code> untuk kondisi rentang atau boolean. Gunakan <code>switch</code> untuk mencocokkan satu ekspresi dengan banyak nilai diskrit, dan jangan lupa <code>break</code>.</p>
    `,
    examples: [
      {
        label: "If-Else & Ternary",
        code: `const suhu = 31;\nif (suhu >= 30) {\n  console.log("Panas");\n} else {\n  console.log("Sejuk");\n}\n\nconst status = suhu >= 30 ? "Panas" : "Sejuk";\nconsole.log("Status:", status);`
      }
    ],
    exercise: {
      title: "Konversi grade nilai",
      prompt: "Buat fungsi <code>tentukanGrade(skor)</code>: &ge;85 mengembalikan <code>\"A\"</code>, &ge;70 mengembalikan <code>\"B\"</code>, &ge;55 mengembalikan <code>\"C\"</code>, selainnya <code>\"D\"</code>.",
      starter: `function tentukanGrade(skor) {\n  \n}\n\nconsole.log(tentukanGrade(88));`,
      tests: [
        { desc: "90 -> A", fn: (c) => c.tentukanGrade(90) === "A" },
        { desc: "75 -> B", fn: (c) => c.tentukanGrade(75) === "B" },
        { desc: "60 -> C", fn: (c) => c.tentukanGrade(60) === "C" },
        { desc: "40 -> D", fn: (c) => c.tentukanGrade(40) === "D" }
      ],
      exportNames: ["tentukanGrade"]
    }
  },
  {
    id: "perulangan",
    title: "4. Perulangan (Loops)",
    theory: `
      <h2>Jenis Loop</h2>
      <ul>
        <li><code>for (let i = 0; i &lt; n; i++)</code>: cocok saat butuh indeks.</li>
        <li><code>while</code>: berjalan selama kondisi bernilai <code>true</code>.</li>
        <li><code>for (const item of array)</code>: cara bersih mengiterasi nilai iterable.</li>
      </ul>
    `,
    examples: [
      {
        label: "For & For-of",
        code: `const angka = [10, 20, 30];\nlet total = 0;\nfor (const n of angka) {\n  total += n;\n}\nconsole.log("Total:", total);`
      }
    ],
    exercise: {
      title: "Jumlahkan 1 sampai N",
      prompt: "Buat fungsi <code>jumlahSampai(n)</code> yang menjumlahkan angka dari <code>1</code> hingga <code>n</code> menggunakan loop.",
      starter: `function jumlahSampai(n) {\n  \n}\n\nconsole.log(jumlahSampai(5));`,
      tests: [
        { desc: "jumlahSampai(5) === 15", fn: (c) => c.jumlahSampai(5) === 15 },
        { desc: "jumlahSampai(10) === 55", fn: (c) => c.jumlahSampai(10) === 55 },
        { desc: "jumlahSampai(0) === 0", fn: (c) => c.jumlahSampai(0) === 0 }
      ],
      exportNames: ["jumlahSampai"]
    }
  },
  {
    id: "fungsi-scope",
    title: "5. Fungsi, Arrow & Scope",
    theory: `
      <h2>Function Declaration vs Arrow Function</h2>
      <p>Function declaration mengalami hoisting sehingga dapat dipanggil sebelum baris deklarasi. Arrow function ringkas dan mewarisi <code>this</code> dari lingkup sekitarnya (lexical <code>this</code>).</p>
      <h2>Closure</h2>
      <p>Closure terjadi saat fungsi di dalam mengingat variabel dari fungsi luar meskipun fungsi luar sudah selesai dieksekusi.</p>
    `,
    examples: [
      {
        label: "Closure Counter",
        code: `function buatCounter() {\n  let hitung = 0;\n  return () => {\n    hitung += 1;\n    return hitung;\n  };\n}\n\nconst next = buatCounter();\nconsole.log(next(), next(), next());`
      }
    ],
    exercise: {
      title: "Fungsi perkalian",
      prompt: "Buat fungsi <code>kali(a, b = 2)</code> dengan default parameter <code>b = 2</code> yang mengembalikan hasil perkalian <code>a * b</code>.",
      starter: `const kali = (a, b = 2) => {\n  \n};\n\nconsole.log(kali(5));`,
      tests: [
        { desc: "kali(5) === 10", fn: (c) => c.kali(5) === 10 },
        { desc: "kali(5, 3) === 15", fn: (c) => c.kali(5, 3) === 15 }
      ],
      exportNames: ["kali"]
    }
  },
  {
    id: "array-object",
    title: "6. Array & Object",
    theory: `
      <h2>Method Array Fungsional</h2>
      <p>Gunakan <code>map</code> untuk transformasi elemen, <code>filter</code> untuk menyaring, dan <code>reduce</code> untuk merangkum menjadi satu nilai. Ketiganya tidak memutasi array asli.</p>
      <h2>Destructuring &amp; Spread</h2>
      <p>Ekstrak properti objek secara ringkas dengan <code>const { nama } = user</code> dan salin data dengan operator spread <code>{ ...user }</code>.</p>
    `,
    examples: [
      {
        label: "map, filter, reduce",
        code: `const angka = [1, 2, 3, 4, 5];\nconst genapKaliDua = angka\n  .filter((n) => n % 2 === 0)\n  .map((n) => n * 2);\n\nconst total = genapKaliDua.reduce((acc, n) => acc + n, 0);\nconsole.log(genapKaliDua, "Total:", total);`
      }
    ],
    exercise: {
      title: "Filter angka genap",
      prompt: "Buat fungsi <code>ambilGenap(arr)</code> yang mengembalikan array baru berisi hanya bilangan genap dari <code>arr</code>.",
      starter: `function ambilGenap(arr) {\n  \n}\n\nconsole.log(ambilGenap([1, 2, 3, 4, 5, 6]));`,
      tests: [
        {
          desc: "ambilGenap([1,2,3,4,5,6]) -> [2,4,6]",
          fn: (c) => JSON.stringify(c.ambilGenap([1, 2, 3, 4, 5, 6])) === "[2,4,6]"
        },
        {
          desc: "ambilGenap([1,3,5]) -> []",
          fn: (c) => JSON.stringify(c.ambilGenap([1, 3, 5])) === "[]"
        }
      ],
      exportNames: ["ambilGenap"]
    }
  },
  {
    id: "string-number-date",
    title: "7. String, Number & Date",
    theory: `
      <h2>Manipulasi String &amp; Angka</h2>
      <p>Template literal memakai backtick <code>\`Halo \${nama}\`</code>. Untuk angka desimal, gunakan <code>Number.toFixed(2)</code> (menghasilkan string) atau <code>Math.round()</code>.</p>
      <h2>Date</h2>
      <p><code>new Date()</code> membaca waktu sistem. Ingat: bulan di JavaScript dimulai dari <code>0</code> (Januari) sampai <code>11</code> (Desember).</p>
    `,
    examples: [
      {
        label: "String & Math",
        code: `const teks = "  Belajar JavaScript  ";\nconsole.log(teks.trim().toUpperCase());\nconsole.log(Math.max(3, 9, 1));\nconsole.log(new Date().toISOString());`
      }
    ],
    exercise: {
      title: "Format judul (slug)",
      prompt: "Buat fungsi <code>buatSlug(judul)</code> yang mengubah string menjadi huruf kecil, menghapus spasi pinggir, lalu mengganti spasi menjadi tanda hubung <code>-</code>.",
      starter: `function buatSlug(judul) {\n  \n}\n\nconsole.log(buatSlug("  Belajar JS Dasar  "));`,
      tests: [
        {
          desc: "buatSlug('  Belajar JS Dasar  ') === 'belajar-js-dasar'",
          fn: (c) => c.buatSlug("  Belajar JS Dasar  ") === "belajar-js-dasar"
        }
      ],
      exportNames: ["buatSlug"]
    }
  },
  {
    id: "dom-events",
    title: "8. DOM & Events",
    theory: `
      <h2>Seleksi &amp; Manipulasi Elemen</h2>
      <p>Gunakan <code>document.querySelector()</code> untuk memilih elemen, lalu ubah teks dengan <code>textContent</code> (aman dari XSS dibanding <code>innerHTML</code>).</p>
      <h2>Event Listener</h2>
      <p>Pasang aksi dengan <code>el.addEventListener("click", handler)</code> agar satu elemen dapat memiliki banyak listener tanpa saling menimpa.</p>
    `,
    examples: [
      {
        label: "Simulasi DOM di Memory",
        code: `const div = document.createElement("div");\ndiv.textContent = "Halo DOM";\ndiv.classList.add("aktif");\nconsole.log(div.outerHTML);`
      }
    ],
    exercise: {
      title: "Buat elemen paragraf",
      prompt: "Buat fungsi <code>buatParagraf(teks)</code> yang mengembalikan elemen <code>&lt;p&gt;</code> dengan <code>textContent</code> sesuai argumen <code>teks</code>.",
      starter: `function buatParagraf(teks) {\n  \n}\n\nconsole.log(buatParagraf("Halo Dunia").outerHTML);`,
      tests: [
        {
          desc: "Mengembalikan elemen <p> dengan teks sesuai",
          fn: (c) => {
            const el = c.buatParagraf("Tes DOM");
            return el && el.tagName === "P" && el.textContent === "Tes DOM";
          }
        }
      ],
      exportNames: ["buatParagraf"]
    }
  },
  {
    id: "async-js",
    title: "9. Asynchronous JS",
    theory: `
      <h2>Promise &amp; Async/Await</h2>
      <p>JavaScript berjalan single-threaded dengan event loop. Operasi lambat (HTTP fetch, timer) memakai <code>Promise</code> yang memiliki state: <code>pending</code>, <code>fulfilled</code>, atau <code>rejected</code>.</p>
      <p><code>async/await</code> membuat kode Promise terbaca seperti kode sinkron. Tangani error dengan <code>try/catch</code>.</p>
    `,
    examples: [
      {
        label: "Promise & Async",
        code: `const tunda = (ms) => new Promise((r) => setTimeout(r, ms));\n\nasync function jalankan() {\n  console.log("Mulai");\n  await tunda(300);\n  console.log("Selesai setelah 300ms");\n}\n\njalankan();`
      }
    ],
    exercise: {
      title: "Fungsi async sederhana",
      prompt: "Buat fungsi async <code>sapaAsync(nama)</code> yang mengembalikan Promise berisi <code>\"Halo, \" + nama</code>.",
      starter: `async function sapaAsync(nama) {\n  \n}\n\nsapaAsync("Andi").then(console.log);`,
      tests: [
        {
          desc: "sapaAsync('Andi') resolves ke 'Halo, Andi'",
          fn: async (c) => (await c.sapaAsync("Andi")) === "Halo, Andi"
        }
      ],
      exportNames: ["sapaAsync"]
    }
  },
  {
    id: "error-handling",
    title: "10. Error Handling",
    theory: `
      <h2>Try, Catch, Finally</h2>
      <p>Blok <code>try</code> menjalankan kode berisiko. Jika terjadi error, eksekusi lompat ke <code>catch (err)</code>. Blok <code>finally</code> selalu berjalan, cocok untuk membersihkan resource.</p>
      <p>Lempar error eksplisit menggunakan <code>throw new Error("pesan")</code> saat input tidak valid.</p>
    `,
    examples: [
      {
        label: "Validasi dengan throw",
        code: `function bagi(a, b) {\n  if (b === 0) throw new Error("Tidak bisa membagi dengan nol");\n  return a / b;\n}\n\ntry {\n  console.log(bagi(10, 0));\n} catch (err) {\n  console.error("Tertangkap:", err.message);\n}`
      }
    ],
    exercise: {
      title: "Parse JSON aman",
      prompt: "Buat fungsi <code>parseAman(str)</code> yang mem-parse JSON. Jika gagal, kembalikan <code>null</code> (tanpa crash).",
      starter: `function parseAman(str) {\n  \n}\n\nconsole.log(parseAman('{"a":1}'));\nconsole.log(parseAman('bukan json'));`,
      tests: [
        { desc: "JSON valid diparse jadi objek", fn: (c) => c.parseAman('{"a":1}').a === 1 },
        { desc: "JSON rusak mengembalikan null", fn: (c) => c.parseAman("rusak") === null }
      ],
      exportNames: ["parseAman"]
    }
  },
  {
    id: "oop-class",
    title: "11. OOP & Class",
    theory: `
      <h2>Class &amp; Inheritance</h2>
      <p>Sintaks <code>class</code> di ES6 adalah pembungkus rapi di atas pewarisan prototype JavaScript. Gunakan <code>constructor</code> untuk inisialisasi properti dan <code>extends</code> + <code>super()</code> untuk pewarisan.</p>
    `,
    examples: [
      {
        label: "Class Persegi",
        code: `class Persegi {\n  constructor(sisi) {\n    this.sisi = sisi;\n  }\n  luas() {\n    return this.sisi * this.sisi;\n  }\n}\n\nconst p = new Persegi(4);\nconsole.log("Luas:", p.luas());`
      }
    ],
    exercise: {
      title: "Class Akun",
      prompt: "Buat class <code>Akun</code> dengan <code>constructor(saldoAwal = 0)</code> dan method <code>setor(jumlah)</code> yang menambah <code>this.saldo</code> lalu mengembalikannya.",
      starter: `class Akun {\n  constructor(saldoAwal = 0) {\n    this.saldo = saldoAwal;\n  }\n  setor(jumlah) {\n    \n  }\n}\n\nconst a = new Akun(100);\nconsole.log(a.setor(50));`,
      tests: [
        {
          desc: "new Akun(100).setor(50) === 150",
          fn: (c) => {
            const a = new c.Akun(100);
            return a.setor(50) === 150 && a.saldo === 150;
          }
        }
      ],
      exportNames: ["Akun"]
    }
  },
  {
    id: "storage-json",
    title: "12. JSON & LocalStorage",
    theory: `
      <h2>Serialisasi Data</h2>
      <p><code>localStorage</code> hanya menyimpan string. Gunakan <code>JSON.stringify()</code> saat menyimpan objek/array dan <code>JSON.parse()</code> saat membaca kembali.</p>
      <p>Jangan pernah menyimpan token sensitif atau password di <code>localStorage</code> karena dapat dibaca oleh skrip XSS.</p>
    `,
    examples: [
      {
        label: "Simpan & Baca JSON",
        code: `const data = { tema: "gelap", font: 14 };\nconst teks = JSON.stringify(data);\nconst balik = JSON.parse(teks);\nconsole.log("String:", teks);\nconsole.log("Objek:", balik.tema);`
      }
    ],
    exercise: {
      title: "Serialisasi daftar tugas",
      prompt: "Buat fungsi <code>simpanTugas(list)</code> yang mengembalikan string JSON dari array <code>list</code>.",
      starter: `function simpanTugas(list) {\n  \n}\n\nconsole.log(simpanTugas(["Baca", "Ngoding"]));`,
      tests: [
        {
          desc: "simpanTugas(['a','b']) === '[\"a\",\"b\"]'",
          fn: (c) => c.simpanTugas(["a", "b"]) === '["a","b"]'
        }
      ],
      exportNames: ["simpanTugas"]
    }
  }
];
