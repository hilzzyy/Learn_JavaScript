window.JS_MODULES = [
  // ================= LEVEL: DASAR (1–8) =================
  {
    id: "pengenalan-js",
    level: "Dasar",
    title: "1. Pengenalan & Output Console",
    theory: `
      <h2>Apa itu JavaScript?</h2>
      <p>JavaScript adalah bahasa pemrograman yang menghidupkan halaman web: menanggapi klik tombol, memvalidasi formulir, menampilkan data secara dinamis, hingga berjalan di server menggunakan <strong>Node.js</strong>.</p>
      <h2>Cara Menampilkan Output ke Console</h2>
      <p>Sebelum membuat program rumit, kamu perlu melihat apakah kodemu berjalan. Di JavaScript, perintah paling dasar adalah <code>console.log()</code>.</p>
      <div class="syntax-box">
        <strong>Bedah Sintaks:</strong>
        <pre><code>console.log("Halo, Dunia!");</code></pre>
        <ul>
          <li><code>console</code>: objek bawaan JavaScript untuk berinteraksi dengan panel konsol.</li>
          <li><code>.</code> (titik): penghubung untuk mengakses perintah di dalam <code>console</code>.</li>
          <li><code>log</code>: nama perintah untuk mencetak teks/nilai biasa.</li>
          <li><code>(...)</code>: kurung tempat kita memasukkan <strong>argumen</strong> (data yang ingin dicetak).</li>
          <li><code>"..."</code>: tanda kutip menandakan data berupa teks (<em>string</em>).</li>
          <li><code>;</code> (titik koma): penanda akhir satu instruksi.</li>
        </ul>
      </div>
      <h2>Jenis Output Console Lainnya</h2>
      <ul>
        <li><code>console.log(...)</code>: menampilkan informasi biasa.</li>
        <li><code>console.warn(...)</code>: menampilkan peringatan (biasanya berwarna kuning).</li>
        <li><code>console.error(...)</code>: menampilkan pesan kesalahan (berwarna merah).</li>
      </ul>
      <div class="warn-box"><strong>Kesalahan Umum:</strong> Lupa menutup tanda kutip atau menulis <code>Console.log</code> (huruf C besar). JavaScript bersifat <em>case-sensitive</em> (huruf besar dan kecil dibedakan).</div>
    `,
    examples: [
      {
        label: "Mencetak teks & angka",
        code: `console.log("Halo, JavaScript!");\nconsole.log(2026);\nconsole.log(10 + 5);`
      },
      {
        label: "Mencetak banyak nilai sekaligus",
        code: `console.log("Nama:", "Raka");\nconsole.log("Hasil:", 4 * 3, "buah");`
      },
      {
        label: "Log, Warn, dan Error",
        code: `console.log("Ini pesan normal");\nconsole.warn("Ini pesan peringatan");\nconsole.error("Ini contoh pesan error");`
      }
    ],
    exercise: {
      title: "Cetak teks pertamamu",
      prompt: "Gunakan <code>console.log()</code> untuk mencetak teks tepat <code>Halo, Dunia!</code> ke console.",
      hint: "Tulis: console.log(\"Halo, Dunia!\");",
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
      <h2>Apa itu Variabel?</h2>
      <p>Variabel adalah <strong>wadah berlabel</strong> untuk menyimpan data di memori agar bisa dipakai ulang. Di JavaScript modern, gunakan <code>const</code> atau <code>let</code>.</p>
      <div class="syntax-box">
        <strong>Bedah Sintaks:</strong>
        <pre><code>const nama = "Raka";
let umur = 21;</code></pre>
        <ul>
          <li><code>const</code>: untuk nilai yang <strong>tidak boleh diisi ulang</strong> (<em>constant</em>). Gunakan sebagai pilihan utama.</li>
          <li><code>let</code>: untuk nilai yang <strong>bisa berubah</strong> nanti (misalnya skor game atau hitungan).</li>
          <li><code>nama</code> / <code>umur</code>: nama variabel (gunakan gaya <em>camelCase</em>, tanpa spasi, tidak boleh diawali angka).</li>
          <li><code>=</code>: operator <strong>assignment</strong> (mengisi nilai kanan ke variabel kiri), bukan "sama dengan" matematika.</li>
        </ul>
      </div>
      <h2>Tipe Data Primitif Utama</h2>
      <ul>
        <li><code>string</code>: teks di dalam kutip <code>"..."</code>, <code>'...'</code>, atau backtick <code>\`...\`</code>.</li>
        <li><code>number</code>: angka bulat (<code>22</code>) maupun desimal (<code>3.14</code>).</li>
        <li><code>boolean</code>: hanya dua nilai: <code>true</code> (benar) atau <code>false</code> (salah).</li>
        <li><code>null</code>: sengaja dikosongkan oleh programmer.</li>
        <li><code>undefined</code>: variabel sudah dibuat, tetapi belum diberi nilai.</li>
      </ul>
      <div class="tip-box"><strong>Tip:</strong> Gunakan operator <code>typeof namaVariabel</code> untuk mengecek tipe data sebuah nilai.</div>
    `,
    examples: [
      {
        label: "const vs let",
        code: `const negara = "Indonesia";\nlet skor = 10;\nskor = 25;\nconsole.log(negara, skor);`
      },
      {
        label: "Mengecek tipe data dengan typeof",
        code: `const nama = "Sinta";\nconst umur = 20;\nconst aktif = true;\nconsole.log(typeof nama, typeof umur, typeof aktif);`
      },
      {
        label: "null vs undefined",
        code: `let belumDiisi;\nconst sengajaKosong = null;\nconsole.log("belumDiisi:", belumDiisi);\nconsole.log("sengajaKosong:", sengajaKosong);`
      }
    ],
    exercise: {
      title: "Buat variabel profil",
      prompt: "Buat variabel <code>nama</code> bernilai <code>\"Raka\"</code> (string), <code>umur</code> bernilai <code>22</code> (number), dan <code>aktif</code> bernilai <code>true</code> (boolean). Cetak ketiganya dengan <code>console.log()</code>.",
      hint: "const nama = \"Raka\";\nconst umur = 22;\nconst aktif = true;\nconsole.log(nama, umur, aktif);",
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
      <h2>Mengapa Tipe Data Perlu Dikonversi?</h2>
      <p>Saat kamu menjumlahkan <code>"10" + 5</code>, JavaScript menganggapnya sebagai penggabungan teks sehingga hasilnya <code>"105"</code>, bukan <code>15</code>! Karena itu kita perlu mengonversi tipe data secara <strong>eksplisit</strong>.</p>
      <div class="syntax-box">
        <strong>Sintaks Konversi Eksplisit:</strong>
        <ul>
          <li><code>Number("42")</code> → mengubah teks menjadi angka <code>42</code>.</li>
          <li><code>String(42)</code> → mengubah angka menjadi teks <code>"42"</code>.</li>
          <li><code>Boolean(nilai)</code> → mengubah nilai menjadi <code>true</code> atau <code>false</code>.</li>
        </ul>
      </div>
      <h2>Nilai Truthy &amp; Falsy</h2>
      <p>Di JavaScript, hanya ada <strong>6 nilai falsy</strong> (dianggap <code>false</code> saat dikonversi ke boolean): <code>false</code>, <code>0</code>, <code>""</code> (string kosong), <code>null</code>, <code>undefined</code>, dan <code>NaN</code>. Selain 6 itu, semuanya dianggap <em>truthy</em>.</p>
      <div class="warn-box"><strong>Hati-hati NaN:</strong> <code>Number("halo")</code> menghasilkan <code>NaN</code> (<em>Not a Number</em>) karena teks "halo" bukan angka yang valid.</div>
    `,
    examples: [
      {
        label: "Masalah string + number vs Number()",
        code: `console.log("Tanpa konversi:", "12" + "8");\nconsole.log("Dengan Number():", Number("12") + Number("8"));`
      },
      {
        label: "Konversi ke String dan NaN",
        code: `const lebar = 120;\nconsole.log(String(lebar) + "px");\nconsole.log("Bukan angka:", Number("abc"));`
      },
      {
        label: "Cek Truthy dan Falsy",
        code: `console.log("0:", Boolean(0));\nconsole.log("string kosong:", Boolean(""));\nconsole.log("teks:", Boolean("JS"));\nconsole.log("angka 1:", Boolean(1));`
      }
    ],
    exercise: {
      title: "Ubah teks menjadi angka lalu jumlahkan",
      prompt: "Buat variabel <code>a = \"12\"</code> dan <code>b = \"8\"</code>. Ubah keduanya menjadi <code>number</code> lalu simpan hasil penjumlahannya ke variabel <code>hasil</code> (harus bernilai <code>20</code>).",
      hint: "const hasil = Number(a) + Number(b);",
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
      <h2>Operator Aritmatika &amp; Perbandingan</h2>
      <p>Untuk berhitung gunakan <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, dan <code>%</code> (sisa bagi/modulo). Untuk membandingkan nilai, selalu utamakan perbandingan ketat:</p>
      <div class="syntax-box">
        <strong>Perbandingan Ketat vs Longgar:</strong>
        <ul>
          <li><code>===</code> (sama nilai <strong>dan</strong> tipe data) → <code>5 === "5"</code> adalah <code>false</code>.</li>
          <li><code>!==</code> (tidak sama nilai atau tipe data).</li>
          <li><code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code> untuk membandingkan besar angka.</li>
        </ul>
      </div>
      <h2>Operator Logika &amp; Nullish Coalescing</h2>
      <ul>
        <li><code>&&</code> (AND): bernilai <code>true</code> hanya jika <strong>keduanya benar</strong>.</li>
        <li><code>||</code> (OR): bernilai <code>true</code> jika <strong>salah satu benar</strong>.</li>
        <li><code>!</code> (NOT): membalik nilai boolean (<code>!true</code> menjadi <code>false</code>).</li>
        <li><code>??</code> (Nullish Coalescing): memberi nilai cadangan <strong>hanya jika</strong> sisi kiri <code>null</code> atau <code>undefined</code>.</li>
      </ul>
    `,
    examples: [
      {
        label: "Aritmatika & Modulo (%)",
        code: `console.log("10 + 3 =", 10 + 3);\nconsole.log("10 % 3 =", 10 % 3);\nconsole.log("2 pangkat 4 =", 2 ** 4);`
      },
      {
        label: "Strict Equality (===)",
        code: `console.log("5 == '5':", 5 == "5");\nconsole.log("5 === '5':", 5 === "5");\nconsole.log("5 !== '5':", 5 !== "5");`
      },
      {
        label: "Logika &&, ||, !, ??",
        code: `console.log(true && false);\nconsole.log(true || false);\nconsole.log(0 || 100);\nconsole.log(0 ?? 100);\nconsole.log(null ?? "Default");`
      }
    ],
    exercise: {
      title: "Cek syarat kelulusan",
      prompt: "Buat variabel <code>nilai = 80</code> dan <code>absen = 2</code>. Isi variabel <code>lulus</code> dengan ekspresi logika: bernilai <code>true</code> jika <code>nilai &gt;= 75</code> <strong>dan</strong> <code>absen &lt;= 3</code>.",
      hint: "const lulus = nilai >= 75 && absen <= 3;",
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
      <h2>Membuat Program Bisa Mengambil Keputusan</h2>
      <p>Percabangan memilih blok kode mana yang dijalankan berdasarkan suatu kondisi boolean.</p>
      <div class="syntax-box">
        <strong>Bedah Sintaks if / else if / else:</strong>
        <pre><code>if (kondisi1) {
  // jalan jika kondisi1 benar
} else if (kondisi2) {
  // jalan jika kondisi1 salah & kondisi2 benar
} else {
  // jalan jika semua kondisi di atas salah
}</code></pre>
      </div>
      <h2>Alternatif: switch dan Ternary</h2>
      <ul>
        <li><code>switch (nilai)</code>: rapi untuk mencocokkan satu variabel dengan banyak pilihan pasti (jangan lupa <code>break;</code>).</li>
        <li><code>kondisi ? hasilBenar : hasilSalah</code>: versi ringkas satu baris dari <code>if/else</code>.</li>
      </ul>
    `,
    examples: [
      {
        label: "if / else if / else",
        code: `const jam = 14;\nif (jam < 12) {\n  console.log("Selamat pagi");\n} else if (jam < 18) {\n  console.log("Selamat siang");\n} else {\n  console.log("Selamat malam");\n}`
      },
      {
        label: "switch dengan break",
        code: `const hari = "Senin";\nswitch (hari) {\n  case "Senin": console.log("Awal minggu"); break;\n  case "Jumat": console.log("Menjelang akhir pekan"); break;\n  default: console.log("Hari biasa");\n}`
      },
      {
        label: "Ternary Operator",
        code: `const umur = 19;\nconst status = umur >= 17 ? "Boleh bikin SIM" : "Belum cukup umur";\nconsole.log(status);`
      }
    ],
    exercise: {
      title: "Tentukan grade nilai",
      prompt: "Buat variabel <code>skor = 88</code> dan <code>let grade = \"\"</code>. Gunakan <code>if / else if / else</code> untuk mengisi <code>grade</code>: &ge;85 = <code>\"A\"</code>, &ge;70 = <code>\"B\"</code>, &ge;55 = <code>\"C\"</code>, selainnya = <code>\"D\"</code>.",
      hint: "if (skor >= 85) { grade = \"A\"; } else if (skor >= 70) { ... }",
      exportNames: ["grade"],
      tests: [
        { desc: "Untuk skor 88, grade === 'A'", fn: (c) => c.grade === "A" }
      ]
    }
  },
  {
    id: "perulangan",
    level: "Dasar",
    title: "6. Perulangan (for / while / for...of)",
    theory: `
      <h2>Mengulang Instruksi Tanpa Copy-Paste</h2>
      <p>Gunakan perulangan saat ingin menjalankan blok kode berkali-kali.</p>
      <div class="syntax-box">
        <strong>Bedah Sintaks for loop:</strong>
        <pre><code>for (let i = 1; i <= 5; i++) {
  console.log(i);
}</code></pre>
        <ul>
          <li><strong>Bagian 1 (<code>let i = 1</code>)</strong>: nilai awal penghitung.</li>
          <li><strong>Bagian 2 (<code>i <= 5</code>)</strong>: syarat lanjut; selama benar, loop berjalan.</li>
          <li><strong>Bagian 3 (<code>i++</code>)</strong>: pembaruan tiap selesai 1 putaran (<code>i = i + 1</code>).</li>
        </ul>
      </div>
      <ul>
        <li><code>while (kondisi)</code>: terus mengulang selama kondisi benar.</li>
        <li><code>for (const item of daftar)</code>: cara paling bersih membaca isi array.</li>
      </ul>
      <div class="warn-box"><strong>Hati-hati Infinite Loop:</strong> Pastikan syarat pada <code>for</code> atau <code>while</code> suatu saat bernilai <code>false</code> agar browser tidak hang.</div>
    `,
    examples: [
      {
        label: "for loop hitung mundur & maju",
        code: `for (let i = 1; i <= 5; i++) {\n  console.log("Putaran ke-" + i);\n}`
      },
      {
        label: "while loop",
        code: `let hitungan = 3;\nwhile (hitungan > 0) {\n  console.log("Mulai dalam", hitungan);\n  hitungan--;\n}\nconsole.log("Gas!");`
      },
      {
        label: "for...of membaca daftar",
        code: `const buah = ["Apel", "Mangga", "Jeruk"];\nfor (const item of buah) {\n  console.log("Buah:", item);\n}`
      }
    ],
    exercise: {
      title: "Jumlahkan angka 1 sampai 10",
      prompt: "Buat <code>let total = 0</code> lalu gunakan perulangan <code>for</code> untuk menjumlahkan angka dari <code>1</code> sampai <code>10</code> ke dalam <code>total</code> (hasil akhir harus <code>55</code>).",
      hint: "for (let i = 1; i <= 10; i++) { total += i; }",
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
      <h2>Membungkus Logika Agar Bisa Dipakai Ulang</h2>
      <p>Fungsi adalah mesin kecil: menerima <strong>input (parameter)</strong>, memprosesnya, lalu mengembalikan <strong>output (<code>return</code>)</strong>.</p>
      <div class="syntax-box">
        <strong>Bedah Sintaks:</strong>
        <pre><code>function tambah(a, b = 0) {
  return a + b;
}</code></pre>
        <ul>
          <li><code>function</code>: kata kunci deklarasi fungsi.</li>
          <li><code>a, b = 0</code>: parameter. <code>= 0</code> adalah <em>default parameter</em> jika argumen <code>b</code> tidak dikirim.</li>
          <li><code>return</code>: mengirim hasil kembali ke pemanggil dan menghentikan fungsi.</li>
        </ul>
      </div>
      <p><strong>Arrow function</strong> <code>const kuadrat = (x) =&gt; x * x;</code> adalah penulisan lebih ringkas yang sangat populer di JavaScript modern.</p>
    `,
    examples: [
      {
        label: "Function declaration",
        code: `function sapa(nama) {\n  return "Halo, " + nama + "!";\n}\nconsole.log(sapa("Dina"));\nconsole.log(sapa("Budi"));`
      },
      {
        label: "Default parameter",
        code: `function tambah(a, b = 10) {\n  return a + b;\n}\nconsole.log(tambah(5));\nconsole.log(tambah(5, 3));`
      },
      {
        label: "Arrow function",
        code: `const kuadrat = (x) => x * x;\nconst kali = (a, b) => {\n  return a * b;\n};\nconsole.log(kuadrat(6), kali(4, 7));`
      }
    ],
    exercise: {
      title: "Hitung luas persegi panjang",
      prompt: "Buat fungsi <code>luas(p, l = p)</code> yang mengembalikan <code>p * l</code>.",
      hint: "const luas = (p, l = p) => p * l;",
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
      <h2>Menyimpan Banyak Data dalam Satu Variabel</h2>
      <p>Array ditulis dengan kurung siku <code>[...]</code>. Posisi setiap elemen disebut <strong>indeks</strong> dan selalu dimulai dari <code>0</code>.</p>
      <div class="syntax-box">
        <strong>Method Dasar Array:</strong>
        <ul>
          <li><code>arr.push(x)</code>: tambah elemen di belakang.</li>
          <li><code>arr.pop()</code>: hapus &amp; ambil elemen terakhir.</li>
          <li><code>arr.includes(x)</code>: cek apakah nilai ada di array (<code>true/false</code>).</li>
          <li><code>arr.length</code>: jumlah elemen di dalam array.</li>
        </ul>
      </div>
    `,
    examples: [
      {
        label: "Akses indeks & length",
        code: `const warna = ["merah", "hijau", "biru"];\nconsole.log("Pertama:", warna[0]);\nconsole.log("Terakhir:", warna[warna.length - 1]);\nconsole.log("Jumlah:", warna.length);`
      },
      {
        label: "push() dan pop()",
        code: `const tugas = ["Belajar"];\ntugas.push("Latihan");\ntugas.push("Review");\nconsole.log("Daftar:", tugas);\nconsole.log("Dihapus:", tugas.pop());\nconsole.log("Sisa:", tugas);`
      },
      {
        label: "includes() dan indexOf()",
        code: `const menu = ["Kopi", "Teh", "Matcha"];\nconsole.log("Ada Teh?", menu.includes("Teh"));\nconsole.log("Indeks Matcha:", menu.indexOf("Matcha"));`
      }
    ],
    exercise: {
      title: "Ambil elemen terakhir",
      prompt: "Buat fungsi <code>elemenTerakhir(arr)</code> yang mengembalikan elemen terakhir dari array <code>arr</code>, atau <code>null</code> jika array kosong.",
      hint: "if (arr.length === 0) return null; return arr[arr.length - 1];",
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
      <h2>Mengolah Array Secara Bersih &amp; Modern</h2>
      <p>Method higher-order menerima <strong>callback function</strong> dan tidak mengubah array asli (<em>immutable</em>):</p>
      <ul>
        <li><code>map(fn)</code>: mengubah tiap elemen menjadi array baru dengan panjang yang sama.</li>
        <li><code>filter(fn)</code>: menyaring hanya elemen yang mengembalikan <code>true</code>.</li>
        <li><code>reduce((acc, cur) =&gt; ..., awal)</code>: meringkas seluruh array menjadi satu nilai akhir (misal total).</li>
      </ul>
      <div class="tip-box"><strong>Chaining:</strong> Karena <code>map</code> dan <code>filter</code> mengembalikan array baru, kamu bisa merangkainya dengan titik: <code>arr.filter(...).map(...)</code>.</div>
    `,
    examples: [
      {
        label: "map(): mengubah nilai",
        code: `const angka = [1, 2, 3, 4];\nconst kaliSepuluh = angka.map(n => n * 10);\nconsole.log("Asli:", angka);\nconsole.log("Baru:", kaliSepuluh);`
      },
      {
        label: "filter(): menyaring nilai",
        code: `const nilai = [55, 80, 92, 60, 77];\nconst lulus = nilai.filter(n => n >= 75);\nconsole.log("Lulus:", lulus);`
      },
      {
        label: "reduce() + chaining",
        code: `const angka = [1, 2, 3, 4, 5, 6];\nconst total = angka.filter(n => n % 2 === 0).reduce((a, b) => a + b, 0);\nconsole.log("Total genap:", total);`
      }
    ],
    exercise: {
      title: "Genap kali dua",
      prompt: "Buat fungsi <code>genapKaliDua(arr)</code> yang menyaring angka genap dari <code>arr</code> lalu mengalikannya dengan 2.",
      hint: "return arr.filter(n => n % 2 === 0).map(n => n * 2);",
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
      <h2>Menyimpan Data Berbentuk Pasangan Key-Value</h2>
      <p>Objek ditulis dengan kurung kurawal <code>{ key: value }</code>. Untuk mengambil properti dengan ringkas gunakan <strong>destructuring</strong>: <code>const { nama } = user</code>.</p>
      <div class="syntax-box">
        <strong>Spread Operator (<code>...</code>):</strong>
        <pre><code>const baru = { ...lama, role: "admin" };</code></pre>
        <p>Spread menyalin semua properti objek <code>lama</code> ke objek baru, lalu menimpa <code>role</code> tanpa merusak objek asli.</p>
      </div>
    `,
    examples: [
      {
        label: "Akses properti objek",
        code: `const produk = { nama: "Keyboard", harga: 450000 };\nconsole.log(produk.nama, produk["harga"]);`
      },
      {
        label: "Destructuring",
        code: `const user = { nama: "Dina", kota: "Bandung" };\nconst { nama, kota } = user;\nconsole.log(nama + " dari " + kota);`
      },
      {
        label: "Spread tanpa mutasi",
        code: `const user = { nama: "Dina", role: "viewer" };\nconst admin = { ...user, role: "admin" };\nconsole.log("Asli:", user.role, "| Baru:", admin.role);`
      }
    ],
    exercise: {
      title: "Update role tanpa mutasi",
      prompt: "Buat fungsi <code>ubahRole(user, roleBaru)</code> yang mengembalikan objek baru dengan properti sama tetapi <code>role</code> diubah menjadi <code>roleBaru</code>.",
      hint: "return { ...user, role: roleBaru };",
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
      <h2>Membaca Properti Bersarang dengan Aman</h2>
      <p>Jika kamu menulis <code>user.alamat.kota</code> padahal <code>alamat</code> bernilai <code>undefined</code>, program akan crash. Operator <strong>optional chaining</strong> <code>?.</code> berhenti dengan aman dan mengembalikan <code>undefined</code>.</p>
      <p>Gabungkan dengan <code>??</code> (nullish coalescing) untuk memberi nilai default yang bersih.</p>
      <div class="syntax-box">
        <strong>Rest Parameter (<code>...args</code>):</strong>
        <p>Di dalam definisi fungsi, <code>...angka</code> mengumpulkan sisa argumen menjadi satu array.</p>
      </div>
    `,
    examples: [
      {
        label: "Optional chaining ?.",
        code: `const u1 = { alamat: { kota: "Bali" } };\nconst u2 = {};\nconsole.log(u1?.alamat?.kota);\nconsole.log(u2?.alamat?.kota);`
      },
      {
        label: "Kombinasi ?. dan ??",
        code: `const u = { alamat: null };\nconsole.log(u?.alamat?.kota ?? "Tidak diketahui");`
      },
      {
        label: "Rest parameter ...angka",
        code: `function total(...angka) {\n  return angka.reduce((a, b) => a + b, 0);\n}\nconsole.log(total(2, 4, 6, 8));`
      }
    ],
    exercise: {
      title: "Ambil kota dengan aman",
      prompt: "Buat fungsi <code>ambilKota(user)</code> yang mengembalikan <code>user.alamat.kota</code> jika ada, atau <code>\"Tidak diketahui\"</code> jika null/undefined.",
      hint: "return user?.alamat?.kota ?? \"Tidak diketahui\";",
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
      <h2>Operasi Teks, Angka &amp; Tanggal Bawaan</h2>
      <p>JavaScript menyediakan banyak method siap pakai:</p>
      <ul>
        <li><strong>String</strong>: <code>trim()</code>, <code>toLowerCase()</code>, <code>toUpperCase()</code>, <code>replace()</code>, <code>split()</code>.</li>
        <li><strong>Math</strong>: <code>Math.round()</code>, <code>Math.floor()</code>, <code>Math.ceil()</code>, <code>Math.max()</code>.</li>
        <li><strong>Date</strong>: <code>new Date().getFullYear()</code> (catatan: indeks bulan dimulai dari 0 = Januari).</li>
      </ul>
    `,
    examples: [
      {
        label: "Manipulasi String & Slug",
        code: `const judul = "  Belajar JS Modern  ";\nconst slug = judul.trim().toLowerCase().replace(/\\s+/g, "-");\nconsole.log(slug);`
      },
      {
        label: "Objek Math",
        code: `console.log("floor 4.9:", Math.floor(4.9));\nconsole.log("ceil 4.1:", Math.ceil(4.1));\nconsole.log("max:", Math.max(10, 42, 7));`
      },
      {
        label: "Objek Date",
        code: `const skrg = new Date();\nconsole.log("Tahun:", skrg.getFullYear());\nconsole.log("Bulan (1-12):", skrg.getMonth() + 1);`
      }
    ],
    exercise: {
      title: "Buat slug URL",
      prompt: "Buat fungsi <code>buatSlug(judul)</code> yang menghapus spasi pinggir, mengubah ke huruf kecil, dan mengganti spasi menjadi <code>-</code>.",
      hint: "return judul.trim().toLowerCase().replace(/\\s+/g, '-');",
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
      <p>Regex ditulis di antara dua garis miring <code>/pola/</code>. Sangat berguna untuk validasi format seperti email, nomor telepon, atau password.</p>
      <div class="syntax-box">
        <strong>Simbol Regex Paling Sering Dipakai:</strong>
        <ul>
          <li><code>^</code> awal teks, <code>$</code> akhir teks.</li>
          <li><code>\\d</code> angka (0–9), <code>\\s</code> spasi.</li>
          <li><code>+</code> minimal satu kali atau lebih.</li>
          <li><code>\\.</code> karakter titik asli (harus di-escape dengan backslash).</li>
        </ul>
      </div>
    `,
    examples: [
      {
        label: "Cek hanya angka dengan test()",
        code: `const hanyaAngka = /^\\d+$/;\nconsole.log("12345:", hanyaAngka.test("12345"));\nconsole.log("12a45:", hanyaAngka.test("12a45"));`
      },
      {
        label: "Replace global dengan flag /g",
        code: `const teks = "apel, jeruk,   mangga";\nconsole.log(teks.replace(/\\s+/g, " "));`
      },
      {
        label: "Mencari semua angka dengan match()",
        code: `const str = "Harga 15000 dan ongkir 5000";\nconsole.log(str.match(/\\d+/g));`
      }
    ],
    exercise: {
      title: "Validasi email sederhana",
      prompt: "Buat fungsi <code>isEmailValid(str)</code> yang mengembalikan <code>true</code> jika string memiliki format dasar <code>teks@domain.ekstensi</code>.",
      hint: "return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(str);",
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
      <h2>Mengubah Halaman Web dengan JavaScript</h2>
      <p><strong>DOM (Document Object Model)</strong> merepresentasikan HTML sebagai pohon objek yang bisa dibuat, diubah, dan diberi event oleh JavaScript.</p>
      <div class="tip-box"><strong>Keamanan:</strong> Selalu gunakan <code>element.textContent</code> untuk teks dinamis (bukan <code>innerHTML</code>) agar aman dari celah XSS.</div>
    `,
    examples: [
      {
        label: "createElement & className",
        code: `const btn = document.createElement("button");\nbtn.textContent = "Klik Saya";\nbtn.className = "tombol-utama";\nconsole.log(btn.outerHTML);`
      },
      {
        label: "Menambah atribut dengan setAttribute",
        code: `const link = document.createElement("a");\nlink.textContent = "Beranda";\nlink.setAttribute("href", "/");\nconsole.log(link.outerHTML);`
      },
      {
        label: "Menggabungkan elemen anak",
        code: `const card = document.createElement("div");\nconst judul = document.createElement("h3");\njudul.textContent = "Halo DOM";\ncard.appendChild(judul);\nconsole.log(card.outerHTML);`
      }
    ],
    exercise: {
      title: "Buat elemen badge",
      prompt: "Buat fungsi <code>buatBadge(teks)</code> yang mengembalikan elemen <code>&lt;span&gt;</code> dengan class <code>\"badge\"</code> dan <code>textContent</code> berisi <code>teks</code>.",
      hint: "const el = document.createElement('span'); el.className = 'badge'; el.textContent = teks; return el;",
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
      <h2>Menangani Kesalahan Tanpa Membuat Aplikasi Crash</h2>
      <p>Blok <code>try</code> berisi kode yang berpotensi gagal. Jika terjadi error, eksekusi langsung melompat ke blok <code>catch (err)</code>. Blok <code>finally</code> selalu dijalankan baik sukses maupun gagal.</p>
    `,
    examples: [
      {
        label: "Menangkap error dengan try/catch",
        code: `try {\n  JSON.parse("{rusak");\n} catch (err) {\n  console.log("Tertangkap:", err.name);\n}`
      },
      {
        label: "Melempar error dengan throw",
        code: `function bagi(a, b) {\n  if (b === 0) throw new Error("Tidak bisa bagi nol");\n  return a / b;\n}\ntry {\n  console.log(bagi(10, 0));\n} catch (e) {\n  console.error(e.message);\n}`
      },
      {
        label: "Blok finally",
        code: `try {\n  console.log("Proses dimulai");\n} finally {\n  console.log("Selalu dijalankan!");\n}`
      }
    ],
    exercise: {
      title: "Parse JSON aman",
      prompt: "Buat fungsi <code>parseAman(str)</code> yang mengembalikan hasil <code>JSON.parse(str)</code>, atau <code>null</code> jika gagal.",
      hint: "try { return JSON.parse(str); } catch { return null; }",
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
      <h2>Mengubah Objek Menjadi Teks untuk Disimpan/Dikirim</h2>
      <p><code>localStorage</code> dan API web hanya berkomunikasi menggunakan teks (string). Gunakan <code>JSON.stringify(obj)</code> untuk mengubah objek menjadi string JSON, dan <code>JSON.parse(str)</code> untuk mengembalikannya menjadi objek.</p>
    `,
    examples: [
      {
        label: "JSON.stringify()",
        code: `const user = { nama: "Raka", level: 2 };\nconst jsonStr = JSON.stringify(user);\nconsole.log(typeof jsonStr, jsonStr);`
      },
      {
        label: "JSON.parse()",
        code: `const teks = '{"tema":"gelap","font":16}';\nconst cfg = JSON.parse(teks);\nconsole.log("Tema:", cfg.tema);`
      },
      {
        label: "Round-trip edit properti",
        code: `const obj = JSON.parse('{"a":1}');\nobj.b = 2;\nconsole.log(JSON.stringify(obj));`
      }
    ],
    exercise: {
      title: "Tambah properti JSON",
      prompt: "Buat fungsi <code>tambahPropertiJson(jsonStr, key, val)</code> yang mem-parse string JSON, menambahkan <code>key: val</code>, lalu mengembalikan string JSON baru.",
      hint: "const obj = JSON.parse(jsonStr); obj[key] = val; return JSON.stringify(obj);",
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
      <h2>Fungsi yang Mengingat Asalnya</h2>
      <p><strong>Closure</strong> terjadi saat fungsi di dalam tetap mengingat variabel dari fungsi luar meskipun fungsi luar sudah selesai dieksekusi. Ini teknik utama untuk membuat <em>private state</em> tanpa class.</p>
    `,
    examples: [
      {
        label: "Counter privat",
        code: `function buatCounter(n = 0) {\n  return { naik: () => ++n, nilai: () => n };\n}\nconst c = buatCounter(5);\nconsole.log(c.naik(), c.naik(), c.nilai());`
      },
      {
        label: "Factory fungsi sapaan",
        code: `function buatSapaan(awalan) {\n  return (nama) => awalan + ", " + nama + "!";\n}\nconst pagi = buatSapaan("Selamat pagi");\nconsole.log(pagi("Raka"));`
      },
      {
        label: "Dua instance terpisah",
        code: `function buatAdder(x) { return (y) => x + y; }\nconst tambah5 = buatAdder(5);\nconst tambah10 = buatAdder(10);\nconsole.log(tambah5(2), tambah10(2));`
      }
    ],
    exercise: {
      title: "Factory pengali",
      prompt: "Buat fungsi <code>buatPengali(faktor)</code> yang mengembalikan fungsi baru yang mengalikan argumennya dengan <code>faktor</code>.",
      hint: "return (angka) => angka * faktor;",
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
      <h2>Menulis Kode Asinkron Terlihat Sinkron</h2>
      <p><code>Promise</code> mewakili nilai yang akan tersedia nanti (sukses/<code>resolve</code> atau gagal/<code>reject</code>). Dengan <code>async / await</code>, kamu bisa menunggu Promise selesai tanpa callback bertumpuk. Gunakan <code>Promise.all()</code> untuk menjalankan tugas paralel.</p>
    `,
    examples: [
      {
        label: "Promise dasar",
        code: `Promise.resolve("Data siap!").then(d => console.log(d));`
      },
      {
        label: "async / await",
        code: `async function ambil() {\n  const nilai = await Promise.resolve(42);\n  console.log("Hasil:", nilai);\n}\nambil();`
      },
      {
        label: "Promise.all paralel",
        code: `async function main() {\n  const [a, b] = await Promise.all([Promise.resolve(10), Promise.resolve(20)]);\n  console.log("Total:", a + b);\n}\nmain();`
      }
    ],
    exercise: {
      title: "Jumlahkan dua Promise",
      prompt: "Buat fungsi async <code>jumlahPromise(p1, p2)</code> yang menunggu kedua Promise selesai dan mengembalikan hasil penjumlahannya.",
      hint: "const [a, b] = await Promise.all([p1, p2]); return a + b;",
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
      <h2>Membangun Request HTTP yang Aman</h2>
      <p>Gunakan <code>URLSearchParams</code> untuk membentuk query string URL secara aman (menghindari bug spasi atau karakter khusus). Gunakan <code>AbortController</code> untuk membatalkan request yang terlalu lama, dan selalu cek <code>res.ok</code> sebelum <code>res.json()</code>.</p>
    `,
    examples: [
      {
        label: "URLSearchParams",
        code: `const qs = new URLSearchParams({ q: "belajar js", page: 2 }).toString();\nconsole.log("/search?" + qs);`
      },
      {
        label: "AbortController signal",
        code: `const ctrl = new AbortController();\nconsole.log("Awal:", ctrl.signal.aborted);\nctrl.abort();\nconsole.log("Setelah abort:", ctrl.signal.aborted);`
      },
      {
        label: "Objek URL lengkap",
        code: `const url = new URL("https://example.com/api");\nurl.searchParams.set("sort", "asc");\nconsole.log(url.toString());`
      }
    ],
    exercise: {
      title: "Bangun URL Query",
      prompt: "Buat fungsi <code>bangunUrl(base, params)</code> yang menggabungkan URL dasar dengan objek query string menggunakan <code>URLSearchParams</code>.",
      hint: "const qs = new URLSearchParams(params).toString(); return qs ? `${base}?${qs}` : base;",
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
      <h2>Enkapsulasi Data dengan Class Modern</h2>
      <p><code>class</code> adalah cetak biru (<em>blueprint</em>) untuk membuat objek. Properti yang diawali <code>#</code> bersifat benar-benar privat dan hanya dapat diakses dari dalam class tersebut.</p>
    `,
    examples: [
      {
        label: "Class dasar & constructor",
        code: `class Kucing {\n  constructor(nama) { this.nama = nama; }\n  suara() { return this.nama + ": Meong!"; }\n}\nconsole.log(new Kucing("Milo").suara());`
      },
      {
        label: "Private field #saldo",
        code: `class Dompet {\n  #saldo = 0;\n  setor(n) { this.#saldo += n; }\n  get saldo() { return this.#saldo; }\n}\nconst d = new Dompet();\nd.setor(50);\nconsole.log(d.saldo);`
      },
      {
        label: "Pewarisan extends & super",
        code: `class Hewan { constructor(n) { this.n = n; } }\nclass Anjing extends Hewan {\n  constructor(n) { super(n); }\n}\nconsole.log(new Anjing("Buddy").n);`
      }
    ],
    exercise: {
      title: "Class BankAccount",
      prompt: "Buat class <code>BankAccount</code> dengan private field <code>#saldo</code>, constructor <code>(awal = 0)</code>, method <code>setor(n)</code>, <code>tarik(n)</code> (hanya jika saldo cukup), dan getter <code>saldo</code>.",
      hint: "tarik(n) { if (n <= this.#saldo) this.#saldo -= n; }",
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
      <h2>Pure Function, Composition &amp; Caching</h2>
      <p><strong>Pure function</strong> tidak bergantung pada state luar dan tidak mengubah data input. Sifat ini memungkinkan teknik <strong>memoization</strong> (menyimpan hasil perhitungan ke <code>Map</code>) dan <strong>composition</strong> (menggabungkan dua fungsi kecil menjadi satu).</p>
    `,
    examples: [
      {
        label: "Function composition",
        code: `const compose = (f, g) => (x) => f(g(x));\nconst kali2 = x => x * 2;\nconst tambah1 = x => x + 1;\nconsole.log(compose(kali2, tambah1)(4));`
      },
      {
        label: "Memoization dengan Map",
        code: `function memo(fn) {\n  const cache = new Map();\n  return (x) => {\n    if (cache.has(x)) return cache.get(x);\n    const res = fn(x);\n    cache.set(x, res);\n    return res;\n  };\n}\nconst sq = memo(x => x * x);\nconsole.log(sq(5), sq(5));`
      },
      {
        label: "Currying sederhana",
        code: `const tambah = a => b => a + b;\nconsole.log(tambah(3)(7));`
      }
    ],
    exercise: {
      title: "Fungsi compose",
      prompt: "Buat fungsi <code>compose(f, g)</code> yang mengembalikan <code>(x) =&gt; f(g(x))</code>.",
      hint: "return (x) => f(g(x));",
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
      <h2>Menghasilkan Nilai Secara Lazy</h2>
      <p>Fungsi generator ditulis dengan tanda bintang <code>function*</code>. Setiap kali bertemu kata kunci <code>yield</code>, fungsi berhenti sementara dan mengembalikan nilai tersebut.</p>
    `,
    examples: [
      {
        label: "Generator sederhana",
        code: `function* langkah() {\n  yield "Satu";\n  yield "Dua";\n}\nconsole.log([...langkah()]);`
      },
      {
        label: "Generator rentang angka",
        code: `function* rentang(n) {\n  for (let i = 1; i <= n; i++) yield i;\n}\nconsole.log([...rentang(5)]);`
      },
      {
        label: "Menggunakan next()",
        code: `function* hitung() { yield 10; yield 20; }\nconst it = hitung();\nconsole.log(it.next().value, it.next().value);`
      }
    ],
    exercise: {
      title: "Generator bilangan genap",
      prompt: "Buat generator <code>genapSampai(n)</code> yang men-yield bilangan genap dari <code>2</code> hingga <code>n</code>.",
      hint: "function* genapSampai(n) { for (let i = 2; i <= n; i += 2) yield i; }",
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
      <h2>Menahan Event yang Terlalu Sering Dipicu</h2>
      <p><strong>Debounce</strong> memastikan sebuah fungsi hanya dijalankan <strong>sekali</strong> setelah tidak ada panggilan baru selama <code>delay</code> milidetik. Wajib untuk kotak pencarian (live search) dan event resize.</p>
    `,
    examples: [
      {
        label: "Pola clearTimeout",
        code: `let timer = setTimeout(() => console.log("batal"), 100);\nclearTimeout(timer);\nconsole.log("Timer berhasil dibatalkan");`
      },
      {
        label: "Implementasi debounce",
        code: `function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}\nconsole.log("Siap dipakai:", typeof debounce);`
      },
      {
        label: "Simulasi beberapa ketikan cepat",
        code: `const d = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };\nconst cari = d(q => console.log("Mencari:", q), 10);\ncari("j"); cari("ja"); cari("js");`
      }
    ],
    exercise: {
      title: "Implementasi debounce",
      prompt: "Buat fungsi <code>debounce(fn, delay)</code> yang hanya memanggil <code>fn</code> sekali setelah <code>delay</code> ms dari panggilan terakhir.",
      hint: "let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };",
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
      <h2>Lookup Cepat O(1) dengan Map &amp; Set</h2>
      <p><code>Set</code> otomatis menyimpan nilai unik tanpa duplikat. <code>Map</code> menyimpan pasangan key-value dengan waktu pencarian rata-rata <code>O(1)</code>, sehingga algoritma seperti <em>Two Sum</em> dapat diselesaikan dalam satu lintasan <code>O(n)</code>.</p>
    `,
    examples: [
      {
        label: "Set untuk menghapus duplikat",
        code: `const angka = [1, 2, 2, 3, 4, 4, 5];\nconsole.log([...new Set(angka)]);`
      },
      {
        label: "Map untuk frekuensi kata",
        code: `const map = new Map();\nmap.set("apel", 3);\nmap.set("jeruk", 5);\nconsole.log(map.get("apel"), map.has("jeruk"));`
      },
      {
        label: "Two Sum O(n)",
        code: `function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n}\nconsole.log(twoSum([2, 7, 11, 15], 9));`
      }
    ],
    exercise: {
      title: "Two Sum (O(n))",
      prompt: "Buat fungsi <code>twoSum(nums, target)</code> yang mengembalikan dua indeks <code>[i, j]</code> sedemikian hingga <code>nums[i] + nums[j] === target</code> menggunakan <code>Map</code>.",
      hint: "Simpan nilai -> indeks di Map, lalu cek apakah target - nums[i] sudah ada.",
      exportNames: ["twoSum"],
      tests: [
        { desc: "twoSum([2,7,11,15], 9) -> [0,1]", fn: (c) => JSON.stringify(c.twoSum([2, 7, 11, 15], 9)) === "[0,1]" },
        { desc: "twoSum([3,2,4], 6) -> [1,2]", fn: (c) => JSON.stringify(c.twoSum([3, 2, 4], 6)) === "[1,2]" }
      ]
    }
  }
];
