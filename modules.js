window.JS_MODULES = [
  // ================= LEVEL: DASAR =================
  {
    id: "pengenalan-js",
    level: "Dasar",
    title: "1. Pengenalan & Output Console",
    theory: `
      <h2>Apa itu JavaScript?</h2>
      <p>JavaScript adalah bahasa pemrograman yang membuat halaman web menjadi interaktif. Saat ini JavaScript juga berjalan di server (Node.js), aplikasi mobile, dan desktop.</p>
      <h2>Menampilkan Output</h2>
      <p>Cara paling cepat menguji kode adalah menggunakan <code>console.log()</code>. Nilai di dalam tanda kurung akan dicetak ke panel console.</p>
      <p>Setiap pernyataan umumnya diakhiri titik koma (<code>;</code>) agar jelas batas antar instruksi.</p>
    `,
    examples: [
      {
        label: "Mencetak teks dan angka",
        code: `console.log("Halo, JavaScript!");\nconsole.log(10 + 5);\nconsole.warn("Ini contoh peringatan");`
      }
    ],
    exercise: {
      title: "Fungsi sapaan pertama",
      prompt: "Buat fungsi <code>sapa()</code> yang mengembalikan string tepat <code>\"Halo, Dunia!\"</code>.",
      hint: "Gunakan kata kunci return diikuti string \"Halo, Dunia!\".",
      starter: `function sapa() {\n  // kembalikan "Halo, Dunia!"\n  \n}\n\nconsole.log(sapa());`,
      exportNames: ["sapa"],
      tests: [
        { desc: "sapa() mengembalikan 'Halo, Dunia!'", fn: (c) => c.sapa() === "Halo, Dunia!" }
      ]
    }
  },
  {
    id: "variabel-tipe-data",
    level: "Dasar",
    title: "2. Variabel & Tipe Data",
    theory: `
      <h2>const vs let</h2>
      <p>Gunakan <code>const</code> untuk nilai yang tidak di-reassign. Gunakan <code>let</code> jika nilainya akan berubah di kemudian hari. Hindari <code>var</code> pada kode modern.</p>
      <h2>Tipe Data Primitif</h2>
      <ul>
        <li><code>string</code>: teks di dalam kutip tunggal, ganda, atau backtick.</li>
        <li><code>number</code>: bilangan bulat maupun desimal.</li>
        <li><code>boolean</code>: <code>true</code> atau <code>false</code>.</li>
        <li><code>null</code>: sengaja dikosongkan. <code>undefined</code>: belum diberi nilai.</li>
      </ul>
    `,
    examples: [
      {
        label: "Deklarasi dan typeof",
        code: `const nama = "Raka";\nlet umur = 21;\numur = 22;\n\nconsole.log(nama, umur);\nconsole.log(typeof nama, typeof umur, typeof true);`
      }
    ],
    exercise: {
      title: "Format profil",
      prompt: "Buat fungsi <code>profil(nama, umur)</code> yang mengembalikan string <code>\"Nama: Raka, Umur: 22\"</code> sesuai parameter.",
      hint: "Gunakan template literal: `Nama: ${nama}, Umur: ${umur}`.",
      starter: `function profil(nama, umur) {\n  \n}\n\nconsole.log(profil("Raka", 22));`,
      exportNames: ["profil"],
      tests: [
        { desc: "profil('Raka', 22)", fn: (c) => c.profil("Raka", 22) === "Nama: Raka, Umur: 22" },
        { desc: "profil('Nadia', 19)", fn: (c) => c.profil("Nadia", 19) === "Nama: Nadia, Umur: 19" }
      ]
    }
  },
  {
    id: "operator-logika",
    level: "Dasar",
    title: "3. Operator & Logika",
    theory: `
      <h2>Perbandingan Ketat</h2>
      <p>Selalu gunakan <code>===</code> dan <code>!==</code> agar tidak terkena konversi tipe otomatis (<code>5 == "5"</code> bernilai <code>true</code>, sedangkan <code>5 === "5"</code> bernilai <code>false</code>).</p>
      <h2>Logika &amp; Nullish Coalescing</h2>
      <p><code>&&</code> bernilai benar jika kedua sisi benar. <code>||</code> jika salah satu benar. <code>??</code> memberikan nilai default hanya jika sisi kiri <code>null</code> atau <code>undefined</code>.</p>
    `,
    examples: [
      {
        label: "Perbandingan dan ??",
        code: `console.log(5 === "5");\nconsole.log(0 || 100);\nconsole.log(0 ?? 100);\nconsole.log(null ?? "default");`
      }
    ],
    exercise: {
      title: "Cek kelulusan",
      prompt: "Buat fungsi <code>lulus(nilai, absen)</code> yang mengembalikan <code>true</code> jika <code>nilai &gt;= 75</code> dan <code>absen &lt;= 3</code>.",
      hint: "Gabungkan dua kondisi dengan operator &&.",
      starter: `function lulus(nilai, absen) {\n  \n}\n\nconsole.log(lulus(80, 2));`,
      exportNames: ["lulus"],
      tests: [
        { desc: "lulus(80, 2) === true", fn: (c) => c.lulus(80, 2) === true },
        { desc: "lulus(74, 0) === false", fn: (c) => c.lulus(74, 0) === false },
        { desc: "lulus(90, 4) === false", fn: (c) => c.lulus(90, 4) === false }
      ]
    }
  },
  {
    id: "percabangan",
    level: "Dasar",
    title: "4. Percabangan (if / else / switch)",
    theory: `
      <h2>Mengambil Keputusan</h2>
      <p><code>if / else if / else</code> dipakai untuk mengecek kondisi berurutan. Untuk pilihan nilai diskrit yang banyak, <code>switch</code> membuat kode lebih rapi.</p>
      <p>Operator ternary <code>kondisi ? a : b</code> cocok untuk percabangan pendek satu baris.</p>
    `,
    examples: [
      {
        label: "if-else dan ternary",
        code: `const jam = 14;\nif (jam < 12) {\n  console.log("Pagi");\n} else if (jam < 18) {\n  console.log("Siang");\n} else {\n  console.log("Malam");\n}\n\nconst kategori = jam >= 18 ? "Malam" : "Terang";\nconsole.log(kategori);`
      }
    ],
    exercise: {
      title: "Konversi grade nilai",
      prompt: "Buat fungsi <code>grade(skor)</code>: &ge;85 mengembalikan <code>\"A\"</code>, &ge;70 mengembalikan <code>\"B\"</code>, &ge;55 mengembalikan <code>\"C\"</code>, selainnya <code>\"D\"</code>.",
      hint: "Urutkan pengecekan dari skor tertinggi ke terendah.",
      starter: `function grade(skor) {\n  \n}\n\nconsole.log(grade(88));`,
      exportNames: ["grade"],
      tests: [
        { desc: "90 -> A", fn: (c) => c.grade(90) === "A" },
        { desc: "75 -> B", fn: (c) => c.grade(75) === "B" },
        { desc: "55 -> C", fn: (c) => c.grade(55) === "C" },
        { desc: "40 -> D", fn: (c) => c.grade(40) === "D" }
      ]
    }
  },
  {
    id: "perulangan",
    level: "Dasar",
    title: "5. Perulangan (for / while)",
    theory: `
      <h2>Mengulang Instruksi</h2>
      <p>Gunakan <code>for</code> saat jumlah pengulangan diketahui. Gunakan <code>while</code> selama kondisi tertentu masih bernilai benar. Gunakan <code>for...of</code> untuk membaca elemen array secara langsung.</p>
    `,
    examples: [
      {
        label: "for dan for...of",
        code: `for (let i = 1; i <= 3; i++) {\n  console.log("Langkah", i);\n}\n\nfor (const buah of ["Apel", "Jeruk"]) {\n  console.log(buah);\n}`
      }
    ],
    exercise: {
      title: "Jumlah 1 sampai N",
      prompt: "Buat fungsi <code>jumlahSampai(n)</code> yang mengembalikan total penjumlahan dari <code>1</code> hingga <code>n</code>.",
      hint: "Siapkan variabel let total = 0, lalu tambahkan i pada setiap iterasi loop.",
      starter: `function jumlahSampai(n) {\n  \n}\n\nconsole.log(jumlahSampai(5));`,
      exportNames: ["jumlahSampai"],
      tests: [
        { desc: "jumlahSampai(5) === 15", fn: (c) => c.jumlahSampai(5) === 15 },
        { desc: "jumlahSampai(10) === 55", fn: (c) => c.jumlahSampai(10) === 55 },
        { desc: "jumlahSampai(0) === 0", fn: (c) => c.jumlahSampai(0) === 0 }
      ]
    }
  },
  {
    id: "fungsi-dasar",
    level: "Dasar",
    title: "6. Fungsi & Arrow Function",
    theory: `
      <h2>Membungkus Logika</h2>
      <p>Fungsi memungkinkan kode dipakai ulang tanpa menulis ulang baris yang sama. Arrow function (<code>() => {}</code>) adalah sintaks ringkas yang umum dipakai pada callback.</p>
      <p>Parameter dapat diberi nilai bawaan (default parameter), misalnya <code>function kali(a, b = 2)</code>.</p>
    `,
    examples: [
      {
        label: "Deklarasi dan Arrow",
        code: `function tambah(a, b = 0) {\n  return a + b;\n}\nconst kuadrat = (x) => x * x;\n\nconsole.log(tambah(4, 5), kuadrat(6));`
      }
    ],
    exercise: {
      title: "Hitung luas persegi panjang",
      prompt: "Buat fungsi <code>luas(p, l = p)</code> yang mengembalikan <code>p * l</code>. Jika <code>l</code> tidak diisi, hitung sebagai persegi.",
      hint: "Gunakan default parameter l = p.",
      starter: `const luas = (p, l = p) => {\n  \n};\n\nconsole.log(luas(5), luas(5, 3));`,
      exportNames: ["luas"],
      tests: [
        { desc: "luas(5) === 25", fn: (c) => c.luas(5) === 25 },
        { desc: "luas(5, 3) === 15", fn: (c) => c.luas(5, 3) === 15 }
      ]
    }
  },

  // ================= LEVEL: MENENGAH =================
  {
    id: "array-methods",
    level: "Menengah",
    title: "7. Array & Higher-Order Methods",
    theory: `
      <h2>Transformasi Data Tanpa Mutasi</h2>
      <ul>
        <li><code>map()</code>: mengubah setiap elemen menjadi array baru.</li>
        <li><code>filter()</code>: menyaring elemen yang memenuhi syarat.</li>
        <li><code>reduce()</code>: meringkas seluruh elemen menjadi satu nilai.</li>
      </ul>
    `,
    examples: [
      {
        label: "Chain filter + map + reduce",
        code: `const angka = [1, 2, 3, 4, 5, 6];\nconst totalGenap = angka\n  .filter((n) => n % 2 === 0)\n  .map((n) => n * 10)\n  .reduce((sum, n) => sum + n, 0);\n\nconsole.log("Total:", totalGenap);`
      }
    ],
    exercise: {
      title: "Ambil dan gandakan bilangan genap",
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
    title: "8. Object, Destructuring & Spread",
    theory: `
      <h2>Mengelola Struktur Data</h2>
      <p>Destructuring mengekstrak properti ke variabel lokal secara singkat: <code>const { nama, kota } = user</code>.</p>
      <p>Operator spread (<code>...</code>) membuat salinan dangkal (shallow copy) objek atau array sekaligus menimpa properti tertentu tanpa memutasi objek asli.</p>
    `,
    examples: [
      {
        label: "Destructuring & Spread",
        code: `const user = { nama: "Dina", role: "viewer" };\nconst admin = { ...user, role: "admin" };\nconst { nama, role } = admin;\nconsole.log(nama, role, user.role);`
      }
    ],
    exercise: {
      title: "Update role user tanpa mutasi",
      prompt: "Buat fungsi <code>ubahRole(user, roleBaru)</code> yang mengembalikan objek baru dengan semua properti <code>user</code> tetapi <code>role</code> diubah menjadi <code>roleBaru</code>.",
      hint: "Kembalikan { ...user, role: roleBaru }.",
      starter: `function ubahRole(user, roleBaru) {\n  \n}\n\nconst u = { nama: "Dina", role: "user" };\nconsole.log(ubahRole(u, "admin"), u);`,
      exportNames: ["ubahRole"],
      tests: [
        {
          desc: "Mengembalikan objek baru tanpa mengubah objek asli",
          fn: (c) => {
            const orig = { nama: "Dina", role: "user" };
            const res = c.ubahRole(orig, "admin");
            return res !== orig && res.role === "admin" && orig.role === "user" && res.nama === "Dina";
          }
        }
      ]
    }
  },
  {
    id: "string-date-math",
    level: "Menengah",
    title: "9. String, Math & Date",
    theory: `
      <h2>Operasi Teks &amp; Waktu</h2>
      <p>String bersifat immutable; method seperti <code>trim()</code>, <code>toLowerCase()</code>, dan <code>replaceAll()</code> selalu mengembalikan string baru.</p>
      <p>Pada <code>Date</code>, indeks bulan dimulai dari <code>0</code> (Januari) hingga <code>11</code> (Desember).</p>
    `,
    examples: [
      {
        label: "Normalisasi string",
        code: `const raw = "  Belajar JS Modern  ";\nconsole.log(raw.trim().toLowerCase().replaceAll(" ", "-"));\nconsole.log("Tahun ini:", new Date().getFullYear());`
      }
    ],
    exercise: {
      title: "Buat slug URL",
      prompt: "Buat fungsi <code>buatSlug(judul)</code> yang menghapus spasi pinggir, mengubah ke huruf kecil, dan mengganti spasi menjadi <code>-</code>.",
      hint: "Rangkai .trim().toLowerCase().replace(/\\s+/g, '-').",
      starter: `function buatSlug(judul) {\n  \n}\n\nconsole.log(buatSlug("  Halo   JavaScript  "));`,
      exportNames: ["buatSlug"],
      tests: [
        { desc: "'  Halo   JavaScript  ' -> 'halo-javascript'", fn: (c) => c.buatSlug("  Halo   JavaScript  ") === "halo-javascript" }
      ]
    }
  },
  {
    id: "dom-events",
    level: "Menengah",
    title: "10. DOM & Events",
    theory: `
      <h2>Manipulasi Dokumen Aman</h2>
      <p>Gunakan <code>document.createElement()</code> dan <code>textContent</code> untuk membuat serta mengisi teks elemen. Hindari <code>innerHTML</code> untuk data dari input pengguna agar bebas dari XSS.</p>
      <p>Gunakan <code>addEventListener()</code> untuk memasang event handler.</p>
    `,
    examples: [
      {
        label: "Membuat elemen DOM",
        code: `const btn = document.createElement("button");\nbtn.textContent = "Klik";\nbtn.className = "tombol";\nconsole.log(btn.outerHTML);`
      }
    ],
    exercise: {
      title: "Buat elemen badge",
      prompt: "Buat fungsi <code>buatBadge(teks)</code> yang mengembalikan elemen <code>&lt;span&gt;</code> dengan class <code>\"badge\"</code> dan <code>textContent</code> berisi <code>teks</code>.",
      hint: "Gunakan document.createElement('span'), el.className = 'badge', dan el.textContent = teks.",
      starter: `function buatBadge(teks) {\n  \n}\n\nconsole.log(buatBadge("Baru").outerHTML);`,
      exportNames: ["buatBadge"],
      tests: [
        {
          desc: "Elemen <span> dengan class badge dan teks sesuai",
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
    title: "11. Error Handling (try / catch)",
    theory: `
      <h2>Gagal dengan Terkontrol</h2>
      <p>Tangani operasi yang berisiko gagal (seperti parsing JSON atau request jaringan) menggunakan <code>try / catch / finally</code>. Lempar error deskriptif dengan <code>throw new Error("pesan")</code> saat kontrak fungsi dilanggar.</p>
    `,
    examples: [
      {
        label: "Menangani error pembagian",
        code: `function bagi(a, b) {\n  if (b === 0) throw new Error("Pembagi tidak boleh 0");\n  return a / b;\n}\ntry {\n  console.log(bagi(10, 0));\n} catch (e) {\n  console.error(e.message);\n}`
      }
    ],
    exercise: {
      title: "Parse JSON aman",
      prompt: "Buat fungsi <code>parseAman(str)</code> yang mengembalikan hasil <code>JSON.parse(str)</code>, atau <code>null</code> jika JSON tidak valid.",
      hint: "Bungkus JSON.parse(str) di dalam blok try/catch.",
      starter: `function parseAman(str) {\n  \n}\n\nconsole.log(parseAman('{"ok":true}'), parseAman("bukan json"));`,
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
    title: "12. JSON & Web Storage",
    theory: `
      <h2>Serialisasi</h2>
      <p><code>localStorage</code> hanya menerima pasangan key-value bertipe string. Konversi objek/array ke string memakai <code>JSON.stringify()</code> dan kembalikan memakai <code>JSON.parse()</code>.</p>
      <p>Jangan simpan password atau token autentikasi sensitif di <code>localStorage</code>.</p>
    `,
    examples: [
      {
        label: "Serialize dan Deserialize",
        code: `const config = { tema: "gelap", bahasa: "id" };\nconst json = JSON.stringify(config);\nconsole.log(json);\nconsole.log(JSON.parse(json).bahasa);`
      }
    ],
    exercise: {
      title: "Gabung JSON objek",
      prompt: "Buat fungsi <code>tambahPropertiJson(jsonStr, key, val)</code> yang mem-parse <code>jsonStr</code>, menambahkan properti <code>key: val</code>, lalu mengembalikan string JSON baru.",
      hint: "Parse dulu, ubah obj[key] = val, lalu return JSON.stringify(obj).",
      starter: `function tambahPropertiJson(jsonStr, key, val) {\n  \n}\n\nconsole.log(tambahPropertiJson('{"a":1}', "b", 2));`,
      exportNames: ["tambahPropertiJson"],
      tests: [
        { desc: "Menambah properti dan mengembalikan string JSON", fn: (c) => c.tambahPropertiJson('{"a":1}', "b", 2) === '{"a":1,"b":2}' }
      ]
    }
  },

  // ================= LEVEL: MAHIR =================
  {
    id: "closure-scope",
    level: "Mahir",
    title: "13. Closure, Scope & Lexical Environment",
    theory: `
      <h2>Bagaimana Closure Bekerja</h2>
      <p>Closure terbentuk saat fungsi di dalam mempertahankan akses ke variabel di fungsi luar bahkan setelah fungsi luar selesai dieksekusi. Pola ini dipakai untuk menyembunyikan state (encapsulation) dan membuat factory function.</p>
    `,
    examples: [
      {
        label: "Counter privat dengan closure",
        code: `function buatCounter(awal = 0) {\n  let n = awal;\n  return {\n    naik: () => ++n,\n    nilai: () => n\n  };\n}\nconst c = buatCounter(10);\nconsole.log(c.naik(), c.naik(), c.nilai());`
      }
    ],
    exercise: {
      title: "Factory pengali",
      prompt: "Buat fungsi <code>buatPengali(faktor)</code> yang mengembalikan fungsi baru yang mengalikan argumennya dengan <code>faktor</code>.",
      hint: "Return (angka) => angka * faktor.",
      starter: `function buatPengali(faktor) {\n  \n}\n\nconst kali3 = buatPengali(3);\nconsole.log(kali3(5));`,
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
    title: "14. Promise, Async/Await & Event Loop",
    theory: `
      <h2>Eksekusi Asinkron</h2>
      <p>JavaScript mengeksekusi call stack secara sinkron, memproses microtask queue (callback <code>Promise</code>) terlebih dahulu, baru macrotask queue (<code>setTimeout</code>).</p>
      <p>Gunakan <code>Promise.all()</code> untuk menjalankan beberapa Promise independen secara paralel.</p>
    `,
    examples: [
      {
        label: "Promise.all paralel",
        code: `const ambil = (nama, ms) => new Promise((r) => setTimeout(() => r(nama), ms));\n\nasync function main() {\n  const hasil = await Promise.all([ambil("A", 50), ambil("B", 30)]);\n  console.log("Hasil paralel:", hasil);\n}\nmain();`
      }
    ],
    exercise: {
      title: "Ambil semua dengan Promise.all",
      prompt: "Buat fungsi async <code>jumlahPromise(p1, p2)</code> yang menunggu kedua Promise angka selesai dan mengembalikan hasil penjumlahannya.",
      hint: "Gunakan const [a, b] = await Promise.all([p1, p2]); return a + b;",
      starter: `async function jumlahPromise(p1, p2) {\n  \n}\n\njumlahPromise(Promise.resolve(10), Promise.resolve(15)).then(console.log);`,
      exportNames: ["jumlahPromise"],
      tests: [
        {
          desc: "Menjumlahkan hasil dua Promise",
          fn: async (c) => (await c.jumlahPromise(Promise.resolve(12), Promise.resolve(8))) === 20
        }
      ]
    }
  },
  {
    id: "oop-prototype",
    level: "Mahir",
    title: "15. OOP, Class & Private Fields",
    theory: `
      <h2>Enkapsulasi Modern</h2>
      <p>Di JavaScript modern, awalan tanda pagar (<code>#saldo</code>) menjadikan field benar-benar privat dan tidak bisa diakses langsung dari luar class.</p>
      <p>Pewarisan antar class menggunakan <code>extends</code> dan pemanggilan konstruktor induk melalui <code>super()</code>.</p>
    `,
    examples: [
      {
        label: "Private field #saldo",
        code: `class Dompet {\n  #saldo;\n  constructor(awal = 0) { this.#saldo = awal; }\n  setor(n) { this.#saldo += n; }\n  get saldo() { return this.#saldo; }\n}\nconst d = new Dompet(100);\nd.setor(50);\nconsole.log(d.saldo);`
      }
    ],
    exercise: {
      title: "Class BankAccount",
      prompt: "Buat class <code>BankAccount</code> dengan method <code>setor(n)</code>, <code>tarik(n)</code> (hanya mengurangi jika saldo cukup), dan getter <code>saldo</code>.",
      hint: "Simpan saldo pada properti #saldo dan cek if (n <= this.#saldo) di method tarik.",
      starter: `class BankAccount {\n  #saldo = 0;\n  constructor(awal = 0) {\n    this.#saldo = awal;\n  }\n  setor(n) {\n    \n  }\n  tarik(n) {\n    \n  }\n  get saldo() {\n    return this.#saldo;\n  }\n}\n\nconst acc = new BankAccount(100);\nacc.tarik(120);\nconsole.log(acc.saldo);`,
      exportNames: ["BankAccount"],
      tests: [
        {
          desc: "setor menambah saldo dan tarik menolak jika kurang",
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
    title: "16. Functional Programming & Memoization",
    theory: `
      <h2>Pure Function &amp; Cache</h2>
      <p>Pure function selalu memberi output sama untuk input yang sama tanpa efek samping. Karena sifat deterministik tersebut, hasilnya dapat di-cache menggunakan teknik <strong>memoization</strong> agar komputasi berat tidak dihitung ulang.</p>
    `,
    examples: [
      {
        label: "Memoize dengan Map",
        code: `function memoize(fn) {\n  const cache = new Map();\n  return (x) => {\n    if (cache.has(x)) return cache.get(x);\n    const res = fn(x);\n    cache.set(x, res);\n    return res;\n  };\n}\nconst lambat = memoize((n) => n * n);\nconsole.log(lambat(9), lambat(9));`
      }
    ],
    exercise: {
      title: "Fungsi compose dua fungsi",
      prompt: "Buat fungsi <code>compose(f, g)</code> yang mengembalikan fungsi baru <code>(x) => f(g(x))</code>.",
      hint: "Return (x) => f(g(x)).",
      starter: `function compose(f, g) {\n  \n}\n\nconst tambahSatu = (x) => x + 1;\nconst kaliDua = (x) => x * 2;\nconsole.log(compose(kaliDua, tambahSatu)(4));`,
      exportNames: ["compose"],
      tests: [
        {
          desc: "compose(kaliDua, tambahSatu)(4) === 10",
          fn: (c) => c.compose((x) => x * 2, (x) => x + 1)(4) === 10
        }
      ]
    }
  },
  {
    id: "performance-debounce",
    level: "Mahir",
    title: "17. Debounce & Optimasi Performa",
    theory: `
      <h2>Mengendalikan Frekuensi Event</h2>
      <p>Event seperti <code>input</code> atau <code>scroll</code> dapat terpicu puluhan kali per detik. <strong>Debounce</strong> menunda eksekusi fungsi sampai pengguna berhenti memicu event selama durasi <code>delay</code> ms.</p>
    `,
    examples: [
      {
        label: "Implementasi debounce",
        code: `function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}\nconst logCari = debounce((q) => console.log("Cari:", q), 100);\nlogCari("j");\nlogCari("js");`
      }
    ],
    exercise: {
      title: "Implementasi debounce",
      prompt: "Buat fungsi <code>debounce(fn, delay)</code> yang memanggil <code>fn</code> hanya sekali setelah <code>delay</code> ms sejak pemanggilan terakhir.",
      hint: "Simpan ID setTimeout di variabel closure, panggil clearTimeout sebelum menjadwalkan timer baru.",
      starter: `function debounce(fn, delay) {\n  \n}`,
      exportNames: ["debounce"],
      tests: [
        {
          desc: "debounce hanya mengeksekusi panggilan terakhir",
          fn: (c) =>
            new Promise((resolve) => {
              let count = 0;
              let last = "";
              const d = c.debounce((val) => {
                count++;
                last = val;
              }, 40);
              d("a");
              d("b");
              d("c");
              setTimeout(() => resolve(count === 1 && last === "c"), 90);
            })
        }
      ]
    }
  },
  {
    id: "algoritma-struktur-data",
    level: "Mahir",
    title: "18. Struktur Data (Map, Set) & Algoritma",
    theory: `
      <h2>Lookup O(1) dengan Map &amp; Set</h2>
      <p><code>Set</code> menyimpan nilai unik tanpa duplikasi. <code>Map</code> menyimpan pasangan key-value dengan key bertipe apa saja dan performa pencarian yang konsisten.</p>
      <p>Pola <code>Set</code> dan <code>Map</code> sering mengubah kompleksitas waktu dari <code>O(n²)</code> menjadi <code>O(n)</code>.</p>
    `,
    examples: [
      {
        label: "Hapus duplikat dengan Set",
        code: `const data = [1, 2, 2, 3, 4, 4, 5];\nconst unik = [...new Set(data)];\nconsole.log(unik);`
      }
    ],
    exercise: {
      title: "Masalah Two Sum (O(n))",
      prompt: "Buat fungsi <code>twoSum(nums, target)</code> yang mengembalikan array dua indeks <code>[i, j]</code> sedemikian hingga <code>nums[i] + nums[j] === target</code>. Gunakan <code>Map</code> agar waktu linear.",
      hint: "Simpan nilai yang sudah lewat ke Map (nilai -> indeks), lalu cek apakah (target - nums[i]) sudah ada.",
      starter: `function twoSum(nums, target) {\n  \n}\n\nconsole.log(twoSum([2, 7, 11, 15], 9));`,
      exportNames: ["twoSum"],
      tests: [
        { desc: "twoSum([2,7,11,15], 9) -> [0,1]", fn: (c) => JSON.stringify(c.twoSum([2, 7, 11, 15], 9)) === "[0,1]" },
        { desc: "twoSum([3,2,4], 6) -> [1,2]", fn: (c) => JSON.stringify(c.twoSum([3, 2, 4], 6)) === "[1,2]" }
      ]
    }
  }
];
