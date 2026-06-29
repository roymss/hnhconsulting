<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ArticleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get the first user or create one if not exists
        $author = User::first();
        if (!$author) {
            $author = User::factory()->create([
                'name' => 'Admin Hukum',
                'email' => 'admin@lexos.id',
                'password' => bcrypt('password'),
            ]);
        }

        $articles = [
            [
                'title' => 'Panduan Lengkap Syarat dan Prosedur Pendirian PT Standar Terbaru',
                'excerpt' => 'Ingin mendirikan PT untuk bisnis Anda? Pelajari persyaratan modal, domisili kantor, dokumen penunjang, hingga proses pendaftaran Kemenkumham RI secara ringkas di sini.',
                'category' => 'Legalitas',
                'body' => "Mendirikan Perseroan Terbatas (PT) merupakan langkah penting bagi para pelaku usaha di Indonesia untuk meningkatkan kredibilitas, membatasi tanggung jawab hukum pribadi, dan mempermudah akses permodalan dari perbankan maupun investor.\n\nDalam regulasi terbaru pasca berlakunya Undang-Undang Cipta Kerja, prosedur pendirian PT kini telah dipermudah. Namun, ada beberapa aspek penting yang tetap harus dipenuhi oleh calon pendiri usaha.\n\nSyarat Pendirian PT Standar:\n1. Pendiri & Pemegang Saham: Minimal didirikan oleh 2 orang atau lebih (baik perorangan WNI maupun badan hukum).\n2. Struktur Organisasi: Harus memiliki minimal 1 orang Direktur dan 1 orang Komisaris.\n3. Modal Dasar: Ditentukan berdasarkan kesepakatan para pendiri, dengan kewajiban menyetor modal minimal 25% dari modal dasar tersebut.\n4. Nama PT: Terdiri dari minimal 3 kosakata bahasa Indonesia, tidak boleh menggunakan bahasa asing secara murni, dan belum digunakan oleh PT lain.\n\nProsedur Pendaftaran:\nProses pendaftaran dimulai dengan pemesanan nama PT melalui Notaris. Setelah nama disetujui, Notaris akan menyusun Akta Pendirian yang memuat Anggaran Dasar PT. Langkah berikutnya adalah pengesahan Akta tersebut oleh Menteri Hukum dan HAM (Kemenkumham RI). Setelah SK Kemenkumham terbit, perusahaan akan otomatis mendapatkan Nomor Pokok Wajib Pajak (NPWP) badan dan Nomor Induk Berusaha (NIB) melalui sistem OSS RBA.\n\nDengan memiliki legalitas yang lengkap, bisnis Anda siap melakukan transaksi komersial secara aman dan legal di Indonesia.",
                'is_published' => true,
                'published_at' => now()->subDays(5),
                'author_id' => $author->id,
            ],
            [
                'title' => 'Mengenal PT Perorangan: Solusi Legalitas Hemat untuk UMKM & Startup',
                'excerpt' => 'PT Perorangan memberikan perlindungan tanggung jawab hukum yang sama seperti PT biasa, namun dengan modal bebas dan tanpa akta notaris. Simak keuntungan dan cara membuatnya.',
                'category' => 'Bisnis & Startup',
                'body' => "Bagi para pelaku Usaha Mikro dan Kecil (UMK) yang ingin memiliki badan usaha berbentuk perseroan namun belum memiliki rekan kongsi, pemerintah kini menyediakan solusi berupa PT Perorangan (Perseroan Perorangan).\n\nLayanan ini dirancang khusus untuk mempermudah UMKM naik kelas dengan perlindungan hukum yang setara dengan PT Persekutuan Modal (PT Biasa).\n\nApa itu PT Perorangan?\nPT Perorangan adalah badan hukum perseroan terbatas yang didirikan oleh hanya 1 (satu) orang saja. Orang tersebut bertindak ganda sebagai direktur sekaligus pemegang saham tunggal di perusahaan tersebut.\n\nKeuntungan Utama PT Perorangan:\n1. Pemisahan Harta Pribadi: Tanggung jawab pendiri terbatas hanya sebesar modal yang disetor ke perusahaan. Jika perusahaan mengalami kerugian atau pailit, harta pribadi pendiri tetap terlindungi.\n2. Tanpa Akta Notaris: Pendirian tidak memerlukan akta notaris, sehingga menghemat biaya hingga jutaan rupiah. Proses dilakukan dengan pengisian Surat Pernyataan Pendirian secara online.\n3. Modal Minimal Bebas: Tidak ada batasan modal minimal. Pendiri dapat menentukan sendiri besaran modal awal sesuai kemampuan usaha.\n4. Pajak yang Lebih Ringan: Berhak atas insentif pajak khusus untuk pelaku UMKM.\n\nBagaimana Cara Mendirikannya?\nPendiri cukup melengkapi KTP, NPWP pribadi, menentukan nama serta alamat usaha. Pendaftaran dilakukan secara digital di portal Kemenkumham. Setelah pengisian selesai, Surat Pernyataan Pendirian dan Sertifikat Pendaftaran PT Perorangan akan langsung terbit secara elektronik.\n\nNamun perlu diingat, PT Perorangan hanya berlaku untuk kategori usaha Mikro dan Kecil. Apabila skala usaha telah berkembang melampaui limit UMK, perseroan wajib mengubah statusnya menjadi PT Biasa.",
                'is_published' => true,
                'published_at' => now()->subDays(3),
                'author_id' => $author->id,
            ],
            [
                'title' => 'Mengapa Virtual Office Menjadi Pilihan Tepat untuk Penghematan Operasional Bisnis?',
                'excerpt' => 'Ketahui definisi Virtual Office, dasar hukum penggunaannya di DKI Jakarta, serta manfaat bagi efisiensi anggaran startup dibanding sewa kantor fisik konvensional.',
                'category' => 'Legalitas',
                'body' => "Seiring dengan tren remote working dan efisiensi anggaran pasca pandemi, penggunaan Virtual Office (Kantor Virtual) terus meningkat pesat di kota-kota besar seperti Jakarta, Surabaya, dan Bandung.\n\nBagi startup yang baru merintis atau bisnis jasa yang tidak membutuhkan ruang kerja fisik setiap hari, Virtual Office menawarkan alternatif alamat surat-menyurat komersial yang prestisius tanpa beban sewa gedung yang mahal.\n\nApa itu Virtual Office?\nVirtual Office adalah layanan penyewaan alamat kantor secara virtual tanpa memiliki ruang fisik operasional yang permanen. Penyewa tetap berhak menggunakan alamat tersebut untuk keperluan legalitas (pendirian PT/CV), surat-menyurat resmi, penerimaan panggilan telepon, hingga penggunaan fasilitas ruang rapat (meeting room) secara berkala sesuai paket sewa.\n\nDasar Hukum Virtual Office:\nDi DKI Jakarta, legalitas penggunaan Virtual Office telah diatur secara resmi melalui Surat Edaran Kepala BPTSP DKI Jakarta Nomor 50 Tahun 2015. Virtual Office dapat digunakan untuk perizinan usaha selama lokasinya berada di zonasi komersial/perkantoran yang sah dan memiliki pengelola yang berizin resmi.\n\nKeuntungan Virtual Office dibanding Kantor Fisik:\n1. Hemat Biaya Hingga 90%: Sewa kantor fisik di kawasan CBD Jakarta berkisar puluhan juta rupiah per bulan. Virtual Office hanya berkisar Rp 2 juta - Rp 4 juta per TAHUN.\n2. Alamat Bisnis Prestisius: Meningkatkan branding perusahaan di mata klien dengan memiliki alamat di gedung perkantoran ternama di Sudirman atau Thamrin.\n3. Fasilitas Lengkap Terpadu: Layanan resepsionis profesional yang membantu menerima dokumen surat dan paket masuk, serta melayani panggilan telepon masuk atas nama perusahaan Anda.\n\nJika bisnis Anda bergerak di bidang jasa seperti IT, konsultan, agensi kreatif, atau e-commerce, Virtual Office adalah investasi terbaik untuk memulai legalitas usaha secara hemat.",
                'is_published' => true,
                'published_at' => now()->subDays(2),
                'author_id' => $author->id,
            ],
            [
                'title' => 'Cara Daftarkan Merek Dagang di DJKI agar Bisnis Terhindar dari Sengketa Plagiarisme',
                'excerpt' => 'Merek adalah aset berharga. Pelajari langkah mengajukan hak eksklusif logo dan nama merek dagang ke Ditjen KI Kemenkumham RI agar tidak ditiru kompetitor.',
                'category' => 'Legalitas',
                'body' => "Banyak pengusaha yang fokus mengembangkan produk dan pemasaran namun menunda pendaftaran merek dagang mereka. Hal ini sangat berisiko tinggi.\n\nDi Indonesia, sistem hukum perlindungan merek menganut asas \"First-to-File\". Artinya, siapa pun yang mendaftarkan suatu merek terlebih dahulu secara sah ke Direktorat Jenderal Kekayaan Intelektual (DJKI), dialah yang memegang hak eksklusif atas merek tersebut.\n\nJika kompetitor mendaftarkan merek Anda terlebih dahulu, Anda bisa dituntut secara hukum untuk menghentikan pemakaian merek tersebut, meskipun Anda adalah pencipta aslinya.\n\nLangkah Pendaftaran Merek:\n1. Penelusuran Merek (Brand Search): Sebelum mendaftarkan, lakukan penelusuran di database DJKI untuk memastikan tidak ada nama atau logo yang identik atau memiliki kemiripan substantif dengan merek Anda di kelas barang/jasa yang sama.\n2. Menentukan Kelas Barang/Jasa: Sesuaikan dengan bidang usaha Anda berdasarkan klasifikasi NCL (Nice Classification). Kelas 25 untuk pakaian, kelas 43 untuk restoran, kelas 35 untuk perdagangan online, dll.\n3. Pengajuan Permohonan: Daftarkan permohonan secara online dengan melampirkan etiket merek (logo), tanda tangan pemohon, serta bukti pembayaran PNBP.\n4. Pemeriksaan Substantif: Petugas DJKI akan memeriksa kelayakan merek Anda. Proses ini membutuhkan waktu berkisar 6-12 bulan.\n\nManfaat Utama Perlindungan Merek:\n- Hak Eksklusif: Mencegah orang lain menggunakan merek yang sama di wilayah hukum Indonesia.\n- Nilai Aset Perusahaan: Merek dapat dinilai dengan nominal uang, diposisikan sebagai waralaba (franchise), atau dijadikan jaminan utang.\n- Kredibilitas Konsumen: Menjamin keaslian produk dan meningkatkan loyalitas konsumen terhadap brand Anda.\n\nJangan tunggu brand Anda besar baru didaftarkan. Daftarkan sejak hari pertama untuk mengamankan fondasi bisnis Anda.",
                'is_published' => true,
                'published_at' => now()->subDay(),
                'author_id' => $author->id,
            ],
            [
                'title' => 'Kewajiban Perpajakan bagi Startup Baru: Pajak Penghasilan (PPh) dan PPN',
                'excerpt' => 'Banyak founder startup yang bingung mengenai kewajiban perpajakan badan usaha mereka. Baca penjelasan mengenai PPh Final 0.5% UMKM dan PPN di Indonesia.',
                'category' => 'Perpajakan',
                'body' => "Setelah PT atau CV Anda resmi berdiri dan mendapatkan NPWP badan, perusahaan Anda otomatis memiliki status sebagai Wajib Pajak Badan yang memiliki kewajiban pelaporan dan pembayaran pajak.\n\nBanyak founder startup mengabaikan hal ini karena merasa belum menghasilkan laba (profit). Padahal, aturan perpajakan di Indonesia tetap mewajibkan pelaporan SPT Tahunan Badan sekalipun status keuangan perusahaan masih merugi.\n\nBerikut ringkasan kewajiban pajak utama startup di Indonesia:\n\n1. Pajak Penghasilan (PPh) Final UMKM 0,5%\nBerdasarkan PP No. 23 Tahun 2018 (yang kini diperbarui di UU Harmonisasi Peraturan Perpajakan), badan usaha berbentuk PT atau CV yang memiliki peredaran bruto (omzet) di bawah Rp 4,8 Miliar dalam setahun berhak memanfaatkan tarif PPh Final sebesar 0,5% dari omzet kotor bulanan.\n- Jangka Waktu: Penggunaan tarif 0,5% ini dibatasi maksimal 3 tahun pajak untuk PT dan 4 tahun pajak untuk CV. Setelah lewat jangka waktu tersebut, wajib beralih menggunakan tarif PPh normal (skema pembukuan).\n\n2. PPh Badan Skema Normal\nJika omzet perusahaan telah melewati Rp 4,8 Miliar, atau jangka waktu PPh Final telah habis, startup wajib menggunakan PPh Badan normal sebesar 22% dari laba bersih usaha (penghasilan kena pajak).\n\n3. Pajak Pertambahan Nilai (PPN)\nApabila startup Anda belum dikukuhkan sebagai Pengusaha Kena Pajak (PKP), Anda tidak diwajibkan memungut PPN 11% dari transaksi penjualan produk/jasa. Status PKP wajib diajukan jika omzet setahun telah mencapai Rp 4,8 Miliar.\n\nTips Manajemen Pajak Startup:\n- Selalu lakukan pelaporan SPT Masa bulanan dan SPT Tahunan tepat waktu untuk menghindari denda administratif perpajakan.\n- Kelola arsip invoice, rekening koran bank, dan bukti potong pajak secara rapi untuk mempermudah penyusunan laporan keuangan tahunan.",
                'is_published' => true,
                'published_at' => now(),
                'author_id' => $author->id,
            ],
            [
                'title' => 'Perbedaan Badan Usaha PT vs CV: Mana yang Paling Cocok untuk Bisnis Anda?',
                'excerpt' => 'Memilih jenis badan hukum adalah keputusan krusial di awal usaha. Bandingkan karakteristik, pembagian keuntungan, serta aspek tanggung jawab antara PT dan CV.',
                'category' => 'Legalitas',
                'body' => "Saat akan meresmikan usaha, pertanyaan yang paling sering diajukan oleh pebisnis pemula adalah: \"Lebih baik mendirikan PT atau CV?\"\n\nMasing-masing memiliki kelebihan dan kekurangan tersendiri. Keputusan memilih harus disesuaikan dengan skala bisnis, rencana permodalan jangka panjang, dan profil risiko para pendiri.\n\nMari kita bedah perbedaan mendasar antara keduanya:\n\n1. Status Badan Hukum\n- PT (Perseroan Terbatas) adalah badan hukum resmi yang diakui negara. Kekayaan perusahaan terpisah secara mutlak dari kekayaan pribadi pemegang saham.\n- CV (Persekutuan Komanditer) bukan merupakan badan hukum. CV hanyalah perkumpulan modal dari sekutu aktif (pengelola) dan sekutu pasif (investor).\n\n2. Tanggung Jawab Hukum & Risiko Finansial\n- Pada PT, tanggung jawab pemegang saham terbatas hanya sebesar nilai saham yang dimilikinya. Jika PT bangkrut dengan utang miliaran rupiah, pemberi pinjaman tidak dapat menyita harta pribadi pemegang saham.\n- Pada CV, tanggung jawab sekutu aktif (Direktur) bersifat tidak terbatas hingga mencakup harta pribadinya. Jika CV memiliki utang dan kas CV tidak cukup, maka harta pribadi Direktur akan disita untuk pelunasan.\n\n3. Struktur Permodalan & Kepemilikan\n- PT terbagi atas lembar saham. Hal ini mempermudah masuknya investor baru dengan cara menerbitkan saham baru atau melakukan akuisisi porsi saham lama.\n- CV tidak memiliki saham. Kepemilikan ditentukan berdasarkan besaran kontribusi modal awal yang tercantum di akta pendirian.\n\nKesimpulan:\n- Pilih CV jika bisnis Anda berskala kecil-menengah, dikelola bersama keluarga/teman dekat, dan tidak berencana mengambil investasi eksternal skala besar dalam waktu dekat.\n- Pilih PT jika bisnis Anda bertujuan menjadi perusahaan berskala besar, berniat mencari pendanaan modal ventura (venture capital), berencana mengikuti tender proyek besar pemerintah/swasta, atau memiliki risiko operasional tinggi.",
                'is_published' => false, // This will be a draft
                'published_at' => null,
                'author_id' => $author->id,
            ]
        ];

        foreach ($articles as $art) {
            $art['slug'] = Str::slug($art['title']);
            Article::create($art);
        }
    }
}
