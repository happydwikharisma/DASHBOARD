// ============================================
// DATA RESMI BPS (6 PERIODE: FEB 2023 - AGT 2025)
// ============================================

// DATA UNTUK KPI (Rata-rata nasional per periode)
const dataRataNasional = {
  "2023,Februari": 2944541,
  "2023,Agustus": 3178227,
  "2024,Februari": 3040719,
  "2024,Agustus": 3267618,
  "2025,Februari": 3094818,
  "2025,Agustus": 3331012
};

// ============================================
// DATA PROVINSI LENGKAP (6 periode)
// ============================================
const dataProvinsi = [
  // FEBRUARI 2023 (34 provinsi)
  { tahun: 2023, periode: "Februari", provinsi: "Aceh", upah: 2294901 },
  { tahun: 2023, periode: "Februari", provinsi: "Sumatera Utara", upah: 2393548 },
  { tahun: 2023, periode: "Februari", provinsi: "Sumatera Barat", upah: 2603514 },
  { tahun: 2023, periode: "Februari", provinsi: "Riau", upah: 2872526 },
  { tahun: 2023, periode: "Februari", provinsi: "Jambi", upah: 2524049 },
  { tahun: 2023, periode: "Februari", provinsi: "Sumatera Selatan", upah: 2606420 },
  { tahun: 2023, periode: "Februari", provinsi: "Bengkulu", upah: 2363579 },
  { tahun: 2023, periode: "Februari", provinsi: "Lampung", upah: 2193447 },
  { tahun: 2023, periode: "Februari", provinsi: "Kepulauan Bangka Belitung", upah: 2986225 },
  { tahun: 2023, periode: "Februari", provinsi: "Kepulauan Riau", upah: 4143219 },
  { tahun: 2023, periode: "Februari", provinsi: "DKI Jakarta", upah: 5071094 },
  { tahun: 2023, periode: "Februari", provinsi: "Jawa Barat", upah: 3333558 },
  { tahun: 2023, periode: "Februari", provinsi: "Jawa Tengah", upah: 2178167 },
  { tahun: 2023, periode: "Februari", provinsi: "D.I. Yogyakarta", upah: 2374873 },
  { tahun: 2023, periode: "Februari", provinsi: "Jawa Timur", upah: 2516620 },
  { tahun: 2023, periode: "Februari", provinsi: "Banten", upah: 3732183 },
  { tahun: 2023, periode: "Februari", provinsi: "Bali", upah: 3200254 },
  { tahun: 2023, periode: "Februari", provinsi: "Nusa Tenggara Barat", upah: 2201507 },
  { tahun: 2023, periode: "Februari", provinsi: "Nusa Tenggara Timur", upah: 2140724 },
  { tahun: 2023, periode: "Februari", provinsi: "Kalimantan Barat", upah: 2699931 },
  { tahun: 2023, periode: "Februari", provinsi: "Kalimantan Tengah", upah: 3129693 },
  { tahun: 2023, periode: "Februari", provinsi: "Kalimantan Selatan", upah: 2971235 },
  { tahun: 2023, periode: "Februari", provinsi: "Kalimantan Timur", upah: 3946735 },
  { tahun: 2023, periode: "Februari", provinsi: "Kalimantan Utara", upah: 3550356 },
  { tahun: 2023, periode: "Februari", provinsi: "Sulawesi Utara", upah: 3217409 },
  { tahun: 2023, periode: "Februari", provinsi: "Sulawesi Tengah", upah: 2568687 },
  { tahun: 2023, periode: "Februari", provinsi: "Sulawesi Selatan", upah: 2825303 },
  { tahun: 2023, periode: "Februari", provinsi: "Sulawesi Tenggara", upah: 2653241 },
  { tahun: 2023, periode: "Februari", provinsi: "Gorontalo", upah: 2590343 },
  { tahun: 2023, periode: "Februari", provinsi: "Sulawesi Barat", upah: 2117920 },
  { tahun: 2023, periode: "Februari", provinsi: "Maluku", upah: 3005359 },
  { tahun: 2023, periode: "Februari", provinsi: "Maluku Utara", upah: 3015999 },
  { tahun: 2023, periode: "Februari", provinsi: "Papua Barat", upah: 3307020 },
  { tahun: 2023, periode: "Februari", provinsi: "Papua", upah: 4153146 },

  // AGUSTUS 2023 (34 provinsi)
  { tahun: 2023, periode: "Agustus", provinsi: "Aceh", upah: 2594530 },
  { tahun: 2023, periode: "Agustus", provinsi: "Sumatera Utara", upah: 2610584 },
  { tahun: 2023, periode: "Agustus", provinsi: "Sumatera Barat", upah: 2753517 },
  { tahun: 2023, periode: "Agustus", provinsi: "Riau", upah: 3011040 },
  { tahun: 2023, periode: "Agustus", provinsi: "Jambi", upah: 2668478 },
  { tahun: 2023, periode: "Agustus", provinsi: "Sumatera Selatan", upah: 2767669 },
  { tahun: 2023, periode: "Agustus", provinsi: "Bengkulu", upah: 2740734 },
  { tahun: 2023, periode: "Agustus", provinsi: "Lampung", upah: 2424538 },
  { tahun: 2023, periode: "Agustus", provinsi: "Kepulauan Bangka Belitung", upah: 3221747 },
  { tahun: 2023, periode: "Agustus", provinsi: "Kepulauan Riau", upah: 4651057 },
  { tahun: 2023, periode: "Agustus", provinsi: "DKI Jakarta", upah: 5532624 },
  { tahun: 2023, periode: "Agustus", provinsi: "Jawa Barat", upah: 3674236 },
  { tahun: 2023, periode: "Agustus", provinsi: "Jawa Tengah", upah: 2321344 },
  { tahun: 2023, periode: "Agustus", provinsi: "D.I. Yogyakarta", upah: 2705601 },
  { tahun: 2023, periode: "Agustus", provinsi: "Jawa Timur", upah: 2654068 },
  { tahun: 2023, periode: "Agustus", provinsi: "Banten", upah: 4378058 },
  { tahun: 2023, periode: "Agustus", provinsi: "Bali", upah: 3380840 },
  { tahun: 2023, periode: "Agustus", provinsi: "Nusa Tenggara Barat", upah: 2344661 },
  { tahun: 2023, periode: "Agustus", provinsi: "Nusa Tenggara Timur", upah: 2339851 },
  { tahun: 2023, periode: "Agustus", provinsi: "Kalimantan Barat", upah: 2796615 },
  { tahun: 2023, periode: "Agustus", provinsi: "Kalimantan Tengah", upah: 3323457 },
  { tahun: 2023, periode: "Agustus", provinsi: "Kalimantan Selatan", upah: 3066884 },
  { tahun: 2023, periode: "Agustus", provinsi: "Kalimantan Timur", upah: 4068893 },
  { tahun: 2023, periode: "Agustus", provinsi: "Kalimantan Utara", upah: 3599653 },
  { tahun: 2023, periode: "Agustus", provinsi: "Sulawesi Utara", upah: 3282230 },
  { tahun: 2023, periode: "Agustus", provinsi: "Sulawesi Tengah", upah: 2648195 },
  { tahun: 2023, periode: "Agustus", provinsi: "Sulawesi Selatan", upah: 2969920 },
  { tahun: 2023, periode: "Agustus", provinsi: "Sulawesi Tenggara", upah: 2876321 },
  { tahun: 2023, periode: "Agustus", provinsi: "Gorontalo", upah: 2570181 },
  { tahun: 2023, periode: "Agustus", provinsi: "Sulawesi Barat", upah: 2367534 },
  { tahun: 2023, periode: "Agustus", provinsi: "Maluku", upah: 2865989 },
  { tahun: 2023, periode: "Agustus", provinsi: "Maluku Utara", upah: 3267084 },
  { tahun: 2023, periode: "Agustus", provinsi: "Papua Barat", upah: 3601390 },
  { tahun: 2023, periode: "Agustus", provinsi: "Papua", upah: 4420390 },

  // FEBRUARI 2024 (38 provinsi - termasuk DOB Papua)
  { tahun: 2024, periode: "Februari", provinsi: "Aceh", upah: 2565474 },
  { tahun: 2024, periode: "Februari", provinsi: "Sumatera Utara", upah: 2536687 },
  { tahun: 2024, periode: "Februari", provinsi: "Sumatera Barat", upah: 2624985 },
  { tahun: 2024, periode: "Februari", provinsi: "Riau", upah: 3132054 },
  { tahun: 2024, periode: "Februari", provinsi: "Jambi", upah: 2598253 },
  { tahun: 2024, periode: "Februari", provinsi: "Sumatera Selatan", upah: 2622784 },
  { tahun: 2024, periode: "Februari", provinsi: "Bengkulu", upah: 2503647 },
  { tahun: 2024, periode: "Februari", provinsi: "Lampung", upah: 2197378 },
  { tahun: 2024, periode: "Februari", provinsi: "Kepulauan Bangka Belitung", upah: 3240766 },
  { tahun: 2024, periode: "Februari", provinsi: "Kepulauan Riau", upah: 4442582 },
  { tahun: 2024, periode: "Februari", provinsi: "DKI Jakarta", upah: 5245339 },
  { tahun: 2024, periode: "Februari", provinsi: "Jawa Barat", upah: 3352200 },
  { tahun: 2024, periode: "Februari", provinsi: "Jawa Tengah", upah: 2252660 },
  { tahun: 2024, periode: "Februari", provinsi: "D.I. Yogyakarta", upah: 2747486 },
  { tahun: 2024, periode: "Februari", provinsi: "Jawa Timur", upah: 2504262 },
  { tahun: 2024, periode: "Februari", provinsi: "Banten", upah: 4373788 },
  { tahun: 2024, periode: "Februari", provinsi: "Bali", upah: 3252629 },
  { tahun: 2024, periode: "Februari", provinsi: "Nusa Tenggara Barat", upah: 2310968 },
  { tahun: 2024, periode: "Februari", provinsi: "Nusa Tenggara Timur", upah: 2351384 },
  { tahun: 2024, periode: "Februari", provinsi: "Kalimantan Barat", upah: 2815188 },
  { tahun: 2024, periode: "Februari", provinsi: "Kalimantan Tengah", upah: 3088199 },
  { tahun: 2024, periode: "Februari", provinsi: "Kalimantan Selatan", upah: 3233740 },
  { tahun: 2024, periode: "Februari", provinsi: "Kalimantan Timur", upah: 4234455 },
  { tahun: 2024, periode: "Februari", provinsi: "Kalimantan Utara", upah: 3625922 },
  { tahun: 2024, periode: "Februari", provinsi: "Sulawesi Utara", upah: 3222825 },
  { tahun: 2024, periode: "Februari", provinsi: "Sulawesi Tengah", upah: 2593831 },
  { tahun: 2024, periode: "Februari", provinsi: "Sulawesi Selatan", upah: 2837690 },
  { tahun: 2024, periode: "Februari", provinsi: "Sulawesi Tenggara", upah: 2968534 },
  { tahun: 2024, periode: "Februari", provinsi: "Gorontalo", upah: 2623130 },
  { tahun: 2024, periode: "Februari", provinsi: "Sulawesi Barat", upah: 2283344 },
  { tahun: 2024, periode: "Februari", provinsi: "Maluku", upah: 2947443 },
  { tahun: 2024, periode: "Februari", provinsi: "Maluku Utara", upah: 2960526 },
  { tahun: 2024, periode: "Februari", provinsi: "Papua Barat", upah: 3001058 },
  { tahun: 2024, periode: "Februari", provinsi: "Papua Barat Daya", upah: 3717604 },
  { tahun: 2024, periode: "Februari", provinsi: "Papua", upah: 4559275 },
  { tahun: 2024, periode: "Februari", provinsi: "Papua Selatan", upah: 4464615 },
  { tahun: 2024, periode: "Februari", provinsi: "Papua Tengah", upah: 4436017 },
  { tahun: 2024, periode: "Februari", provinsi: "Papua Pegunungan", upah: 4556451 },

  // AGUSTUS 2024 (38 provinsi)
  { tahun: 2024, periode: "Agustus", provinsi: "Aceh", upah: 2624922 },
  { tahun: 2024, periode: "Agustus", provinsi: "Sumatera Utara", upah: 2760361 },
  { tahun: 2024, periode: "Agustus", provinsi: "Sumatera Barat", upah: 2772393 },
  { tahun: 2024, periode: "Agustus", provinsi: "Riau", upah: 3139242 },
  { tahun: 2024, periode: "Agustus", provinsi: "Jambi", upah: 2831081 },
  { tahun: 2024, periode: "Agustus", provinsi: "Sumatera Selatan", upah: 2886117 },
  { tahun: 2024, periode: "Agustus", provinsi: "Bengkulu", upah: 2839093 },
  { tahun: 2024, periode: "Agustus", provinsi: "Lampung", upah: 2517788 },
  { tahun: 2024, periode: "Agustus", provinsi: "Kepulauan Bangka Belitung", upah: 3264692 },
  { tahun: 2024, periode: "Agustus", provinsi: "Kepulauan Riau", upah: 4911036 },
  { tahun: 2024, periode: "Agustus", provinsi: "DKI Jakarta", upah: 5806940 },
  { tahun: 2024, periode: "Agustus", provinsi: "Jawa Barat", upah: 3774498 },
  { tahun: 2024, periode: "Agustus", provinsi: "Jawa Tengah", upah: 2405447 },
  { tahun: 2024, periode: "Agustus", provinsi: "D.I. Yogyakarta", upah: 2829890 },
  { tahun: 2024, periode: "Agustus", provinsi: "Jawa Timur", upah: 2713383 },
  { tahun: 2024, periode: "Agustus", provinsi: "Banten", upah: 4392768 },
  { tahun: 2024, periode: "Agustus", provinsi: "Bali", upah: 3403265 },
  { tahun: 2024, periode: "Agustus", provinsi: "Nusa Tenggara Barat", upah: 2365102 },
  { tahun: 2024, periode: "Agustus", provinsi: "Nusa Tenggara Timur", upah: 2370111 },
  { tahun: 2024, periode: "Agustus", provinsi: "Kalimantan Barat", upah: 2904061 },
  { tahun: 2024, periode: "Agustus", provinsi: "Kalimantan Tengah", upah: 3384610 },
  { tahun: 2024, periode: "Agustus", provinsi: "Kalimantan Selatan", upah: 3239646 },
  { tahun: 2024, periode: "Agustus", provinsi: "Kalimantan Timur", upah: 4400771 },
  { tahun: 2024, periode: "Agustus", provinsi: "Kalimantan Utara", upah: 3748909 },
  { tahun: 2024, periode: "Agustus", provinsi: "Sulawesi Utara", upah: 3453051 },
  { tahun: 2024, periode: "Agustus", provinsi: "Sulawesi Tengah", upah: 2863721 },
  { tahun: 2024, periode: "Agustus", provinsi: "Sulawesi Selatan", upah: 2992571 },
  { tahun: 2024, periode: "Agustus", provinsi: "Sulawesi Tenggara", upah: 2954690 },
  { tahun: 2024, periode: "Agustus", provinsi: "Gorontalo", upah: 2605876 },
  { tahun: 2024, periode: "Agustus", provinsi: "Sulawesi Barat", upah: 2443110 },
  { tahun: 2024, periode: "Agustus", provinsi: "Maluku", upah: 2925208 },
  { tahun: 2024, periode: "Agustus", provinsi: "Maluku Utara", upah: 3456786 },
  { tahun: 2024, periode: "Agustus", provinsi: "Papua Barat", upah: 3392758 },
  { tahun: 2024, periode: "Agustus", provinsi: "Papua Barat Daya", upah: 3739328 },
  { tahun: 2024, periode: "Agustus", provinsi: "Papua", upah: 4151674 },
  { tahun: 2024, periode: "Agustus", provinsi: "Papua Selatan", upah: 3639485 },
  { tahun: 2024, periode: "Agustus", provinsi: "Papua Tengah", upah: 5071157 },
  { tahun: 2024, periode: "Agustus", provinsi: "Papua Pegunungan", upah: 4089877 },

  // FEBRUARI 2025 (38 provinsi)
  { tahun: 2025, periode: "Februari", provinsi: "Aceh", upah: 2884151 },
  { tahun: 2025, periode: "Februari", provinsi: "Sumatera Utara", upah: 2647529 },
  { tahun: 2025, periode: "Februari", provinsi: "Sumatera Barat", upah: 2831404 },
  { tahun: 2025, periode: "Februari", provinsi: "Riau", upah: 3083274 },
  { tahun: 2025, periode: "Februari", provinsi: "Jambi", upah: 2789581 },
  { tahun: 2025, periode: "Februari", provinsi: "Sumatera Selatan", upah: 2727684 },
  { tahun: 2025, periode: "Februari", provinsi: "Bengkulu", upah: 2566215 },
  { tahun: 2025, periode: "Februari", provinsi: "Lampung", upah: 2320932 },
  { tahun: 2025, periode: "Februari", provinsi: "Kepulauan Bangka Belitung", upah: 3155887 },
  { tahun: 2025, periode: "Februari", provinsi: "Kepulauan Riau", upah: 4741492 },
  { tahun: 2025, periode: "Februari", provinsi: "DKI Jakarta", upah: 4878943 },
  { tahun: 2025, periode: "Februari", provinsi: "Jawa Barat", upah: 3258613 },
  { tahun: 2025, periode: "Februari", provinsi: "Jawa Tengah", upah: 2441045 },
  { tahun: 2025, periode: "Februari", provinsi: "D.I. Yogyakarta", upah: 2914645 },
  { tahun: 2025, periode: "Februari", provinsi: "Jawa Timur", upah: 2625050 },
  { tahun: 2025, periode: "Februari", provinsi: "Banten", upah: 4168622 },
  { tahun: 2025, periode: "Februari", provinsi: "Bali", upah: 3617339 },
  { tahun: 2025, periode: "Februari", provinsi: "Nusa Tenggara Barat", upah: 2377411 },
  { tahun: 2025, periode: "Februari", provinsi: "Nusa Tenggara Timur", upah: 2341352 },
  { tahun: 2025, periode: "Februari", provinsi: "Kalimantan Barat", upah: 2829690 },
  { tahun: 2025, periode: "Februari", provinsi: "Kalimantan Tengah", upah: 3265545 },
  { tahun: 2025, periode: "Februari", provinsi: "Kalimantan Selatan", upah: 3269734 },
  { tahun: 2025, periode: "Februari", provinsi: "Kalimantan Timur", upah: 4439658 },
  { tahun: 2025, periode: "Februari", provinsi: "Kalimantan Utara", upah: 4355707 },
  { tahun: 2025, periode: "Februari", provinsi: "Sulawesi Utara", upah: 3332950 },
  { tahun: 2025, periode: "Februari", provinsi: "Sulawesi Tengah", upah: 3077492 },
  { tahun: 2025, periode: "Februari", provinsi: "Sulawesi Selatan", upah: 2956256 },
  { tahun: 2025, periode: "Februari", provinsi: "Sulawesi Tenggara", upah: 2928215 },
  { tahun: 2025, periode: "Februari", provinsi: "Gorontalo", upah: 2506904 },
  { tahun: 2025, periode: "Februari", provinsi: "Sulawesi Barat", upah: 2608578 },
  { tahun: 2025, periode: "Februari", provinsi: "Maluku", upah: 2866807 },
  { tahun: 2025, periode: "Februari", provinsi: "Maluku Utara", upah: 3666126 },
  { tahun: 2025, periode: "Februari", provinsi: "Papua Barat", upah: 3459119 },
  { tahun: 2025, periode: "Februari", provinsi: "Papua Barat Daya", upah: 3644386 },
  { tahun: 2025, periode: "Februari", provinsi: "Papua", upah: 3984589 },
  { tahun: 2025, periode: "Februari", provinsi: "Papua Selatan", upah: 3865415 },
  { tahun: 2025, periode: "Februari", provinsi: "Papua Tengah", upah: 4747826 },
  { tahun: 2025, periode: "Februari", provinsi: "Papua Pegunungan", upah: 4133474 },

  // AGUSTUS 2025 (38 provinsi)
  { tahun: 2025, periode: "Agustus", provinsi: "Aceh", upah: 2837520 },
  { tahun: 2025, periode: "Agustus", provinsi: "Sumatera Utara", upah: 2815066 },
  { tahun: 2025, periode: "Agustus", provinsi: "Sumatera Barat", upah: 2911450 },
  { tahun: 2025, periode: "Agustus", provinsi: "Riau", upah: 3144261 },
  { tahun: 2025, periode: "Agustus", provinsi: "Jambi", upah: 2975646 },
  { tahun: 2025, periode: "Agustus", provinsi: "Sumatera Selatan", upah: 3015055 },
  { tahun: 2025, periode: "Agustus", provinsi: "Bengkulu", upah: 2935681 },
  { tahun: 2025, periode: "Agustus", provinsi: "Lampung", upah: 2520619 },
  { tahun: 2025, periode: "Agustus", provinsi: "Kepulauan Bangka Belitung", upah: 3202690 },
  { tahun: 2025, periode: "Agustus", provinsi: "Kepulauan Riau", upah: 4768990 },
  { tahun: 2025, periode: "Agustus", provinsi: "DKI Jakarta", upah: 5903603 },
  { tahun: 2025, periode: "Agustus", provinsi: "Jawa Barat", upah: 3768080 },
  { tahun: 2025, periode: "Agustus", provinsi: "Jawa Tengah", upah: 2528470 },
  { tahun: 2025, periode: "Agustus", provinsi: "D.I. Yogyakarta", upah: 2924613 },
  { tahun: 2025, periode: "Agustus", provinsi: "Jawa Timur", upah: 2899074 },
  { tahun: 2025, periode: "Agustus", provinsi: "Banten", upah: 4062488 },
  { tahun: 2025, periode: "Agustus", provinsi: "Bali", upah: 3639413 },
  { tahun: 2025, periode: "Agustus", provinsi: "Nusa Tenggara Barat", upah: 2569181 },
  { tahun: 2025, periode: "Agustus", provinsi: "Nusa Tenggara Timur", upah: 2674136 },
  { tahun: 2025, periode: "Agustus", provinsi: "Kalimantan Barat", upah: 2972111 },
  { tahun: 2025, periode: "Agustus", provinsi: "Kalimantan Tengah", upah: 3451676 },
  { tahun: 2025, periode: "Agustus", provinsi: "Kalimantan Selatan", upah: 3164480 },
  { tahun: 2025, periode: "Agustus", provinsi: "Kalimantan Timur", upah: 4475944 },
  { tahun: 2025, periode: "Agustus", provinsi: "Kalimantan Utara", upah: 3675921 },
  { tahun: 2025, periode: "Agustus", provinsi: "Sulawesi Utara", upah: 3420935 },
  { tahun: 2025, periode: "Agustus", provinsi: "Sulawesi Tengah", upah: 3056120 },
  { tahun: 2025, periode: "Agustus", provinsi: "Sulawesi Selatan", upah: 3060385 },
  { tahun: 2025, periode: "Agustus", provinsi: "Sulawesi Tenggara", upah: 3189724 },
  { tahun: 2025, periode: "Agustus", provinsi: "Gorontalo", upah: 2911813 },
  { tahun: 2025, periode: "Agustus", provinsi: "Sulawesi Barat", upah: 2698528 },
  { tahun: 2025, periode: "Agustus", provinsi: "Maluku", upah: 3100805 },
  { tahun: 2025, periode: "Agustus", provinsi: "Maluku Utara", upah: 3620219 },
  { tahun: 2025, periode: "Agustus", provinsi: "Papua Barat", upah: 3765973 },
  { tahun: 2025, periode: "Agustus", provinsi: "Papua Barat Daya", upah: 3837947 },
  { tahun: 2025, periode: "Agustus", provinsi: "Papua", upah: 4426645 },
  { tahun: 2025, periode: "Agustus", provinsi: "Papua Selatan", upah: 4264963 },
  { tahun: 2025, periode: "Agustus", provinsi: "Papua Tengah", upah: 4808336 },
  { tahun: 2025, periode: "Agustus", provinsi: "Papua Pegunungan", upah: 3941546 }
];

// ============================================
// DATA PENDIDIKAN LENGKAP (6 periode, 3 gender)
// ============================================
const dataPendidikan = [
  // FEBRUARI 2023
  { tahun: 2023, periode: "Februari", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki", upah: 2187331 },
  { tahun: 2023, periode: "Februari", pendidikan: "SMP", jenisKelamin: "Laki-Laki", upah: 2423723 },
  { tahun: 2023, periode: "Februari", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki", upah: 3121133 },
  { tahun: 2023, periode: "Februari", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki", upah: 3176585 },
  { tahun: 2023, periode: "Februari", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki", upah: 4557633 },
  { tahun: 2023, periode: "Februari", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki", upah: 5451366 },
  { tahun: 2023, periode: "Februari", pendidikan: "SD ke Bawah", jenisKelamin: "Perempuan", upah: 1288726 },
  { tahun: 2023, periode: "Februari", pendidikan: "SMP", jenisKelamin: "Perempuan", upah: 1774438 },
  { tahun: 2023, periode: "Februari", pendidikan: "SMA Umum", jenisKelamin: "Perempuan", upah: 2049206 },
  { tahun: 2023, periode: "Februari", pendidikan: "SMA Kejuruan", jenisKelamin: "Perempuan", upah: 2299311 },
  { tahun: 2023, periode: "Februari", pendidikan: "Diploma I/II/III", jenisKelamin: "Perempuan", upah: 3056360 },
  { tahun: 2023, periode: "Februari", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Perempuan", upah: 3527038 },
  { tahun: 2023, periode: "Februari", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1901210 },
  { tahun: 2023, periode: "Februari", pendidikan: "SMP", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2235533 },
  { tahun: 2023, periode: "Februari", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2790116 },
  { tahun: 2023, periode: "Februari", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2931141 },
  { tahun: 2023, periode: "Februari", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3727710 },
  { tahun: 2023, periode: "Februari", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4460185 },

  // AGUSTUS 2023
  { tahun: 2023, periode: "Agustus", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki", upah: 2303412 },
  { tahun: 2023, periode: "Agustus", pendidikan: "SMP", jenisKelamin: "Laki-Laki", upah: 2564210 },
  { tahun: 2023, periode: "Agustus", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki", upah: 3299777 },
  { tahun: 2023, periode: "Agustus", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki", upah: 3298295 },
  { tahun: 2023, periode: "Agustus", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki", upah: 5152964 },
  { tahun: 2023, periode: "Agustus", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki", upah: 5823909 },
  { tahun: 2023, periode: "Agustus", pendidikan: "SD ke Bawah", jenisKelamin: "Perempuan", upah: 1360349 },
  { tahun: 2023, periode: "Agustus", pendidikan: "SMP", jenisKelamin: "Perempuan", upah: 1775168 },
  { tahun: 2023, periode: "Agustus", pendidikan: "SMA Umum", jenisKelamin: "Perempuan", upah: 2236857 },
  { tahun: 2023, periode: "Agustus", pendidikan: "SMA Kejuruan", jenisKelamin: "Perempuan", upah: 2356539 },
  { tahun: 2023, periode: "Agustus", pendidikan: "Diploma I/II/III", jenisKelamin: "Perempuan", upah: 3317454 },
  { tahun: 2023, periode: "Agustus", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Perempuan", upah: 3788849 },
  { tahun: 2023, periode: "Agustus", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2026197 },
  { tahun: 2023, periode: "Agustus", pendidikan: "SMP", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2341855 },
  { tahun: 2023, periode: "Agustus", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2975103 },
  { tahun: 2023, periode: "Agustus", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3028328 },
  { tahun: 2023, periode: "Agustus", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4145294 },
  { tahun: 2023, periode: "Agustus", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4780244 },

  // FEBRUARI 2024
  { tahun: 2024, periode: "Februari", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki", upah: 2160072 },
  { tahun: 2024, periode: "Februari", pendidikan: "SMP", jenisKelamin: "Laki-Laki", upah: 2437389 },
  { tahun: 2024, periode: "Februari", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki", upah: 3180213 },
  { tahun: 2024, periode: "Februari", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki", upah: 3148873 },
  { tahun: 2024, periode: "Februari", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki", upah: 4883787 },
  { tahun: 2024, periode: "Februari", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki", upah: 5589830 },
  { tahun: 2024, periode: "Februari", pendidikan: "SD ke Bawah", jenisKelamin: "Perempuan", upah: 1307849 },
  { tahun: 2024, periode: "Februari", pendidikan: "SMP", jenisKelamin: "Perempuan", upah: 1616092 },
  { tahun: 2024, periode: "Februari", pendidikan: "SMA Umum", jenisKelamin: "Perempuan", upah: 2089956 },
  { tahun: 2024, periode: "Februari", pendidikan: "SMA Kejuruan", jenisKelamin: "Perempuan", upah: 2279243 },
  { tahun: 2024, periode: "Februari", pendidikan: "Diploma I/II/III", jenisKelamin: "Perempuan", upah: 2989947 },
  { tahun: 2024, periode: "Februari", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Perempuan", upah: 3862161 },
  { tahun: 2024, periode: "Februari", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1915731 },
  { tahun: 2024, periode: "Februari", pendidikan: "SMP", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2194956 },
  { tahun: 2024, periode: "Februari", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2842749 },
  { tahun: 2024, periode: "Februari", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2891948 },
  { tahun: 2024, periode: "Februari", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3868555 },
  { tahun: 2024, periode: "Februari", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4685241 },

  // AGUSTUS 2024
  { tahun: 2024, periode: "Agustus", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki", upah: 2358145 },
  { tahun: 2024, periode: "Agustus", pendidikan: "SMP", jenisKelamin: "Laki-Laki", upah: 2608154 },
  { tahun: 2024, periode: "Agustus", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki", upah: 3454382 },
  { tahun: 2024, periode: "Agustus", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki", upah: 3356922 },
  { tahun: 2024, periode: "Agustus", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki", upah: 5228663 },
  { tahun: 2024, periode: "Agustus", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki", upah: 5935507 },
  { tahun: 2024, periode: "Agustus", pendidikan: "SD ke Bawah", jenisKelamin: "Perempuan", upah: 1405204 },
  { tahun: 2024, periode: "Agustus", pendidikan: "SMP", jenisKelamin: "Perempuan", upah: 1786888 },
  { tahun: 2024, periode: "Agustus", pendidikan: "SMA Umum", jenisKelamin: "Perempuan", upah: 2289222 },
  { tahun: 2024, periode: "Agustus", pendidikan: "SMA Kejuruan", jenisKelamin: "Perempuan", upah: 2437791 },
  { tahun: 2024, periode: "Agustus", pendidikan: "Diploma I/II/III", jenisKelamin: "Perempuan", upah: 3468993 },
  { tahun: 2024, periode: "Agustus", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Perempuan", upah: 4064351 },
  { tahun: 2024, periode: "Agustus", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2080684 },
  { tahun: 2024, periode: "Agustus", pendidikan: "SMP", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2379941 },
  { tahun: 2024, periode: "Agustus", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3092781 },
  { tahun: 2024, periode: "Agustus", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3091621 },
  { tahun: 2024, periode: "Agustus", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4254733 },
  { tahun: 2024, periode: "Agustus", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4960719 },

  // FEBRUARI 2025
  { tahun: 2025, periode: "Februari", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki", upah: 2399680 },
  { tahun: 2025, periode: "Februari", pendidikan: "SMP", jenisKelamin: "Laki-Laki", upah: 2745784 },
  { tahun: 2025, periode: "Februari", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki", upah: 3343998 },
  { tahun: 2025, periode: "Februari", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki", upah: 3255051 },
  { tahun: 2025, periode: "Februari", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki", upah: 4680178 },
  { tahun: 2025, periode: "Februari", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki", upah: 5036565 },
  { tahun: 2025, periode: "Februari", pendidikan: "SD ke Bawah", jenisKelamin: "Perempuan", upah: 1269028 },
  { tahun: 2025, periode: "Februari", pendidikan: "SMP", jenisKelamin: "Perempuan", upah: 1809860 },
  { tahun: 2025, periode: "Februari", pendidikan: "SMA Umum", jenisKelamin: "Perempuan", upah: 2192347 },
  { tahun: 2025, periode: "Februari", pendidikan: "SMA Kejuruan", jenisKelamin: "Perempuan", upah: 2308621 },
  { tahun: 2025, periode: "Februari", pendidikan: "Diploma I/II/III", jenisKelamin: "Perempuan", upah: 3238558 },
  { tahun: 2025, periode: "Februari", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Perempuan", upah: 3746868 },
  { tahun: 2025, periode: "Februari", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2073275 },
  { tahun: 2025, periode: "Februari", pendidikan: "SMP", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2481444 },
  { tahun: 2025, periode: "Februari", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2982835 },
  { tahun: 2025, periode: "Februari", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2965677 },
  { tahun: 2025, periode: "Februari", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3890826 },
  { tahun: 2025, periode: "Februari", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4350202 },

  // AGUSTUS 2025
  { tahun: 2025, periode: "Agustus", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki", upah: 2458735 },
  { tahun: 2025, periode: "Agustus", pendidikan: "SMP", jenisKelamin: "Laki-Laki", upah: 2739732 },
  { tahun: 2025, periode: "Agustus", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki", upah: 3504935 },
  { tahun: 2025, periode: "Agustus", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki", upah: 3475834 },
  { tahun: 2025, periode: "Agustus", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki", upah: 5570019 },
  { tahun: 2025, periode: "Agustus", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki", upah: 5675049 },
  { tahun: 2025, periode: "Agustus", pendidikan: "SD ke Bawah", jenisKelamin: "Perempuan", upah: 1530696 },
  { tahun: 2025, periode: "Agustus", pendidikan: "SMP", jenisKelamin: "Perempuan", upah: 1832502 },
  { tahun: 2025, periode: "Agustus", pendidikan: "SMA Umum", jenisKelamin: "Perempuan", upah: 2388199 },
  { tahun: 2025, periode: "Agustus", pendidikan: "SMA Kejuruan", jenisKelamin: "Perempuan", upah: 2707029 },
  { tahun: 2025, periode: "Agustus", pendidikan: "Diploma I/II/III", jenisKelamin: "Perempuan", upah: 3628700 },
  { tahun: 2025, periode: "Agustus", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Perempuan", upah: 4033781 },
  { tahun: 2025, periode: "Agustus", pendidikan: "SD ke Bawah", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2187199 },
  { tahun: 2025, periode: "Agustus", pendidikan: "SMP", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2482817 },
  { tahun: 2025, periode: "Agustus", pendidikan: "SMA Umum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3149687 },
  { tahun: 2025, periode: "Agustus", pendidikan: "SMA Kejuruan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3256604 },
  { tahun: 2025, periode: "Agustus", pendidikan: "Diploma I/II/III", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4500603 },
  { tahun: 2025, periode: "Agustus", pendidikan: "DIV/S1/S2/S3", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4804860 }
];

// ============================================
// DATA KELOMPOK UMUR LENGKAP (6 periode, 3 gender)
// ============================================
const dataUmur = [
  // FEBRUARI 2023 - Laki-Laki
  { tahun: 2023, periode: "Februari", umur: "15-19", jenisKelamin: "Laki-Laki", upah: 1893529 },
  { tahun: 2023, periode: "Februari", umur: "20-24", jenisKelamin: "Laki-Laki", upah: 2447247 },
  { tahun: 2023, periode: "Februari", umur: "25-29", jenisKelamin: "Laki-Laki", upah: 2826696 },
  { tahun: 2023, periode: "Februari", umur: "30-34", jenisKelamin: "Laki-Laki", upah: 3217400 },
  { tahun: 2023, periode: "Februari", umur: "35-39", jenisKelamin: "Laki-Laki", upah: 3568522 },
  { tahun: 2023, periode: "Februari", umur: "40-44", jenisKelamin: "Laki-Laki", upah: 3694902 },
  { tahun: 2023, periode: "Februari", umur: "45-49", jenisKelamin: "Laki-Laki", upah: 3667149 },
  { tahun: 2023, periode: "Februari", umur: "50-54", jenisKelamin: "Laki-Laki", upah: 3999054 },
  { tahun: 2023, periode: "Februari", umur: "55-59", jenisKelamin: "Laki-Laki", upah: 3899094 },
  { tahun: 2023, periode: "Februari", umur: "60+", jenisKelamin: "Laki-Laki", upah: 2716213 },
  // FEBRUARI 2023 - Perempuan
  { tahun: 2023, periode: "Februari", umur: "15-19", jenisKelamin: "Perempuan", upah: 1602579 },
  { tahun: 2023, periode: "Februari", umur: "20-24", jenisKelamin: "Perempuan", upah: 2121006 },
  { tahun: 2023, periode: "Februari", umur: "25-29", jenisKelamin: "Perempuan", upah: 2332750 },
  { tahun: 2023, periode: "Februari", umur: "30-34", jenisKelamin: "Perempuan", upah: 2419375 },
  { tahun: 2023, periode: "Februari", umur: "35-39", jenisKelamin: "Perempuan", upah: 2511314 },
  { tahun: 2023, periode: "Februari", umur: "40-44", jenisKelamin: "Perempuan", upah: 2662618 },
  { tahun: 2023, periode: "Februari", umur: "45-49", jenisKelamin: "Perempuan", upah: 2653640 },
  { tahun: 2023, periode: "Februari", umur: "50-54", jenisKelamin: "Perempuan", upah: 2996701 },
  { tahun: 2023, periode: "Februari", umur: "55-59", jenisKelamin: "Perempuan", upah: 3079114 },
  { tahun: 2023, periode: "Februari", umur: "60+", jenisKelamin: "Perempuan", upah: 1401044 },
  // FEBRUARI 2023 - Gabungan
  { tahun: 2023, periode: "Februari", umur: "15-19", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1764800 },
  { tahun: 2023, periode: "Februari", umur: "20-24", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2311432 },
  { tahun: 2023, periode: "Februari", umur: "25-29", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2649437 },
  { tahun: 2023, periode: "Februari", umur: "30-34", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2960917 },
  { tahun: 2023, periode: "Februari", umur: "35-39", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3225141 },
  { tahun: 2023, periode: "Februari", umur: "40-44", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3323249 },
  { tahun: 2023, periode: "Februari", umur: "45-49", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3333395 },
  { tahun: 2023, periode: "Februari", umur: "50-54", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3656310 },
  { tahun: 2023, periode: "Februari", umur: "55-59", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3613046 },
  { tahun: 2023, periode: "Februari", umur: "60+", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2314207 },

  // AGUSTUS 2023 - Laki-Laki
  { tahun: 2023, periode: "Agustus", umur: "15-19", jenisKelamin: "Laki-Laki", upah: 1966526 },
  { tahun: 2023, periode: "Agustus", umur: "20-24", jenisKelamin: "Laki-Laki", upah: 2567617 },
  { tahun: 2023, periode: "Agustus", umur: "25-29", jenisKelamin: "Laki-Laki", upah: 3038453 },
  { tahun: 2023, periode: "Agustus", umur: "30-34", jenisKelamin: "Laki-Laki", upah: 3417997 },
  { tahun: 2023, periode: "Agustus", umur: "35-39", jenisKelamin: "Laki-Laki", upah: 3740901 },
  { tahun: 2023, periode: "Agustus", umur: "40-44", jenisKelamin: "Laki-Laki", upah: 3918268 },
  { tahun: 2023, periode: "Agustus", umur: "45-49", jenisKelamin: "Laki-Laki", upah: 4108065 },
  { tahun: 2023, periode: "Agustus", umur: "50-54", jenisKelamin: "Laki-Laki", upah: 4231106 },
  { tahun: 2023, periode: "Agustus", umur: "55-59", jenisKelamin: "Laki-Laki", upah: 4072093 },
  { tahun: 2023, periode: "Agustus", umur: "60+", jenisKelamin: "Laki-Laki", upah: 3248388 },
  // AGUSTUS 2023 - Perempuan
  { tahun: 2023, periode: "Agustus", umur: "15-19", jenisKelamin: "Perempuan", upah: 1680317 },
  { tahun: 2023, periode: "Agustus", umur: "20-24", jenisKelamin: "Perempuan", upah: 2214005 },
  { tahun: 2023, periode: "Agustus", umur: "25-29", jenisKelamin: "Perempuan", upah: 2555596 },
  { tahun: 2023, periode: "Agustus", umur: "30-34", jenisKelamin: "Perempuan", upah: 2737094 },
  { tahun: 2023, periode: "Agustus", umur: "35-39", jenisKelamin: "Perempuan", upah: 2837829 },
  { tahun: 2023, periode: "Agustus", umur: "40-44", jenisKelamin: "Perempuan", upah: 2860297 },
  { tahun: 2023, periode: "Agustus", umur: "45-49", jenisKelamin: "Perempuan", upah: 2874197 },
  { tahun: 2023, periode: "Agustus", umur: "50-54", jenisKelamin: "Perempuan", upah: 3233495 },
  { tahun: 2023, periode: "Agustus", umur: "55-59", jenisKelamin: "Perempuan", upah: 3429795 },
  { tahun: 2023, periode: "Agustus", umur: "60+", jenisKelamin: "Perempuan", upah: 1616782 },
  // AGUSTUS 2023 - Gabungan
  { tahun: 2023, periode: "Agustus", umur: "15-19", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1832683 },
  { tahun: 2023, periode: "Agustus", umur: "20-24", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2416063 },
  { tahun: 2023, periode: "Agustus", umur: "25-29", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2862566 },
  { tahun: 2023, periode: "Agustus", umur: "30-34", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3197620 },
  { tahun: 2023, periode: "Agustus", umur: "35-39", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3449484 },
  { tahun: 2023, periode: "Agustus", umur: "40-44", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3566012 },
  { tahun: 2023, periode: "Agustus", umur: "45-49", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3704483 },
  { tahun: 2023, periode: "Agustus", umur: "50-54", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3908209 },
  { tahun: 2023, periode: "Agustus", umur: "55-59", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3850635 },
  { tahun: 2023, periode: "Agustus", umur: "60+", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2772678 },

  // FEBRUARI 2024 - Laki-Laki
  { tahun: 2024, periode: "Februari", umur: "15-19", jenisKelamin: "Laki-Laki", upah: 1804509 },
  { tahun: 2024, periode: "Februari", umur: "20-24", jenisKelamin: "Laki-Laki", upah: 2423458 },
  { tahun: 2024, periode: "Februari", umur: "25-29", jenisKelamin: "Laki-Laki", upah: 3009612 },
  { tahun: 2024, periode: "Februari", umur: "30-34", jenisKelamin: "Laki-Laki", upah: 3251315 },
  { tahun: 2024, periode: "Februari", umur: "35-39", jenisKelamin: "Laki-Laki", upah: 3594108 },
  { tahun: 2024, periode: "Februari", umur: "40-44", jenisKelamin: "Laki-Laki", upah: 3756403 },
  { tahun: 2024, periode: "Februari", umur: "45-49", jenisKelamin: "Laki-Laki", upah: 3896229 },
  { tahun: 2024, periode: "Februari", umur: "50-54", jenisKelamin: "Laki-Laki", upah: 4124829 },
  { tahun: 2024, periode: "Februari", umur: "55-59", jenisKelamin: "Laki-Laki", upah: 3892651 },
  { tahun: 2024, periode: "Februari", umur: "60+", jenisKelamin: "Laki-Laki", upah: 2563914 },
  // FEBRUARI 2024 - Perempuan
  { tahun: 2024, periode: "Februari", umur: "15-19", jenisKelamin: "Perempuan", upah: 1538908 },
  { tahun: 2024, periode: "Februari", umur: "20-24", jenisKelamin: "Perempuan", upah: 2095009 },
  { tahun: 2024, periode: "Februari", umur: "25-29", jenisKelamin: "Perempuan", upah: 2644682 },
  { tahun: 2024, periode: "Februari", umur: "30-34", jenisKelamin: "Perempuan", upah: 2554151 },
  { tahun: 2024, periode: "Februari", umur: "35-39", jenisKelamin: "Perempuan", upah: 2587829 },
  { tahun: 2024, periode: "Februari", umur: "40-44", jenisKelamin: "Perempuan", upah: 2877468 },
  { tahun: 2024, periode: "Februari", umur: "45-49", jenisKelamin: "Perempuan", upah: 2913656 },
  { tahun: 2024, periode: "Februari", umur: "50-54", jenisKelamin: "Perempuan", upah: 3272701 },
  { tahun: 2024, periode: "Februari", umur: "55-59", jenisKelamin: "Perempuan", upah: 3410936 },
  { tahun: 2024, periode: "Februari", umur: "60+", jenisKelamin: "Perempuan", upah: 1611397 },
  // FEBRUARI 2024 - Gabungan
  { tahun: 2024, periode: "Februari", umur: "15-19", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1678609 },
  { tahun: 2024, periode: "Februari", umur: "20-24", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2278073 },
  { tahun: 2024, periode: "Februari", umur: "25-29", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2880988 },
  { tahun: 2024, periode: "Februari", umur: "30-34", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3027008 },
  { tahun: 2024, periode: "Februari", umur: "35-39", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3258311 },
  { tahun: 2024, periode: "Februari", umur: "40-44", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3463287 },
  { tahun: 2024, periode: "Februari", umur: "45-49", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3571819 },
  { tahun: 2024, periode: "Februari", umur: "50-54", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3829590 },
  { tahun: 2024, periode: "Februari", umur: "55-59", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3722747 },
  { tahun: 2024, periode: "Februari", umur: "60+", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2284357 },

  // AGUSTUS 2024 - Laki-Laki
  { tahun: 2024, periode: "Agustus", umur: "15-19", jenisKelamin: "Laki-Laki", upah: 1985186 },
  { tahun: 2024, periode: "Agustus", umur: "20-24", jenisKelamin: "Laki-Laki", upah: 2573387 },
  { tahun: 2024, periode: "Agustus", umur: "25-29", jenisKelamin: "Laki-Laki", upah: 3092744 },
  { tahun: 2024, periode: "Agustus", umur: "30-34", jenisKelamin: "Laki-Laki", upah: 3589442 },
  { tahun: 2024, periode: "Agustus", umur: "35-39", jenisKelamin: "Laki-Laki", upah: 3923971 },
  { tahun: 2024, periode: "Agustus", umur: "40-44", jenisKelamin: "Laki-Laki", upah: 3990221 },
  { tahun: 2024, periode: "Agustus", umur: "45-49", jenisKelamin: "Laki-Laki", upah: 4110009 },
  { tahun: 2024, periode: "Agustus", umur: "50-54", jenisKelamin: "Laki-Laki", upah: 4257022 },
  { tahun: 2024, periode: "Agustus", umur: "55-59", jenisKelamin: "Laki-Laki", upah: 4171814 },
  { tahun: 2024, periode: "Agustus", umur: "60+", jenisKelamin: "Laki-Laki", upah: 3045700 },
  // AGUSTUS 2024 - Perempuan
  { tahun: 2024, periode: "Agustus", umur: "15-19", jenisKelamin: "Perempuan", upah: 1795024 },
  { tahun: 2024, periode: "Agustus", umur: "20-24", jenisKelamin: "Perempuan", upah: 2263490 },
  { tahun: 2024, periode: "Agustus", umur: "25-29", jenisKelamin: "Perempuan", upah: 2704835 },
  { tahun: 2024, periode: "Agustus", umur: "30-34", jenisKelamin: "Perempuan", upah: 2967250 },
  { tahun: 2024, periode: "Agustus", umur: "35-39", jenisKelamin: "Perempuan", upah: 3013079 },
  { tahun: 2024, periode: "Agustus", umur: "40-44", jenisKelamin: "Perempuan", upah: 3024253 },
  { tahun: 2024, periode: "Agustus", umur: "45-49", jenisKelamin: "Perempuan", upah: 3003699 },
  { tahun: 2024, periode: "Agustus", umur: "50-54", jenisKelamin: "Perempuan", upah: 3244417 },
  { tahun: 2024, periode: "Agustus", umur: "55-59", jenisKelamin: "Perempuan", upah: 3467989 },
  { tahun: 2024, periode: "Agustus", umur: "60+", jenisKelamin: "Perempuan", upah: 1669230 },
  // AGUSTUS 2024 - Gabungan
  { tahun: 2024, periode: "Agustus", umur: "15-19", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1899846 },
  { tahun: 2024, periode: "Agustus", umur: "20-24", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2438093 },
  { tahun: 2024, periode: "Agustus", umur: "25-29", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2951664 },
  { tahun: 2024, periode: "Agustus", umur: "30-34", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3392392 },
  { tahun: 2024, periode: "Agustus", umur: "35-39", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3627292 },
  { tahun: 2024, periode: "Agustus", umur: "40-44", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3671374 },
  { tahun: 2024, periode: "Agustus", umur: "45-49", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3735852 },
  { tahun: 2024, periode: "Agustus", umur: "50-54", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3926132 },
  { tahun: 2024, periode: "Agustus", umur: "55-59", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3930678 },
  { tahun: 2024, periode: "Agustus", umur: "60+", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2630986 },

  // FEBRUARI 2025 - Laki-Laki
  { tahun: 2025, periode: "Februari", umur: "15-19", jenisKelamin: "Laki-Laki", upah: 2010112 },
  { tahun: 2025, periode: "Februari", umur: "20-24", jenisKelamin: "Laki-Laki", upah: 2573221 },
  { tahun: 2025, periode: "Februari", umur: "25-29", jenisKelamin: "Laki-Laki", upah: 3142100 },
  { tahun: 2025, periode: "Februari", umur: "30-34", jenisKelamin: "Laki-Laki", upah: 3357596 },
  { tahun: 2025, periode: "Februari", umur: "35-39", jenisKelamin: "Laki-Laki", upah: 3667696 },
  { tahun: 2025, periode: "Februari", umur: "40-44", jenisKelamin: "Laki-Laki", upah: 3662319 },
  { tahun: 2025, periode: "Februari", umur: "45-49", jenisKelamin: "Laki-Laki", upah: 4004225 },
  { tahun: 2025, periode: "Februari", umur: "50-54", jenisKelamin: "Laki-Laki", upah: 3801906 },
  { tahun: 2025, periode: "Februari", umur: "55-59", jenisKelamin: "Laki-Laki", upah: 3705050 },
  { tahun: 2025, periode: "Februari", umur: "60+", jenisKelamin: "Laki-Laki", upah: 2643067 },
  // FEBRUARI 2025 - Perempuan
  { tahun: 2025, periode: "Februari", umur: "15-19", jenisKelamin: "Perempuan", upah: 1817435 },
  { tahun: 2025, periode: "Februari", umur: "20-24", jenisKelamin: "Perempuan", upah: 2209773 },
  { tahun: 2025, periode: "Februari", umur: "25-29", jenisKelamin: "Perempuan", upah: 2529779 },
  { tahun: 2025, periode: "Februari", umur: "30-34", jenisKelamin: "Perempuan", upah: 2551394 },
  { tahun: 2025, periode: "Februari", umur: "35-39", jenisKelamin: "Perempuan", upah: 2799320 },
  { tahun: 2025, periode: "Februari", umur: "40-44", jenisKelamin: "Perempuan", upah: 2855543 },
  { tahun: 2025, periode: "Februari", umur: "45-49", jenisKelamin: "Perempuan", upah: 2748109 },
  { tahun: 2025, periode: "Februari", umur: "50-54", jenisKelamin: "Perempuan", upah: 3176998 },
  { tahun: 2025, periode: "Februari", umur: "55-59", jenisKelamin: "Perempuan", upah: 3401725 },
  { tahun: 2025, periode: "Februari", umur: "60+", jenisKelamin: "Perempuan", upah: 1979782 },
  // FEBRUARI 2025 - Gabungan
  { tahun: 2025, periode: "Februari", umur: "15-19", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1917807 },
  { tahun: 2025, periode: "Februari", umur: "20-24", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2411408 },
  { tahun: 2025, periode: "Februari", umur: "25-29", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2912764 },
  { tahun: 2025, periode: "Februari", umur: "30-34", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3091360 },
  { tahun: 2025, periode: "Februari", umur: "35-39", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3372983 },
  { tahun: 2025, periode: "Februari", umur: "40-44", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3394391 },
  { tahun: 2025, periode: "Februari", umur: "45-49", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3580228 },
  { tahun: 2025, periode: "Februari", umur: "50-54", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3590779 },
  { tahun: 2025, periode: "Februari", umur: "55-59", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3599129 },
  { tahun: 2025, periode: "Februari", umur: "60+", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2444927 },

  // AGUSTUS 2025 - Laki-Laki
  { tahun: 2025, periode: "Agustus", umur: "15-19", jenisKelamin: "Laki-Laki", upah: 2172685 },
  { tahun: 2025, periode: "Agustus", umur: "20-24", jenisKelamin: "Laki-Laki", upah: 2739351 },
  { tahun: 2025, periode: "Agustus", umur: "25-29", jenisKelamin: "Laki-Laki", upah: 3273680 },
  { tahun: 2025, periode: "Agustus", umur: "30-34", jenisKelamin: "Laki-Laki", upah: 3604948 },
  { tahun: 2025, periode: "Agustus", umur: "35-39", jenisKelamin: "Laki-Laki", upah: 3893265 },
  { tahun: 2025, periode: "Agustus", umur: "40-44", jenisKelamin: "Laki-Laki", upah: 3991914 },
  { tahun: 2025, periode: "Agustus", umur: "45-49", jenisKelamin: "Laki-Laki", upah: 4181802 },
  { tahun: 2025, periode: "Agustus", umur: "50-54", jenisKelamin: "Laki-Laki", upah: 4303596 },
  { tahun: 2025, periode: "Agustus", umur: "55-59", jenisKelamin: "Laki-Laki", upah: 3944260 },
  { tahun: 2025, periode: "Agustus", umur: "60+", jenisKelamin: "Laki-Laki", upah: 2844051 },
  // AGUSTUS 2025 - Perempuan
  { tahun: 2025, periode: "Agustus", umur: "15-19", jenisKelamin: "Perempuan", upah: 1829883 },
  { tahun: 2025, periode: "Agustus", umur: "20-24", jenisKelamin: "Perempuan", upah: 2414396 },
  { tahun: 2025, periode: "Agustus", umur: "25-29", jenisKelamin: "Perempuan", upah: 2874233 },
  { tahun: 2025, periode: "Agustus", umur: "30-34", jenisKelamin: "Perempuan", upah: 3033999 },
  { tahun: 2025, periode: "Agustus", umur: "35-39", jenisKelamin: "Perempuan", upah: 3056083 },
  { tahun: 2025, periode: "Agustus", umur: "40-44", jenisKelamin: "Perempuan", upah: 3080555 },
  { tahun: 2025, periode: "Agustus", umur: "45-49", jenisKelamin: "Perempuan", upah: 3152117 },
  { tahun: 2025, periode: "Agustus", umur: "50-54", jenisKelamin: "Perempuan", upah: 3151761 },
  { tahun: 2025, periode: "Agustus", umur: "55-59", jenisKelamin: "Perempuan", upah: 3588930 },
  { tahun: 2025, periode: "Agustus", umur: "60+", jenisKelamin: "Perempuan", upah: 1801184 },
  // AGUSTUS 2025 - Gabungan
  { tahun: 2025, periode: "Agustus", umur: "15-19", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2016352 },
  { tahun: 2025, periode: "Agustus", umur: "20-24", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2598018 },
  { tahun: 2025, periode: "Agustus", umur: "25-29", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3123993 },
  { tahun: 2025, periode: "Agustus", umur: "30-34", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3415148 },
  { tahun: 2025, periode: "Agustus", umur: "35-39", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3616348 },
  { tahun: 2025, periode: "Agustus", umur: "40-44", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3683485 },
  { tahun: 2025, periode: "Agustus", umur: "45-49", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3842679 },
  { tahun: 2025, periode: "Agustus", umur: "50-54", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3922659 },
  { tahun: 2025, periode: "Agustus", umur: "55-59", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3823919 },
  { tahun: 2025, periode: "Agustus", umur: "60+", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2534895 }
];

// ============================================
// DATA LAPANGAN USAHA LENGKAP (6 periode, 3 gender)
// ============================================
const dataUsaha = [
  // FEBRUARI 2023
  { tahun: 2023, periode: "Februari", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki", upah: 2226655 },
  { tahun: 2023, periode: "Februari", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki", upah: 4599829 },
  { tahun: 2023, periode: "Februari", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki", upah: 3263021 },
  { tahun: 2023, periode: "Februari", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki", upah: 4333824 },
  { tahun: 2023, periode: "Februari", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki", upah: 2696372 },
  { tahun: 2023, periode: "Februari", usaha: "Konstruksi", jenisKelamin: "Laki-Laki", upah: 3000968 },
  { tahun: 2023, periode: "Februari", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki", upah: 2634031 },
  { tahun: 2023, periode: "Februari", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki", upah: 3564555 },
  { tahun: 2023, periode: "Februari", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki", upah: 2540950 },
  { tahun: 2023, periode: "Februari", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki", upah: 4455674 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki", upah: 4906169 },
  { tahun: 2023, periode: "Februari", usaha: "Real Estat", jenisKelamin: "Laki-Laki", upah: 5132904 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki", upah: 3573871 },
  { tahun: 2023, periode: "Februari", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki", upah: 4072640 },
  { tahun: 2023, periode: "Februari", usaha: "Pendidikan", jenisKelamin: "Laki-Laki", upah: 2903432 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki", upah: 4193059 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki", upah: 2359500 },
  { tahun: 2023, periode: "Februari", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Perempuan", upah: 1457707 },
  { tahun: 2023, periode: "Februari", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Perempuan", upah: 4435014 },
  { tahun: 2023, periode: "Februari", usaha: "Industri Pengolahan", jenisKelamin: "Perempuan", upah: 2415364 },
  { tahun: 2023, periode: "Februari", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Perempuan", upah: 3580952 },
  { tahun: 2023, periode: "Februari", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Perempuan", upah: 2147967 },
  { tahun: 2023, periode: "Februari", usaha: "Konstruksi", jenisKelamin: "Perempuan", upah: 5057451 },
  { tahun: 2023, periode: "Februari", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Perempuan", upah: 2241471 },
  { tahun: 2023, periode: "Februari", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Perempuan", upah: 3804636 },
  { tahun: 2023, periode: "Februari", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Perempuan", upah: 1712244 },
  { tahun: 2023, periode: "Februari", usaha: "Informasi dan Komunikasi", jenisKelamin: "Perempuan", upah: 4097641 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Perempuan", upah: 4612313 },
  { tahun: 2023, periode: "Februari", usaha: "Real Estat", jenisKelamin: "Perempuan", upah: 3291107 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Perempuan", upah: 3478468 },
  { tahun: 2023, periode: "Februari", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Perempuan", upah: 3434639 },
  { tahun: 2023, periode: "Februari", usaha: "Pendidikan", jenisKelamin: "Perempuan", upah: 2223403 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Perempuan", upah: 3248856 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Perempuan", upah: 1445751 },
  { tahun: 2023, periode: "Februari", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2062328 },
  { tahun: 2023, periode: "Februari", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4591764 },
  { tahun: 2023, periode: "Februari", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2963061 },
  { tahun: 2023, periode: "Februari", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4261802 },
  { tahun: 2023, periode: "Februari", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2605373 },
  { tahun: 2023, periode: "Februari", usaha: "Konstruksi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3050337 },
  { tahun: 2023, periode: "Februari", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2496098 },
  { tahun: 2023, periode: "Februari", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3583428 },
  { tahun: 2023, periode: "Februari", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2145400 },
  { tahun: 2023, periode: "Februari", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4365911 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4811289 },
  { tahun: 2023, periode: "Februari", usaha: "Real Estat", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4824840 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3553175 },
  { tahun: 2023, periode: "Februari", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3880060 },
  { tahun: 2023, periode: "Februari", usaha: "Pendidikan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2473647 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3556947 },
  { tahun: 2023, periode: "Februari", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1790306 },

  // AGUSTUS 2023
  { tahun: 2023, periode: "Agustus", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki", upah: 2527078 },
  { tahun: 2023, periode: "Agustus", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki", upah: 4760357 },
  { tahun: 2023, periode: "Agustus", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki", upah: 3555385 },
  { tahun: 2023, periode: "Agustus", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki", upah: 4310145 },
  { tahun: 2023, periode: "Agustus", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki", upah: 3371817 },
  { tahun: 2023, periode: "Agustus", usaha: "Konstruksi", jenisKelamin: "Laki-Laki", upah: 3098595 },
  { tahun: 2023, periode: "Agustus", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki", upah: 2992429 },
  { tahun: 2023, periode: "Agustus", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki", upah: 3768940 },
  { tahun: 2023, periode: "Agustus", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki", upah: 2865152 },
  { tahun: 2023, periode: "Agustus", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki", upah: 5465181 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki", upah: 5234744 },
  { tahun: 2023, periode: "Agustus", usaha: "Real Estat", jenisKelamin: "Laki-Laki", upah: 4162071 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki", upah: 4051145 },
  { tahun: 2023, periode: "Agustus", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki", upah: 4224970 },
  { tahun: 2023, periode: "Agustus", usaha: "Pendidikan", jenisKelamin: "Laki-Laki", upah: 3141409 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki", upah: 4180418 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki", upah: 2437750 },
  { tahun: 2023, periode: "Agustus", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Perempuan", upah: 1654096 },
  { tahun: 2023, periode: "Agustus", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Perempuan", upah: 5450564 },
  { tahun: 2023, periode: "Agustus", usaha: "Industri Pengolahan", jenisKelamin: "Perempuan", upah: 2581398 },
  { tahun: 2023, periode: "Agustus", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Perempuan", upah: 4860266 },
  { tahun: 2023, periode: "Agustus", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Perempuan", upah: 1926346 },
  { tahun: 2023, periode: "Agustus", usaha: "Konstruksi", jenisKelamin: "Perempuan", upah: 4619283 },
  { tahun: 2023, periode: "Agustus", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Perempuan", upah: 2400316 },
  { tahun: 2023, periode: "Agustus", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Perempuan", upah: 4112939 },
  { tahun: 2023, periode: "Agustus", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Perempuan", upah: 1898452 },
  { tahun: 2023, periode: "Agustus", usaha: "Informasi dan Komunikasi", jenisKelamin: "Perempuan", upah: 4340691 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Perempuan", upah: 4877040 },
  { tahun: 2023, periode: "Agustus", usaha: "Real Estat", jenisKelamin: "Perempuan", upah: 4526627 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Perempuan", upah: 4006924 },
  { tahun: 2023, periode: "Agustus", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Perempuan", upah: 3388962 },
  { tahun: 2023, periode: "Agustus", usaha: "Pendidikan", jenisKelamin: "Perempuan", upah: 2455945 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Perempuan", upah: 3423804 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Perempuan", upah: 1510665 },
  { tahun: 2023, periode: "Agustus", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2374788 },
  { tahun: 2023, periode: "Agustus", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4795266 },
  { tahun: 2023, periode: "Agustus", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3204880 },
  { tahun: 2023, periode: "Agustus", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4357011 },
  { tahun: 2023, periode: "Agustus", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3153575 },
  { tahun: 2023, periode: "Agustus", usaha: "Konstruksi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3144676 },
  { tahun: 2023, periode: "Agustus", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2786349 },
  { tahun: 2023, periode: "Agustus", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3793465 },
  { tahun: 2023, periode: "Agustus", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2424909 },
  { tahun: 2023, periode: "Agustus", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 5125818 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 5110190 },
  { tahun: 2023, periode: "Agustus", usaha: "Real Estat", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4255738 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4040138 },
  { tahun: 2023, periode: "Agustus", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3967128 },
  { tahun: 2023, periode: "Agustus", usaha: "Pendidikan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2704818 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3670913 },
  { tahun: 2023, periode: "Agustus", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1869207 },

  // FEBRUARI 2024
  { tahun: 2024, periode: "Februari", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki", upah: 2378541 },
  { tahun: 2024, periode: "Februari", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki", upah: 4985884 },
  { tahun: 2024, periode: "Februari", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki", upah: 3371660 },
  { tahun: 2024, periode: "Februari", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki", upah: 4830799 },
  { tahun: 2024, periode: "Februari", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki", upah: 2779172 },
  { tahun: 2024, periode: "Februari", usaha: "Konstruksi", jenisKelamin: "Laki-Laki", upah: 2906907 },
  { tahun: 2024, periode: "Februari", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki", upah: 2699833 },
  { tahun: 2024, periode: "Februari", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki", upah: 3645410 },
  { tahun: 2024, periode: "Februari", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki", upah: 2642187 },
  { tahun: 2024, periode: "Februari", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki", upah: 4615895 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki", upah: 5060015 },
  { tahun: 2024, periode: "Februari", usaha: "Real Estat", jenisKelamin: "Laki-Laki", upah: 4276480 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki", upah: 3656706 },
  { tahun: 2024, periode: "Februari", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki", upah: 3855876 },
  { tahun: 2024, periode: "Februari", usaha: "Pendidikan", jenisKelamin: "Laki-Laki", upah: 3399324 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki", upah: 3558441 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki", upah: 2296185 },
  { tahun: 2024, periode: "Februari", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Perempuan", upah: 1556723 },
  { tahun: 2024, periode: "Februari", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Perempuan", upah: 3932950 },
  { tahun: 2024, periode: "Februari", usaha: "Industri Pengolahan", jenisKelamin: "Perempuan", upah: 2418389 },
  { tahun: 2024, periode: "Februari", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Perempuan", upah: 5218453 },
  { tahun: 2024, periode: "Februari", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Perempuan", upah: 2193603 },
  { tahun: 2024, periode: "Februari", usaha: "Konstruksi", jenisKelamin: "Perempuan", upah: 4416534 },
  { tahun: 2024, periode: "Februari", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Perempuan", upah: 2244215 },
  { tahun: 2024, periode: "Februari", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Perempuan", upah: 3500487 },
  { tahun: 2024, periode: "Februari", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Perempuan", upah: 1763048 },
  { tahun: 2024, periode: "Februari", usaha: "Informasi dan Komunikasi", jenisKelamin: "Perempuan", upah: 5137770 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Perempuan", upah: 5324965 },
  { tahun: 2024, periode: "Februari", usaha: "Real Estat", jenisKelamin: "Perempuan", upah: 4388501 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Perempuan", upah: 3950869 },
  { tahun: 2024, periode: "Februari", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Perempuan", upah: 3268984 },
  { tahun: 2024, periode: "Februari", usaha: "Pendidikan", jenisKelamin: "Perempuan", upah: 2525257 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Perempuan", upah: 3223574 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Perempuan", upah: 1412422 },
  { tahun: 2024, periode: "Februari", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2236045 },
  { tahun: 2024, periode: "Februari", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4944886 },
  { tahun: 2024, periode: "Februari", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3026413 },
  { tahun: 2024, periode: "Februari", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4853131 },
  { tahun: 2024, periode: "Februari", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2692899 },
  { tahun: 2024, periode: "Februari", usaha: "Konstruksi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2945227 },
  { tahun: 2024, periode: "Februari", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2544248 },
  { tahun: 2024, periode: "Februari", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3631764 },
  { tahun: 2024, periode: "Februari", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2240980 },
  { tahun: 2024, periode: "Februari", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4736936 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 5154872 },
  { tahun: 2024, periode: "Februari", usaha: "Real Estat", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4313920 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3725742 },
  { tahun: 2024, periode: "Februari", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3670645 },
  { tahun: 2024, periode: "Februari", usaha: "Pendidikan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2843321 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3350737 },
  { tahun: 2024, periode: "Februari", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1744402 },

  // AGUSTUS 2024
  { tahun: 2024, periode: "Agustus", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki", upah: 2552934 },
  { tahun: 2024, periode: "Agustus", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki", upah: 5221394 },
  { tahun: 2024, periode: "Agustus", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki", upah: 3590047 },
  { tahun: 2024, periode: "Agustus", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki", upah: 4791492 },
  { tahun: 2024, periode: "Agustus", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki", upah: 3012698 },
  { tahun: 2024, periode: "Agustus", usaha: "Konstruksi", jenisKelamin: "Laki-Laki", upah: 3247607 },
  { tahun: 2024, periode: "Agustus", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki", upah: 3019675 },
  { tahun: 2024, periode: "Agustus", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki", upah: 3945597 },
  { tahun: 2024, periode: "Agustus", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki", upah: 2844884 },
  { tahun: 2024, periode: "Agustus", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki", upah: 5375488 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki", upah: 5199778 },
  { tahun: 2024, periode: "Agustus", usaha: "Real Estat", jenisKelamin: "Laki-Laki", upah: 4117886 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki", upah: 4129475 },
  { tahun: 2024, periode: "Agustus", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki", upah: 4359956 },
  { tahun: 2024, periode: "Agustus", usaha: "Pendidikan", jenisKelamin: "Laki-Laki", upah: 3324012 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki", upah: 4085038 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki", upah: 2638973 },
  { tahun: 2024, periode: "Agustus", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Perempuan", upah: 1731060 },
  { tahun: 2024, periode: "Agustus", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Perempuan", upah: 5362489 },
  { tahun: 2024, periode: "Agustus", usaha: "Industri Pengolahan", jenisKelamin: "Perempuan", upah: 2634900 },
  { tahun: 2024, periode: "Agustus", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Perempuan", upah: 5233246 },
  { tahun: 2024, periode: "Agustus", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Perempuan", upah: 2629157 },
  { tahun: 2024, periode: "Agustus", usaha: "Konstruksi", jenisKelamin: "Perempuan", upah: 4850647 },
  { tahun: 2024, periode: "Agustus", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Perempuan", upah: 2518451 },
  { tahun: 2024, periode: "Agustus", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Perempuan", upah: 4310221 },
  { tahun: 2024, periode: "Agustus", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Perempuan", upah: 1975516 },
  { tahun: 2024, periode: "Agustus", usaha: "Informasi dan Komunikasi", jenisKelamin: "Perempuan", upah: 3981272 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Perempuan", upah: 4893353 },
  { tahun: 2024, periode: "Agustus", usaha: "Real Estat", jenisKelamin: "Perempuan", upah: 4836580 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Perempuan", upah: 4188302 },
  { tahun: 2024, periode: "Agustus", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Perempuan", upah: 3691134 },
  { tahun: 2024, periode: "Agustus", usaha: "Pendidikan", jenisKelamin: "Perempuan", upah: 2595187 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Perempuan", upah: 3678902 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Perempuan", upah: 1587249 },
  { tahun: 2024, periode: "Agustus", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2407712 },
  { tahun: 2024, periode: "Agustus", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki dan Perempuan", upah: 5228542 },
  { tahun: 2024, periode: "Agustus", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3246220 },
  { tahun: 2024, periode: "Agustus", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4832177 },
  { tahun: 2024, periode: "Agustus", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2948558 },
  { tahun: 2024, periode: "Agustus", usaha: "Konstruksi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3293968 },
  { tahun: 2024, periode: "Agustus", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2846680 },
  { tahun: 2024, periode: "Agustus", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3977339 },
  { tahun: 2024, periode: "Agustus", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2439455 },
  { tahun: 2024, periode: "Agustus", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4983257 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 5084220 },
  { tahun: 2024, periode: "Agustus", usaha: "Real Estat", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4297520 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4143964 },
  { tahun: 2024, periode: "Agustus", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4155018 },
  { tahun: 2024, periode: "Agustus", usaha: "Pendidikan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2858783 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3801776 },
  { tahun: 2024, periode: "Agustus", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1992910 },

  // FEBRUARI 2025
  { tahun: 2025, periode: "Februari", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki", upah: 2395065 },
  { tahun: 2025, periode: "Februari", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki", upah: 5062095 },
  { tahun: 2025, periode: "Februari", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki", upah: 3397744 },
  { tahun: 2025, periode: "Februari", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki", upah: 5069623 },
  { tahun: 2025, periode: "Februari", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki", upah: 2949855 },
  { tahun: 2025, periode: "Februari", usaha: "Konstruksi", jenisKelamin: "Laki-Laki", upah: 3199004 },
  { tahun: 2025, periode: "Februari", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki", upah: 2877061 },
  { tahun: 2025, periode: "Februari", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki", upah: 3666716 },
  { tahun: 2025, periode: "Februari", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki", upah: 2856692 },
  { tahun: 2025, periode: "Februari", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki", upah: 4132577 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki", upah: 4768150 },
  { tahun: 2025, periode: "Februari", usaha: "Real Estat", jenisKelamin: "Laki-Laki", upah: 3993942 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki", upah: 3885966 },
  { tahun: 2025, periode: "Februari", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki", upah: 4004930 },
  { tahun: 2025, periode: "Februari", usaha: "Pendidikan", jenisKelamin: "Laki-Laki", upah: 3187002 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki", upah: 3853600 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki", upah: 2533362 },
  { tahun: 2025, periode: "Februari", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Perempuan", upah: 1612151 },
  { tahun: 2025, periode: "Februari", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Perempuan", upah: 5558015 },
  { tahun: 2025, periode: "Februari", usaha: "Industri Pengolahan", jenisKelamin: "Perempuan", upah: 2561037 },
  { tahun: 2025, periode: "Februari", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Perempuan", upah: 4791919 },
  { tahun: 2025, periode: "Februari", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Perempuan", upah: 2590075 },
  { tahun: 2025, periode: "Februari", usaha: "Konstruksi", jenisKelamin: "Perempuan", upah: 3741208 },
  { tahun: 2025, periode: "Februari", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Perempuan", upah: 2319402 },
  { tahun: 2025, periode: "Februari", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Perempuan", upah: 4234357 },
  { tahun: 2025, periode: "Februari", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Perempuan", upah: 1902390 },
  { tahun: 2025, periode: "Februari", usaha: "Informasi dan Komunikasi", jenisKelamin: "Perempuan", upah: 4128927 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Perempuan", upah: 5040044 },
  { tahun: 2025, periode: "Februari", usaha: "Real Estat", jenisKelamin: "Perempuan", upah: 4213440 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Perempuan", upah: 4221858 },
  { tahun: 2025, periode: "Februari", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Perempuan", upah: 3160446 },
  { tahun: 2025, periode: "Februari", usaha: "Pendidikan", jenisKelamin: "Perempuan", upah: 2586305 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Perempuan", upah: 3220290 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Perempuan", upah: 1394518 },
  { tahun: 2025, periode: "Februari", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2247459 },
  { tahun: 2025, periode: "Februari", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki dan Perempuan", upah: 5086094 },
  { tahun: 2025, periode: "Februari", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3090532 },
  { tahun: 2025, periode: "Februari", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki dan Perempuan", upah: 5040313 },
  { tahun: 2025, periode: "Februari", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2906210 },
  { tahun: 2025, periode: "Februari", usaha: "Konstruksi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3209091 },
  { tahun: 2025, periode: "Februari", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2667185 },
  { tahun: 2025, periode: "Februari", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3720086 },
  { tahun: 2025, periode: "Februari", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2424447 },
  { tahun: 2025, periode: "Februari", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4131648 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4878087 },
  { tahun: 2025, periode: "Februari", usaha: "Real Estat", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4042854 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3965419 },
  { tahun: 2025, periode: "Februari", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3758174 },
  { tahun: 2025, periode: "Februari", usaha: "Pendidikan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2794131 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3415963 },
  { tahun: 2025, periode: "Februari", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1808930 },

  // AGUSTUS 2025
  { tahun: 2025, periode: "Agustus", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki", upah: 2658315 },
  { tahun: 2025, periode: "Agustus", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Perempuan", upah: 2042977 },
  { tahun: 2025, periode: "Agustus", usaha: "Pertanian, Kehutanan, dan Perikanan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2540158 },
  { tahun: 2025, periode: "Agustus", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki", upah: 5250036 },
  { tahun: 2025, periode: "Agustus", usaha: "Informasi dan Komunikasi", jenisKelamin: "Perempuan", upah: 5353885 },
  { tahun: 2025, periode: "Agustus", usaha: "Informasi dan Komunikasi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 5278706 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki", upah: 5271357 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Perempuan", upah: 4879821 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Keuangan dan Asuransi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 5116552 },
  { tahun: 2025, periode: "Agustus", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki", upah: 4983259 },
  { tahun: 2025, periode: "Agustus", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Perempuan", upah: 5855692 },
  { tahun: 2025, periode: "Agustus", usaha: "Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin", jenisKelamin: "Laki-Laki dan Perempuan", upah: 5073204 },
  { tahun: 2025, periode: "Agustus", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki", upah: 4988025 },
  { tahun: 2025, periode: "Agustus", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Perempuan", upah: 4909903 },
  { tahun: 2025, periode: "Agustus", usaha: "Pertambangan dan Penggalian", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4983713 },
  { tahun: 2025, periode: "Agustus", usaha: "Real Estat", jenisKelamin: "Laki-Laki", upah: 4324078 },
  { tahun: 2025, periode: "Agustus", usaha: "Real Estat", jenisKelamin: "Perempuan", upah: 4671017 },
  { tahun: 2025, periode: "Agustus", usaha: "Real Estat", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4399016 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki", upah: 4195595 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Perempuan", upah: 4458715 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Profesional dan Perusahaan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4261425 },
  { tahun: 2025, periode: "Agustus", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki", upah: 4090578 },
  { tahun: 2025, periode: "Agustus", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Perempuan", upah: 4144619 },
  { tahun: 2025, periode: "Agustus", usaha: "Pengangkutan dan Pergudangan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4094527 },
  { tahun: 2025, periode: "Agustus", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki", upah: 4650115 },
  { tahun: 2025, periode: "Agustus", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Perempuan", upah: 3927047 },
  { tahun: 2025, periode: "Agustus", usaha: "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 4427234 },
  { tahun: 2025, periode: "Agustus", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki", upah: 3604186 },
  { tahun: 2025, periode: "Agustus", usaha: "Industri Pengolahan", jenisKelamin: "Perempuan", upah: 2705273 },
  { tahun: 2025, periode: "Agustus", usaha: "Industri Pengolahan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3270191 },
  { tahun: 2025, periode: "Agustus", usaha: "Konstruksi", jenisKelamin: "Laki-Laki", upah: 3234543 },
  { tahun: 2025, periode: "Agustus", usaha: "Konstruksi", jenisKelamin: "Perempuan", upah: 3246311 },
  { tahun: 2025, periode: "Agustus", usaha: "Konstruksi", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3234953 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki", upah: 4209832 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Perempuan", upah: 3554635 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Kesehatan dan Kegiatan Sosial", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3750376 },
  { tahun: 2025, periode: "Agustus", usaha: "Pendidikan", jenisKelamin: "Laki-Laki", upah: 3466596 },
  { tahun: 2025, periode: "Agustus", usaha: "Pendidikan", jenisKelamin: "Perempuan", upah: 2816734 },
  { tahun: 2025, periode: "Agustus", usaha: "Pendidikan", jenisKelamin: "Laki-Laki dan Perempuan", upah: 3050755 },
  { tahun: 2025, periode: "Agustus", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki", upah: 3016797 },
  { tahun: 2025, periode: "Agustus", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Perempuan", upah: 2548647 },
  { tahun: 2025, periode: "Agustus", usaha: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Motor", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2839730 },
  { tahun: 2025, periode: "Agustus", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki", upah: 2891332 },
  { tahun: 2025, periode: "Agustus", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Perempuan", upah: 2101419 },
  { tahun: 2025, periode: "Agustus", usaha: "Penyediaan Akomodasi dan Makan Minum", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2547160 },
  { tahun: 2025, periode: "Agustus", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki", upah: 2943750 },
  { tahun: 2025, periode: "Agustus", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Perempuan", upah: 2244576 },
  { tahun: 2025, periode: "Agustus", usaha: "Treatment Air, Sampah dan Daur Ulang", jenisKelamin: "Laki-Laki dan Perempuan", upah: 2835286 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki", upah: 2533288 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Perempuan", upah: 1655947 },
  { tahun: 2025, periode: "Agustus", usaha: "Aktivitas Jasa Lainnya", jenisKelamin: "Laki-Laki dan Perempuan", upah: 1967707 }
];

console.log("✅ Semua data loaded! Total: Provinsi=" + dataProvinsi.length + ", Pendidikan=" + dataPendidikan.length + ", Umur=" + dataUmur.length + ", Usaha=" + dataUsaha.length);

// ============================================
// LOGIKA DASHBOARD FINAL
// ============================================

// DOM Elements
const tahunSelect = document.getElementById("tahunSelect");
const periodeSelect = document.getElementById("periodeSelect");
const genderSelect = document.getElementById("genderSelect");
const umurSelect = document.getElementById("umurSelect");
const pendidikanSelect = document.getElementById("pendidikanSelect");
const provinsiSearch = document.getElementById("provinsiSearch");
const usahaSearch = document.getElementById("usahaSearch");
const provinsiList = document.getElementById("provinsiList");
const usahaList = document.getElementById("usahaList");
const resetBtn = document.getElementById("resetBtn");

// KPI Elements
const kpiRata = document.getElementById("kpi-rata");
const kpiTinggi = document.getElementById("kpi-tinggi");
const kpiRendah = document.getElementById("kpi-rendah");
const kpiLaki = document.getElementById("kpi-laki");
const kpiPerempuan = document.getElementById("kpi-perempuan");
const kpiTinggiKet = document.getElementById("kpi-tinggi-ket");
const kpiRendahKet = document.getElementById("kpi-rendah-ket");

// Stat Elements
const statPeriode = document.getElementById("stat-periode");
const statJumlah = document.getElementById("stat-jumlah");
const statProvinsi = document.getElementById("stat-provinsi");
const statUsaha = document.getElementById("stat-usaha");
const statRentang = document.getElementById("stat-rentang");

// Trend Elements
const trendNasional = document.getElementById("trend-nasional");
const trendTertinggi = document.getElementById("trend-tertinggi");
const trendTerendah = document.getElementById("trend-terendah");
const trendLaki = document.getElementById("trend-laki");
const trendPerempuan = document.getElementById("trend-perempuan");

// State
let selectedProvinsi = [];
let selectedUsaha = [];

// Chart instances
let chartTren, chartProvinsi, chartPendidikan, chartUmur, chartGender, chartUsaha;

// ============================================
// HELPER FUNCTIONS
// ============================================
function formatRupiah(angka) {
  if (!angka || isNaN(angka) || angka === 0) return "-";
  return "Rp " + Math.round(angka).toLocaleString("id-ID");
}

function getUnique(data, key) {
  return [...new Set(data.map(d => d[key]).filter(v => v && v !== "-" && v !== "Semua"))];
}

function getTrend(current, prev) {
  if (!prev || prev === 0 || isNaN(prev)) return '';
  const diff = ((current - prev) / prev) * 100;
  if (diff > 0.5) return `<span class="trend-up">🔼 +${diff.toFixed(1)}%</span>`;
  if (diff < -0.5) return `<span class="trend-down">🔽 ${Math.abs(diff).toFixed(1)}%</span>`;
  return `<span class="trend-steady">➡️ stabil</span>`;
}

// ============================================
// FILTER FUNCTIONS
// ============================================
function filterData(dataArray, isProvinsiOnly = false) {
  return dataArray.filter(d => {
    // Filter tahun
    if (tahunSelect.value !== "Semua" && d.tahun != tahunSelect.value) return false;
    
    // Filter periode
    if (periodeSelect.value !== "Semua" && d.periode !== periodeSelect.value) return false;
    
    // Filter gender (kecuali untuk provinsi)
    if (!isProvinsiOnly && genderSelect.value !== "Semua" && d.jenisKelamin) {
      if (d.jenisKelamin !== genderSelect.value && d.jenisKelamin !== "Laki-Laki dan Perempuan") return false;
    }
    
    // Filter umur
    if (umurSelect.value !== "Semua" && d.umur && d.umur !== umurSelect.value) return false;
    
    // Filter pendidikan
    if (pendidikanSelect.value !== "Semua" && d.pendidikan && d.pendidikan !== pendidikanSelect.value) return false;
    
    // Filter provinsi
    if (selectedProvinsi.length > 0 && d.provinsi && !selectedProvinsi.includes(d.provinsi)) return false;
    
    // Filter usaha
    if (selectedUsaha.length > 0 && d.usaha && !selectedUsaha.includes(d.usaha)) return false;
    
    // Filter null/0 upah
    if (d.upah == null || d.upah === 0) return false;
    
    return true;
  });
}

function aggregate(data, key, genderFilter = null) {
  const map = new Map();
  const count = new Map();
  
  data.forEach(d => {
    if (!d[key]) return;
    if (genderFilter && d.jenisKelamin !== genderFilter) return;
    
    const val = d[key];
    const upah = d.upah;
    map.set(val, (map.get(val) || 0) + upah);
    count.set(val, (count.get(val) || 0) + 1);
  });
  
  const result = {};
  for (let [k, v] of map) {
    result[k] = v / count.get(k);
  }
  return result;
}

// ============================================
// RENDER LIST FUNCTIONS
// ============================================
function renderList(container, data, selectedArr) {
  container.innerHTML = `<div class="list-item ${selectedArr.length === 0 ? 'active' : ''}" data-value="Semua">Semua</div>`;
  data.forEach(item => {
    const active = selectedArr.includes(item) ? "active" : "";
    container.innerHTML += `<div class="list-item ${active}" data-value="${item}">${item}</div>`;
  });
  
  container.querySelectorAll(".list-item").forEach(el => {
    el.onclick = () => {
      const val = el.dataset.value;
      if (val === "Semua") {
        selectedArr.length = 0;
      } else {
        const idx = selectedArr.indexOf(val);
        if (idx === -1) selectedArr.push(val);
        else selectedArr.splice(idx, 1);
      }
      renderList(container, data, selectedArr);
      updateDashboard();
    };
  });
}

// ============================================
// UPDATE KPI
// ============================================
function updateKPI() {
  const selectedTahun = tahunSelect.value;
  const selectedPeriode = periodeSelect.value;
  
  // 1. Rata-rata Nasional - dari data resmi (TETAP SAMA)
  let rataNasional = null;
  if (selectedTahun !== "Semua" && selectedPeriode !== "Semua") {
    rataNasional = dataRataNasional[`${selectedTahun},${selectedPeriode}`];
  } else if (selectedTahun !== "Semua") {
    const values = [];
    ["Februari", "Agustus"].forEach(p => {
      const val = dataRataNasional[`${selectedTahun},${p}`];
      if (val) values.push(val);
    });
    if (values.length) rataNasional = values.reduce((a,b) => a+b,0) / values.length;
  } else if (selectedPeriode !== "Semua") {
    const values = [];
    [2023,2024,2025].forEach(t => {
      const val = dataRataNasional[`${t},${selectedPeriode}`];
      if (val) values.push(val);
    });
    if (values.length) rataNasional = values.reduce((a,b) => a+b,0) / values.length;
  } else {
    const values = Object.values(dataRataNasional);
    rataNasional = values.reduce((a,b) => a+b,0) / values.length;
  }
  kpiRata.textContent = formatRupiah(rataNasional);
  
  if (selectedTahun !== "Semua" && selectedPeriode !== "Semua") {
    const prevYear = parseInt(selectedTahun) - 1;
    const prevRata = dataRataNasional[`${prevYear},${selectedPeriode}`];
    trendNasional.innerHTML = prevRata ? getTrend(rataNasional, prevRata) : '';
  } else {
    trendNasional.innerHTML = '';
  }
  
  // ========== 2. UPAH TERTINGGI & TERENDAH (GABUNGAN SEMUA DIMENSI) ==========
  
  // Gabungkan semua data
  let allDataForKPI = [
    ...dataProvinsi.map(d => ({ ...d, dimensi: "Provinsi", labelUtama: d.provinsi, labelKedua: "" })),
    ...dataPendidikan.map(d => ({ ...d, dimensi: "Pendidikan", labelUtama: d.pendidikan, labelKedua: d.jenisKelamin })),
    ...dataUmur.map(d => ({ ...d, dimensi: "Kelompok Umur", labelUtama: d.umur, labelKedua: d.jenisKelamin })),
    ...dataUsaha.map(d => ({ ...d, dimensi: "Lapangan Usaha", labelUtama: d.usaha, labelKedua: d.jenisKelamin }))
  ];
  
  // Filter berdasarkan tahun dan periode
  if (selectedTahun !== "Semua") {
    allDataForKPI = allDataForKPI.filter(d => d.tahun == selectedTahun);
  }
  if (selectedPeriode !== "Semua") {
    allDataForKPI = allDataForKPI.filter(d => d.periode === selectedPeriode);
  }
  
  // Filter upah valid
  allDataForKPI = allDataForKPI.filter(d => d.upah && d.upah > 0);
  
  if (allDataForKPI.length) {
    // Cari tertinggi
    const maxItem = allDataForKPI.reduce((a, b) => a.upah > b.upah ? a : b);
    kpiTinggi.textContent = formatRupiah(maxItem.upah);
    
    // Format keterangan tertinggi
    let labelTertinggi = "";
    if (maxItem.dimensi === "Provinsi") {
      labelTertinggi = `${maxItem.labelUtama} (Provinsi)`;
    } else if (maxItem.dimensi === "Pendidikan") {
      labelTertinggi = `${maxItem.labelUtama} - ${maxItem.labelKedua} (Pendidikan)`;
    } else if (maxItem.dimensi === "Kelompok Umur") {
      labelTertinggi = `Umur ${maxItem.labelUtama} - ${maxItem.labelKedua} (Umur)`;
    } else {
      labelTertinggi = `${maxItem.labelUtama} - ${maxItem.labelKedua} (Usaha)`;
    }
    kpiTinggiKet.textContent = `${labelTertinggi}, ${maxItem.tahun} ${maxItem.periode}`;
    
    // Cari terendah
    const minItem = allDataForKPI.reduce((a, b) => a.upah < b.upah ? a : b);
    kpiRendah.textContent = formatRupiah(minItem.upah);
    
    let labelTerendah = "";
    if (minItem.dimensi === "Provinsi") {
      labelTerendah = `${minItem.labelUtama} (Provinsi)`;
    } else if (minItem.dimensi === "Pendidikan") {
      labelTerendah = `${minItem.labelUtama} - ${minItem.labelKedua} (Pendidikan)`;
    } else if (minItem.dimensi === "Kelompok Umur") {
      labelTerendah = `Umur ${minItem.labelUtama} - ${minItem.labelKedua} (Umur)`;
    } else {
      labelTerendah = `${minItem.labelUtama} - ${minItem.labelKedua} (Usaha)`;
    }
    kpiRendahKet.textContent = `${labelTerendah}, ${minItem.tahun} ${minItem.periode}`;
    
    // Trend Tertinggi/Terendah (jika tahun spesifik)
    if (selectedTahun !== "Semua" && selectedPeriode !== "Semua") {
      const prevYear = parseInt(selectedTahun) - 1;
      let prevData = [
        ...dataProvinsi.map(d => ({ ...d, dimensi: "Provinsi" })),
        ...dataPendidikan.map(d => ({ ...d, dimensi: "Pendidikan" })),
        ...dataUmur.map(d => ({ ...d, dimensi: "Kelompok Umur" })),
        ...dataUsaha.map(d => ({ ...d, dimensi: "Lapangan Usaha" }))
      ].filter(d => d.tahun === prevYear && d.periode === selectedPeriode && d.upah && d.upah > 0);
      
      if (prevData.length) {
        const prevMax = Math.max(...prevData.map(d => d.upah));
        const prevMin = Math.min(...prevData.map(d => d.upah));
        trendTertinggi.innerHTML = getTrend(maxItem.upah, prevMax);
        trendTerendah.innerHTML = getTrend(minItem.upah, prevMin);
      } else {
        trendTertinggi.innerHTML = '';
        trendTerendah.innerHTML = '';
      }
    } else {
      trendTertinggi.innerHTML = '';
      trendTerendah.innerHTML = '';
    }
  }
  
  // 3. Upah Laki-laki & Perempuan Tertinggi (dari usaha)
  // Gabungkan semua data untuk KPI gender
  let allDataForGender = [
    ...dataProvinsi.map(d => ({ ...d, dimensi: "Provinsi", labelUtama: d.provinsi })),
    ...dataPendidikan.map(d => ({ ...d, dimensi: "Pendidikan", labelUtama: d.pendidikan, labelGender: d.jenisKelamin })),
    ...dataUmur.map(d => ({ ...d, dimensi: "Kelompok Umur", labelUtama: d.umur, labelGender: d.jenisKelamin })),
    ...dataUsaha.map(d => ({ ...d, dimensi: "Lapangan Usaha", labelUtama: d.usaha, labelGender: d.jenisKelamin }))
  ];
  
  // Filter berdasarkan tahun dan periode
  if (selectedTahun !== "Semua") {
    allDataForGender = allDataForGender.filter(d => d.tahun == selectedTahun);
  }
  if (selectedPeriode !== "Semua") {
    allDataForGender = allDataForGender.filter(d => d.periode === selectedPeriode);
  }
  
  // Filter upah valid
  allDataForGender = allDataForGender.filter(d => d.upah && d.upah > 0);
  
  if (allDataForGender.length) {
    // Cari data Laki-Laki tertinggi
    const lakiDataAll = allDataForGender.filter(d => d.jenisKelamin === "Laki-Laki");
    if (lakiDataAll.length) {
      const lakiMax = lakiDataAll.reduce((a, b) => a.upah > b.upah ? a : b);
      kpiLaki.textContent = formatRupiah(lakiMax.upah);
      
      // Format keterangan untuk Laki-Laki
      let labelLaki = "";
      if (lakiMax.dimensi === "Provinsi") {
        labelLaki = `${lakiMax.labelUtama} (Provinsi)`;
      } else if (lakiMax.dimensi === "Pendidikan") {
        labelLaki = `${lakiMax.labelUtama} (Pendidikan)`;
      } else if (lakiMax.dimensi === "Kelompok Umur") {
        labelLaki = `Umur ${lakiMax.labelUtama} (Umur)`;
      } else {
        labelLaki = `${lakiMax.labelUtama} (Usaha)`;
      }
      
      // Tampilkan keterangan di bawah KPI (pakai kpi-keterangan atau buat elemen baru)
      // Karena di HTML KPI Laki-Laki tidak ada elemen keterangan, kita tambahkan secara dinamis
      let lakiKetEl = document.querySelector(".kpi-laki .kpi-keterangan");
      if (!lakiKetEl) {
        const lakiCard = document.querySelector(".kpi-laki");
        const newKet = document.createElement("p");
        newKet.className = "kpi-keterangan";
        newKet.style.fontSize = "0.65rem";
        newKet.style.marginTop = "6px";
        newKet.style.opacity = "0.85";
        lakiCard.appendChild(newKet);
        lakiKetEl = newKet;
      }
      lakiKetEl.textContent = `${labelLaki}, ${lakiMax.tahun} ${lakiMax.periode}`;
      
      // Trend untuk Laki-Laki
      if (selectedTahun !== "Semua" && selectedPeriode !== "Semua") {
        const prevYear = parseInt(selectedTahun) - 1;
        let prevLakiData = allDataForGender.filter(d => d.tahun === prevYear && d.periode === selectedPeriode && d.jenisKelamin === "Laki-Laki" && d.upah > 0);
        if (prevLakiData.length) {
          const prevLakiMax = Math.max(...prevLakiData.map(d => d.upah));
          trendLaki.innerHTML = getTrend(lakiMax.upah, prevLakiMax);
        } else {
          trendLaki.innerHTML = '';
        }
      } else {
        trendLaki.innerHTML = '';
      }
    }
    
    // Cari data Perempuan tertinggi
    const perempuanDataAll = allDataForGender.filter(d => d.jenisKelamin === "Perempuan");
    if (perempuanDataAll.length) {
      const perempuanMax = perempuanDataAll.reduce((a, b) => a.upah > b.upah ? a : b);
      kpiPerempuan.textContent = formatRupiah(perempuanMax.upah);
      
      // Format keterangan untuk Perempuan
      let labelPerempuan = "";
      if (perempuanMax.dimensi === "Provinsi") {
        labelPerempuan = `${perempuanMax.labelUtama} (Provinsi)`;
      } else if (perempuanMax.dimensi === "Pendidikan") {
        labelPerempuan = `${perempuanMax.labelUtama} (Pendidikan)`;
      } else if (perempuanMax.dimensi === "Kelompok Umur") {
        labelPerempuan = `Umur ${perempuanMax.labelUtama} (Umur)`;
      } else {
        labelPerempuan = `${perempuanMax.labelUtama} (Usaha)`;
      }
      
      // Tampilkan keterangan di bawah KPI Perempuan
      let perempuanKetEl = document.querySelector(".kpi-perempuan .kpi-keterangan");
      if (!perempuanKetEl) {
        const perempuanCard = document.querySelector(".kpi-perempuan");
        const newKet = document.createElement("p");
        newKet.className = "kpi-keterangan";
        newKet.style.fontSize = "0.65rem";
        newKet.style.marginTop = "6px";
        newKet.style.opacity = "0.85";
        perempuanCard.appendChild(newKet);
        perempuanKetEl = newKet;
      }
      perempuanKetEl.textContent = `${labelPerempuan}, ${perempuanMax.tahun} ${perempuanMax.periode}`;
      
      // Trend untuk Perempuan
      if (selectedTahun !== "Semua" && selectedPeriode !== "Semua") {
        const prevYear = parseInt(selectedTahun) - 1;
        let prevPerempuanData = allDataForGender.filter(d => d.tahun === prevYear && d.periode === selectedPeriode && d.jenisKelamin === "Perempuan" && d.upah > 0);
        if (prevPerempuanData.length) {
          const prevPerempuanMax = Math.max(...prevPerempuanData.map(d => d.upah));
          trendPerempuan.innerHTML = getTrend(perempuanMax.upah, prevPerempuanMax);
        } else {
          trendPerempuan.innerHTML = '';
        }
      } else {
        trendPerempuan.innerHTML = '';
      }
    }
  }
}

// ============================================
// UPDATE ALL CHARTS
// ============================================
function updateDashboard() {
  updateKPI();
  
  const filteredProvinsi = filterData(dataProvinsi, true);
  const filteredPendidikan = filterData(dataPendidikan);
  const filteredUmur = filterData(dataUmur);
  const filteredUsaha = filterData(dataUsaha);
  
    // ========== 1. TREN UPAH NASIONAL (LINE CHART) - Pakai data resmi BPS ==========
  const urutanPeriode = [
    "2023,Februari", "2023,Agustus",
    "2024,Februari", "2024,Agustus",
    "2025,Februari", "2025,Agustus"
  ];
  
  const labelPeriode = [
    "Feb 2023", "Agu 2023",
    "Feb 2024", "Agu 2024",
    "Feb 2025", "Agu 2025"
  ];
  
  const nilaiTren = urutanPeriode.map(key => dataRataNasional[key] || null);
  
  if (chartTren) chartTren.destroy();
  chartTren = new Chart(document.getElementById("chartTren"), {
    type: "line",
    data: {
      labels: labelPeriode,
      datasets: [{
        label: "Rata-rata Upah Nasional (BPS)",
        data: nilaiTren,
        borderColor: "#0b2d5c",
        backgroundColor: "rgba(11,45,92,0.1)",
        tension: 0.3,
        fill: true,
        pointRadius: 6,
        pointBackgroundColor: "#0b2d5c",
        pointBorderColor: "#fff",
        pointBorderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        tooltip: {
          callbacks: {
            label: ctx => `Rata-rata: ${formatRupiah(ctx.raw)}`
          }
        }
      },
      scales: {
        y: {
          ticks: {
            callback: v => formatRupiah(v)
          }
        }
      }
    }
  });
  
  // ========== 2. PROVINSI BAR CHART (TOP 15) ==========
  const provData = filteredProvinsi.map(d => ({ provinsi: d.provinsi, upah: d.upah }));
  provData.sort((a, b) => b.upah - a.upah);
  const topProvinsi = provData.slice(0, 15);
  
  if (chartProvinsi) chartProvinsi.destroy();
  chartProvinsi = new Chart(document.getElementById("chartProvinsi"), {
    type: "bar",
    data: { 
      labels: topProvinsi.map(p => p.provinsi), 
      datasets: [{ 
        data: topProvinsi.map(p => p.upah), 
        backgroundColor: "#3b82f6",
        borderRadius: 6,
        label: "Rata-rata Upah"
      }] 
    },
    options: { 
      responsive: true,
      plugins: { tooltip: { callbacks: { label: ctx => formatRupiah(ctx.raw) } } },
      scales: { y: { ticks: { callback: v => formatRupiah(v) } } }
    }
  });
  
  // ========== 3. PENDIDIKAN (3 WARNA HORIZONTAL BAR) ==========
  const jenjangPend = ["SD ke Bawah", "SMP", "SMA Umum", "SMA Kejuruan", "Diploma I/II/III", "DIV/S1/S2/S3"];
  const lakiPend = jenjangPend.map(j => aggregate(filteredPendidikan, "pendidikan", "Laki-Laki")[j] || 0);
  const perempuanPend = jenjangPend.map(j => aggregate(filteredPendidikan, "pendidikan", "Perempuan")[j] || 0);
  const gabunganPend = jenjangPend.map(j => aggregate(filteredPendidikan, "pendidikan", "Laki-Laki dan Perempuan")[j] || 0);
  
  if (chartPendidikan) chartPendidikan.destroy();
  chartPendidikan = new Chart(document.getElementById("chartPendidikan"), {
    type: "bar",
    data: {
      labels: jenjangPend,
      datasets: [
        { label: "Laki-Laki", data: lakiPend, backgroundColor: "#3b82f6", borderRadius: 6 },
        { label: "Perempuan", data: perempuanPend, backgroundColor: "#ec489a", borderRadius: 6 },
        { label: "Laki-Laki + Perempuan", data: gabunganPend, backgroundColor: "#10b981", borderRadius: 6 }
      ]
    },
    options: { 
      indexAxis: "y", 
      responsive: true,
      plugins: { tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${formatRupiah(ctx.raw)}` } } },
      scales: { x: { ticks: { callback: v => formatRupiah(v) } } }
    }
  });
  
  // ========== 4. KELOMPOK UMUR (HORIZONTAL BAR) ==========
  const umurList = ["15-19", "20-24", "25-29", "30-34", "35-39", "40-44", "45-49", "50-54", "55-59", "60+"];
  let genderFilter = genderSelect.value !== "Semua" ? genderSelect.value : null;
  const umurData = umurList.map(u => {
    let filtered = filteredUmur.filter(d => d.umur === u);
    if (genderFilter) filtered = filtered.filter(d => d.jenisKelamin === genderFilter);
    if (!filtered.length) return 0;
    return filtered.reduce((a, b) => a + b.upah, 0) / filtered.length;
  });
  
  if (chartUmur) chartUmur.destroy();
  chartUmur = new Chart(document.getElementById("chartUmur"), {
    type: "bar",
    data: { 
      labels: umurList, 
      datasets: [{ 
        data: umurData, 
        backgroundColor: "#f59e0b",
        borderRadius: 6,
        label: "Rata-rata Upah"
      }] 
    },
    options: { 
      indexAxis: "y", 
      responsive: true,
      plugins: { tooltip: { callbacks: { label: ctx => formatRupiah(ctx.raw) } } },
      scales: { x: { ticks: { callback: v => formatRupiah(v) } } }
    }
  });
  
  // ========== 5. DISTRIBUSI GENDER (DOUGHNUT) - HANYA DARI DATA USAHA ==========
  let lakiAvg = 0, perempuanAvg = 0;
  
  const lakiData = filteredUsaha.filter(d => d.jenisKelamin === "Laki-Laki");
  const perempuanData = filteredUsaha.filter(d => d.jenisKelamin === "Perempuan");
  
  if (lakiData.length) {
    lakiAvg = lakiData.reduce((a, b) => a + b.upah, 0) / lakiData.length;
  }
  if (perempuanData.length) {
    perempuanAvg = perempuanData.reduce((a, b) => a + b.upah, 0) / perempuanData.length;
  }
  
  if (chartGender) chartGender.destroy();
  chartGender = new Chart(document.getElementById("chartGender"), {
    type: "doughnut",
    data: { 
      labels: ["Laki-Laki", "Perempuan"], 
      datasets: [{ 
        data: [lakiAvg, perempuanAvg], 
        backgroundColor: ["#3b82f6", "#ec489a"],
        borderWidth: 0
      }] 
    },
    options: { 
      responsive: true,
      plugins: { 
        tooltip: { callbacks: { label: ctx => `${ctx.label}: ${formatRupiah(ctx.raw)}` } },
        legend: { position: "bottom" }
      } 
    }
  });
  
  // ========== 6. TOP 10 LAPANGAN USAHA ==========
  let usahaFiltered = filteredUsaha;
  if (genderSelect.value !== "Semua") {
    usahaFiltered = filteredUsaha.filter(d => d.jenisKelamin === genderSelect.value);
  }
  const usahaAgg = aggregate(usahaFiltered, "usaha");
  const usahaTop10 = Object.entries(usahaAgg).sort((a, b) => b[1] - a[1]).slice(0, 10);
  
  if (chartUsaha) chartUsaha.destroy();
  chartUsaha = new Chart(document.getElementById("chartUsaha"), {
    type: "bar",
    data: { 
      labels: usahaTop10.map(u => u[0].length > 35 ? u[0].substring(0, 35) + "..." : u[0]), 
      datasets: [{ 
        data: usahaTop10.map(u => u[1]), 
        backgroundColor: "#8b5cf6",
        borderRadius: 6,
        label: "Rata-rata Upah"
      }] 
    },
    options: { 
      indexAxis: "y", 
      responsive: true,
      plugins: { tooltip: { callbacks: { label: ctx => formatRupiah(ctx.raw) } } },
      scales: { x: { ticks: { callback: v => formatRupiah(v) } } }
    }
  });
  
  // ========== UPDATE STATISTIK ==========
  const activePeriode = periodeSelect.value !== "Semua" ? periodeSelect.value : (tahunSelect.value !== "Semua" ? "Semua periode" : "Februari & Agustus");
  statPeriode.textContent = tahunSelect.value !== "Semua" ? `${tahunSelect.value} - ${activePeriode}` : `2023-2025 - ${activePeriode}`;
  
  const allData = [...filteredProvinsi, ...filteredPendidikan, ...filteredUmur, ...filteredUsaha];
  statJumlah.textContent = allData.length.toLocaleString() + " record";
  statProvinsi.textContent = [...new Set(filteredProvinsi.map(d => d.provinsi))].length + " provinsi";
  statUsaha.textContent = [...new Set(filteredUsaha.map(d => d.usaha))].length + " sektor";
  
  if (allData.length) {
    const maxU = Math.max(...allData.map(d => d.upah));
    const minU = Math.min(...allData.map(d => d.upah));
    statRentang.textContent = `${formatRupiah(minU)} - ${formatRupiah(maxU)}`;
  }
}

// ============================================
// INITIALIZATION
// ============================================
function initDropdowns() {
  // TAHUN
  tahunSelect.innerHTML = '<option value="Semua">Semua</option>';
  [2023, 2024, 2025].forEach(t => tahunSelect.innerHTML += `<option value="${t}">${t}</option>`);
  
  // KELOMPOK UMUR
  umurSelect.innerHTML = '<option value="Semua">Semua</option>';
  getUnique(dataUmur, "umur").sort().forEach(u => umurSelect.innerHTML += `<option value="${u}">${u}</option>`);
  
  // PENDIDIKAN
  pendidikanSelect.innerHTML = '<option value="Semua">Semua</option>';
  getUnique(dataPendidikan, "pendidikan").forEach(p => pendidikanSelect.innerHTML += `<option value="${p}">${p}</option>`);
}

// Event Listeners
tahunSelect.onchange = () => updateDashboard();
periodeSelect.onchange = () => updateDashboard();
genderSelect.onchange = () => updateDashboard();
umurSelect.onchange = () => updateDashboard();
pendidikanSelect.onchange = () => updateDashboard();

provinsiSearch.oninput = () => {
  const filtered = getUnique(dataProvinsi, "provinsi").filter(p => p.toLowerCase().includes(provinsiSearch.value.toLowerCase()));
  renderList(provinsiList, filtered, selectedProvinsi);
};

usahaSearch.oninput = () => {
  const filtered = getUnique(dataUsaha, "usaha").filter(u => u.toLowerCase().includes(usahaSearch.value.toLowerCase()));
  renderList(usahaList, filtered, selectedUsaha);
};

resetBtn.onclick = () => {
  tahunSelect.value = "Semua";
  periodeSelect.value = "Semua";
  genderSelect.value = "Semua";
  umurSelect.value = "Semua";
  pendidikanSelect.value = "Semua";
  selectedProvinsi = [];
  selectedUsaha = [];
  provinsiSearch.value = "";
  usahaSearch.value = "";
  renderList(provinsiList, getUnique(dataProvinsi, "provinsi"), selectedProvinsi);
  renderList(usahaList, getUnique(dataUsaha, "usaha"), selectedUsaha);
  updateDashboard();
};

// START
initDropdowns();
renderList(provinsiList, getUnique(dataProvinsi, "provinsi"), selectedProvinsi);
renderList(usahaList, getUnique(dataUsaha, "usaha"), selectedUsaha);
updateDashboard();

console.log("✅ DASHBOARD SIAP! Semua data dan filter berfungsi dengan benar.");
console.log("📊 Chart Gender hanya menggunakan data LAPANGAN USAHA.");
console.log("📈 Rata-rata Nasional dari data resmi BPS per periode.");