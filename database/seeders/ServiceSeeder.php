<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $services = [
            // Badan Usaha
            [
                'name' => 'Pendirian PT (Perseroan Terbatas)',
                'description' => 'Akta Notaris, SK Kemenkumham, NIB, NPWP, dan izin dasar operasional lengkap untuk badan usaha PT standar.',
                'category' => 'Badan Usaha',
                'price' => 'Rp 3.900.000',
                'badge' => 'Populer',
                'is_featured' => true,
                'sort_order' => 1,
                'icon' => 'building',
            ],
            [
                'name' => 'Pendirian CV (Commanditaire Vennootschap)',
                'description' => 'Pendirian CV lengkap dengan akta notaris, SKT, dan pendaftaran ke pengadilan negeri setempat.',
                'category' => 'Badan Usaha',
                'price' => 'Rp 2.500.000',
                'badge' => null,
                'is_featured' => false,
                'sort_order' => 2,
                'icon' => 'document',
            ],
            [
                'name' => 'PT Perorangan',
                'description' => 'Solusi legalitas untuk pendiri tunggal, cepat, tanpa akta notaris, modal ditentukan sendiri.',
                'category' => 'Badan Usaha',
                'price' => 'Rp 1.490.000',
                'badge' => 'Sangat Cepat',
                'is_featured' => true,
                'sort_order' => 3,
                'icon' => 'user',
            ],
            [
                'name' => 'Pendirian Yayasan & Perkumpulan',
                'description' => 'Legalitas lengkap untuk yayasan sosial, pendidikan, atau keagamaan termasuk akta dan SK Kemenkumham.',
                'category' => 'Badan Usaha',
                'price' => 'Rp 4.500.000',
                'badge' => null,
                'is_featured' => false,
                'sort_order' => 4,
                'icon' => 'users',
            ],

            // Perizinan
            [
                'name' => 'NIB & OSS (Nomor Induk Berusaha)',
                'description' => 'Pendaftaran Nomor Induk Berusaha melalui sistem OSS RBA untuk semua jenis usaha.',
                'category' => 'Perizinan',
                'price' => 'Rp 750.000',
                'badge' => null,
                'is_featured' => false,
                'sort_order' => 5,
                'icon' => 'clipboard',
            ],
            [
                'name' => 'Registrasi Izin PKP',
                'description' => 'Pendaftaran sebagai Pengusaha Kena Pajak untuk penerbitan faktur pajak dan pengelolaan PPN.',
                'category' => 'Perizinan',
                'price' => 'Rp 1.200.000',
                'badge' => null,
                'is_featured' => false,
                'sort_order' => 6,
                'icon' => 'receipt',
            ],
            [
                'name' => 'Izin Usaha Industri',
                'description' => 'Pengurusan izin usaha industri untuk perusahaan manufaktur dan produksi melalui OSS.',
                'category' => 'Perizinan',
                'price' => 'Rp 2.000.000',
                'badge' => null,
                'is_featured' => false,
                'sort_order' => 7,
                'icon' => 'cog',
            ],
            [
                'name' => 'Registrasi Izin Edar BPOM/Kemenkes',
                'description' => 'Pengurusan izin edar untuk produk makanan, minuman, kosmetik, dan obat tradisional.',
                'category' => 'Perizinan',
                'price' => 'Rp 3.500.000',
                'badge' => null,
                'is_featured' => false,
                'sort_order' => 8,
                'icon' => 'shield-check',
            ],

            // Lainnya
            [
                'name' => 'Sewa Virtual Office',
                'description' => 'Alamat bisnis prestisius di lokasi prime Jakarta, penanganan surat, dan akses ruang meeting.',
                'category' => 'Lainnya',
                'price' => 'Rp 2.700.000 / tahun',
                'badge' => 'Hemat 40%',
                'is_featured' => true,
                'sort_order' => 9,
                'icon' => 'home',
            ],
            [
                'name' => 'Pendaftaran Merek & HAKI',
                'description' => 'Perlindungan merek dagang resmi terdaftar di DJKI Kemenkumham RI.',
                'category' => 'Lainnya',
                'price' => 'Rp 1.950.000',
                'badge' => 'Proteksi Aman',
                'is_featured' => true,
                'sort_order' => 10,
                'icon' => 'shield',
            ],
            [
                'name' => 'Pendaftaran Paten',
                'description' => 'Pendaftaran paten sederhana dan paten biasa untuk melindungi inovasi dan penemuan Anda.',
                'category' => 'Lainnya',
                'price' => 'Rp 5.000.000',
                'badge' => null,
                'is_featured' => false,
                'sort_order' => 11,
                'icon' => 'lightbulb',
            ],
            [
                'name' => 'Pendaftaran Hak Cipta',
                'description' => 'Pendaftaran hak cipta atas karya seni, sastra, program komputer, dan karya intelektual lainnya.',
                'category' => 'Lainnya',
                'price' => 'Rp 1.500.000',
                'badge' => null,
                'is_featured' => false,
                'sort_order' => 12,
                'icon' => 'star',
            ],

            // Special Packages
            [
                'name' => 'Paket PT + VO Jakarta',
                'description' => 'Domisili premium Jakarta & pendirian legalitas lengkap. Termasuk PT, Virtual Office 1 tahun, NIB, dan NPWP.',
                'category' => 'Special Packages',
                'price' => 'Rp 5.900.000',
                'badge' => 'Populer',
                'is_featured' => true,
                'sort_order' => 13,
                'icon' => 'star',
            ],
            [
                'name' => 'Paket CV + VO Jakarta',
                'description' => 'Solusi hemat untuk bisnis startup & UMKM lokal. Termasuk pendirian CV dan Virtual Office 1 tahun.',
                'category' => 'Special Packages',
                'price' => 'Rp 4.200.000',
                'badge' => null,
                'is_featured' => false,
                'sort_order' => 14,
                'icon' => 'package',
            ],
            [
                'name' => 'Paket PMA Lengkap',
                'description' => 'Investasi asing aman, cepat, dan 100% legal terjamin. Termasuk PT PMA, Virtual Office, dan semua perizinan.',
                'category' => 'Special Packages',
                'price' => 'Rp 15.000.000',
                'badge' => 'Premium',
                'is_featured' => true,
                'sort_order' => 15,
                'icon' => 'globe',
            ],
        ];

        foreach ($services as $service) {
            // Manually populate slug to prevent issues with model events being disabled in seeding
            $service['slug'] = Str::slug($service['name']);
            Service::create($service);
        }
    }
}
