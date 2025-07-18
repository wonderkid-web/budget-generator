const departmentsMul = [
  {
    "code": "002-09",
    "label": "PT. MUL (MEDAN)"
  },
  {
    "code": "002-09.001",
    "label": "PT. MUL (MEDAN): DIVISI-ADMIN & UMUM"
  },
  {
    "code": "002-09.001.001",
    "label": "PT. MUL (MEDAN): DIVISI-ADMIN & UMUM: GENERAL"
  },
  {
    "code": "002-09.003",
    "label": "PT. MUL (MEDAN): DIVISI-MOBIL OPERASIONAL"
  },
  {
    "code": "002-09.003.001",
    "label": "PT. MUL (MEDAN): DIVISI-MOBIL OPERASIONAL: BK 9 SD"
  },
  {
    "code": "002-09.003.002",
    "label": "PT. MUL (MEDAN): DIVISI-MOBIL OPERASIONAL: BK 9 EW"
  },
  {
    "code": "002-09.003.003",
    "label": "PT. MUL (MEDAN): DIVISI-MOBIL OPERASIONAL: BK 9 WS"
  },
  {
    "code": "002-09.003.004",
    "label": "PT. MUL (MEDAN): DIVISI-MOBIL OPERASIONAL: BK 1908 QN"
  },
  {
    "code": "002-09.003.005",
    "label": "PT. MUL (MEDAN): DIVISI-MOBIL OPERASIONAL: BK 9 LS"
  },
  {
    "code": "002-09.003.007",
    "label": "PT. MUL (MEDAN): DIVISI-MOBIL OPERASIONAL: BK 1834 EN"
  },
  {
    "code": "002-09.003.008",
    "label": "PT. MUL (MEDAN): DIVISI-MOBIL OPERASIONAL: BK 1704 DG"
  },
  {
    "code": "002-09.004",
    "label": "PT. MUL (MEDAN): DIVISI-SEPEDA MOTOR OPERASIONAL"
  },
  {
    "code": "002-09.004.001",
    "label": "PT. MUL (MEDAN): DIVISI-SEPEDA MOTOR OPERASIONAL: BK 5256 ABI"
  },
  {
    "code": "002-09.004.99",
    "label": "PT. MUL (MEDAN): DIVISI-SEPEDA MOTOR OPERASIONAL: GENERAL"
  },
  {
    "code": "002-09.005",
    "label": "PT. MUL (MEDAN): DIVISI-PEMEL. BANGUNAN & INFRASTRUKTUR"
  },
  {
    "code": "002-09.005.001",
    "label": "PT. MUL (MEDAN): DIVISI-PEMEL. BANGUNAN & INFRASTRUKTUR: PEMEL. BANGUNAN/GEDUNG"
  },
  {
    "code": "002-09.006",
    "label": "PT. MUL (MEDAN): DIVISI-PEMEL. INVENTARIS KANTOR"
  },
  {
    "code": "002-09.006.002",
    "label": "PT. MUL (MEDAN): DIVISI-PEMEL. INVENTARIS KANTOR: PEMEL. GENSET KANTOR"
  },
  {
    "code": "002-09.006.003",
    "label": "PT. MUL (MEDAN): DIVISI-PEMEL. INVENTARIS KANTOR: PEMEL. AC KANTOR"
  },
  {
    "code": "002-09.006.004",
    "label": "PT. MUL (MEDAN): DIVISI-PEMEL. INVENTARIS KANTOR: PEMEL. KOMPUTER KANTOR"
  },
  {
    "code": "002-09.006.005",
    "label": "PT. MUL (MEDAN): DIVISI-PEMEL. INVENTARIS KANTOR: PEMEL. PERLENGKAPAN & PERALATAN KANTOR"
  },
  {
    "code": "002-09.007",
    "label": "PT. MUL (MEDAN): DIVISI-FINANCE"
  },
  {
    "code": "002-09.007.001",
    "label": "PT. MUL (MEDAN): DIVISI-FINANCE: GENERAL"
  },
  {
    "code": "002-09.008",
    "label": "PT. MUL (MEDAN): DIVISI-PROCUREMENT"
  },
  {
    "code": "002-09.008.001",
    "label": "PT. MUL (MEDAN): DIVISI-PROCUREMENT: GENERAL"
  },
  {
    "code": "002-09.009",
    "label": "PT. MUL (MEDAN): DIVISI-HCM"
  },
  {
    "code": "002-09.009.001",
    "label": "PT. MUL (MEDAN): DIVISI-HCM: GENERAL"
  },
  {
    "code": "002-09.010",
    "label": "PT. MUL (MEDAN): DIVISI-MARKETING"
  },
  {
    "code": "002-09.010.001",
    "label": "PT. MUL (MEDAN): DIVISI-MARKETING: GENERAL"
  },
  {
    "code": "002-09.011",
    "label": "PT. MUL (MEDAN): DIVISI-ACCOUNTING"
  },
  {
    "code": "002-09.011.001",
    "label": "PT. MUL (MEDAN): DIVISI-ACCOUNTING: GENERAL"
  },
  {
    "code": "002-09.013",
    "label": "PT. MUL (MEDAN): DIVISI-MS"
  },
  {
    "code": "002-09.013.001",
    "label": "PT. MUL (MEDAN): DIVISI-MS: GENERAL"
  },
  {
    "code": "002-09.021",
    "label": "PT. MUL (MEDAN): DIVISI-WAREHOUSE"
  },
  {
    "code": "002-09.021.001",
    "label": "PT. MUL (MEDAN): DIVISI-WAREHOUSE: GENERAL"
  },
  {
    "code": "002-10",
    "label": "PT. MUL (MILL)"
  },
  {
    "code": "002-10.001",
    "label": "PT. MUL (MILL): DIVISI-ADMIN & UMUM"
  },
  {
    "code": "002-10.001.001",
    "label": "PT. MUL (MILL): DIVISI-ADMIN & UMUM: GENERAL"
  },
  {
    "code": "002-10.001.002",
    "label": "PT. MUL (MILL): DIVISI-ADMIN & UMUM: MESIN PEMOTONG RUMPUT (GENERAL 1)"
  },
  {
    "code": "002-10.001.003",
    "label": "PT. MUL (MILL): DIVISI-ADMIN & UMUM: MESIN PEMOTONG RUMPUT (GENERAL 2)"
  },
  {
    "code": "002-10.003",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL"
  },
  {
    "code": "002-10.003.001",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BM 8660 DB / MOBIL BOX"
  },
  {
    "code": "002-10.003.002",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BM 7131 SA / BUS SEKOLAH"
  },
  {
    "code": "002-10.003.003",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BM 1904 SC / INNOVA (ADI TEO)"
  },
  {
    "code": "002-10.003.004",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BM 1171 SF / FORD EVEREST"
  },
  {
    "code": "002-10.003.005",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BM 8735 RO / PS 100"
  },
  {
    "code": "002-10.003.006",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BM 8903 SA /MITSUBISHI COLT DIESEL"
  },
  {
    "code": "002-10.003.007",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BM 1128 SJ / TOYOTA VELOZ (ADI SUSANTO TEO)"
  },
  {
    "code": "002-10.003.008",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BK 8140 BY / FORD RANGER"
  },
  {
    "code": "002-10.003.009",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BUS SEKOLAH (BM 7229 SA)"
  },
  {
    "code": "002-10.003.010",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BK 1834 EN / INNOVA ADITEO"
  },
  {
    "code": "002-10.003.011",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BM 8058 SC"
  },
  {
    "code": "002-10.003.012",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BM 8056 SC"
  },
  {
    "code": "002-10.003.013",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BM 8057 SC"
  },
  {
    "code": "002-10.003.014",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BM 8054 SC"
  },
  {
    "code": "002-10.003.015",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: BK 1704 DG"
  },
  {
    "code": "002-10.003.099",
    "label": "PT. MUL (MILL): DIVISI-MOBIL OPERASIONAL: GENERAL"
  },
  {
    "code": "002-10.004",
    "label": "PT. MUL (MILL): DIVISI-SEPEDA MOTOR OPERASIONAL"
  },
  {
    "code": "002-10.004.001",
    "label": "PT. MUL (MILL): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 5374 SV / SUPRA X"
  },
  {
    "code": "002-10.004.002",
    "label": "PT. MUL (MILL): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 4115 YC / SUPRA"
  },
  {
    "code": "002-10.004.003",
    "label": "PT. MUL (MILL): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 4112 YC / MEGAPRO"
  },
  {
    "code": "002-10.004.004",
    "label": "PT. MUL (MILL): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 5257 YC / MEGAPRO"
  },
  {
    "code": "002-10.004.005",
    "label": "PT. MUL (MILL): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 6866 YC / MEGAPRO"
  },
  {
    "code": "002-10.004.006",
    "label": "PT. MUL (MILL): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 5175 YC"
  },
  {
    "code": "002-10.004.007",
    "label": "PT. MUL (MILL): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 3436 YP (RIDWAN HARAHAP)"
  },
  {
    "code": "002-10.004.099",
    "label": "PT. MUL (MILL): DIVISI-SEPEDA MOTOR OPERASIONAL: GENERAL"
  },
  {
    "code": "002-10.005",
    "label": "PT. MUL (MILL): DIVISI-PEMEL.BANGUNAN & INFRASTRUKTUR"
  },
  {
    "code": "002-10.005.001",
    "label": "PT. MUL (MILL): DIVISI-PEMEL.BANGUNAN & INFRASTRUKTUR: PEMEL.BANGUNAN/GEDUNG"
  },
  {
    "code": "002-10.005.002",
    "label": "PT. MUL (MILL): DIVISI-PEMEL.BANGUNAN & INFRASTRUKTUR: PEMEL.PERUMAHAN/MESS"
  },
  {
    "code": "002-10.005.003",
    "label": "PT. MUL (MILL): DIVISI-PEMEL.BANGUNAN & INFRASTRUKTUR: PEMEL.INFRASTRUKTUR"
  },
  {
    "code": "002-10.005.004",
    "label": "PT. MUL (MILL): DIVISI-PEMEL.BANGUNAN & INFRASTRUKTUR: PEMEL.KEBUN SAYUR & BUAH"
  },
  {
    "code": "002-10.006",
    "label": "PT. MUL (MILL): DIVISI-PEMEL.INVENTARIS KANTOR"
  },
  {
    "code": "002-10.006.001",
    "label": "PT. MUL (MILL): DIVISI-PEMEL.INVENTARIS KANTOR: PEMEL.PERABOT KANTOR"
  },
  {
    "code": "002-10.006.002",
    "label": "PT. MUL (MILL): DIVISI-PEMEL.INVENTARIS KANTOR: PEMEL.GENSET KANTOR"
  },
  {
    "code": "002-10.006.003",
    "label": "PT. MUL (MILL): DIVISI-PEMEL.INVENTARIS KANTOR: PEMEL.AC KANTOR"
  },
  {
    "code": "002-10.006.004",
    "label": "PT. MUL (MILL): DIVISI-PEMEL.INVENTARIS KANTOR: PEMEL.KOMPUTER KANTOR"
  },
  {
    "code": "002-10.006.005",
    "label": "PT. MUL (MILL): DIVISI-PEMEL.INVENTARIS KANTOR: PEMEL.PERLENGKAPAN & PERALATAN KANTOR"
  },
  {
    "code": "002-10.007",
    "label": "PT. MUL (MILL): DIVISI-FINANCE"
  },
  {
    "code": "002-10.007.001",
    "label": "PT. MUL (MILL): DIVISI-FINANCE: GENERAL"
  },
  {
    "code": "002-10.008",
    "label": "PT. MUL (MILL): DIVISI-PROCUREMENT"
  },
  {
    "code": "002-10.008.001",
    "label": "PT. MUL (MILL): DIVISI-PROCUREMENT: GENERAL"
  },
  {
    "code": "002-10.009",
    "label": "PT. MUL (MILL): DIVISI-HCM"
  },
  {
    "code": "002-10.009.001",
    "label": "PT. MUL (MILL): DIVISI-HCM: GENERAL"
  },
  {
    "code": "002-10.010",
    "label": "PT. MUL (MILL): DIVISI-MARKETING"
  },
  {
    "code": "002-10.010.001",
    "label": "PT. MUL (MILL): DIVISI-MARKETING: GENERAL"
  },
  {
    "code": "002-10.011",
    "label": "PT. MUL (MILL): DIVISI -ACCOUNTING"
  },
  {
    "code": "002-10.011.001",
    "label": "PT. MUL (MILL): DIVISI -ACCOUNTING: GENERAL"
  },
  {
    "code": "002-10.012",
    "label": "PT. MUL (MILL): DIVISI-MIS"
  },
  {
    "code": "002-10.012.001",
    "label": "PT. MUL (MILL): DIVISI-MIS: GENERAL"
  },
  {
    "code": "002-10.013",
    "label": "PT. MUL (MILL): DIVISI-MSA"
  },
  {
    "code": "002-10.013.001",
    "label": "PT. MUL (MILL): DIVISI-MSA: GENERAL"
  },
  {
    "code": "002-10.014",
    "label": "PT. MUL (MILL): DIVISI-SSL"
  },
  {
    "code": "002-10.014.001",
    "label": "PT. MUL (MILL): DIVISI-SSL: GENERAL"
  },
  {
    "code": "002-10.015",
    "label": "PT. MUL (MILL): DIVISI-SECURITY"
  },
  {
    "code": "002-10.015.001",
    "label": "PT. MUL (MILL): DIVISI-SECURITY: GENERAL"
  },
  {
    "code": "002-10.016",
    "label": "PT. MUL (MILL): GENERAL & HE"
  },
  {
    "code": "002-10.016.001",
    "label": "PT. MUL (MILL): GENERAL & HE: GENERAL"
  },
  {
    "code": "002-10.016.002",
    "label": "PT. MUL (MILL): GENERAL & HE: GENERAL/CIVIL"
  },
  {
    "code": "002-10.017",
    "label": "PT. MUL (MILL): PLANTATION"
  },
  {
    "code": "002-10.017.001",
    "label": "PT. MUL (MILL): PLANTATION: GENERAL"
  },
  {
    "code": "002-10.021",
    "label": "PT. MUL (MILL): DIVISI-WAREHOUSE"
  },
  {
    "code": "002-10.021.001",
    "label": "PT. MUL (MILL): DIVISI-WAREHOUSE: GENERAL"
  },
  {
    "code": "002-10.021.002",
    "label": "PT. MUL (MILL): DIVISI-WAREHOUSE: FUEL STORAGE TANK"
  },
  {
    "code": "002-10.022",
    "label": "PT. MUL (MILL): DIVISI-LAB"
  },
  {
    "code": "002-10.022.001",
    "label": "PT. MUL (MILL): DIVISI-LAB: GENERAL"
  },
  {
    "code": "002-10.022.002",
    "label": "PT. MUL (MILL): DIVISI-LAB: POMPA ROBIN"
  },
  {
    "code": "002-10.023",
    "label": "PT. MUL (MILL): DIVISI-WORKSHOP/BENGKEL"
  },
  {
    "code": "002-10.023.001",
    "label": "PT. MUL (MILL): DIVISI-WORKSHOP/BENGKEL: GENERAL"
  },
  {
    "code": "002-10.023.002",
    "label": "PT. MUL (MILL): DIVISI-WORKSHOP/BENGKEL: COMPRESSOR"
  },
  {
    "code": "002-10.023.003",
    "label": "PT. MUL (MILL): DIVISI-WORKSHOP/BENGKEL: WELDING MACHINE"
  },
  {
    "code": "002-10.024",
    "label": "PT. MUL (MILL): DIVISI-LOADING SHED/DESPATCH"
  },
  {
    "code": "002-10.024.001",
    "label": "PT. MUL (MILL): DIVISI-LOADING SHED/DESPATCH: GENERAL"
  },
  {
    "code": "002-10.024.002",
    "label": "PT. MUL (MILL): DIVISI-LOADING SHED/DESPATCH: RUMAH POMPA KOMPLIT"
  },
  {
    "code": "002-10.024.003",
    "label": "PT. MUL (MILL): DIVISI-LOADING SHED/DESPATCH: TANGKI TIMBUN"
  },
  {
    "code": "002-10.024.004",
    "label": "PT. MUL (MILL): DIVISI-LOADING SHED/DESPATCH: INSTALASI PIPA"
  },
  {
    "code": "002-10.024.005",
    "label": "PT. MUL (MILL): DIVISI-LOADING SHED/DESPATCH: CATWALK / PLATFORM"
  },
  {
    "code": "002-10.025",
    "label": "PT. MUL (MILL): DIVISI-WEIGHBRIDGE"
  },
  {
    "code": "002-10.025.001",
    "label": "PT. MUL (MILL): DIVISI-WEIGHBRIDGE: GENERAL"
  },
  {
    "code": "002-10.025.002",
    "label": "PT. MUL (MILL): DIVISI-WEIGHBRIDGE: TIMBANGAN 1"
  },
  {
    "code": "002-10.025.003",
    "label": "PT. MUL (MILL): DIVISI-WEIGHBRIDGE: TIMBANGAN 2"
  },
  {
    "code": "002-10.026",
    "label": "PT. MUL (MILL): DIVISI-SORTING"
  },
  {
    "code": "002-10.026.001",
    "label": "PT. MUL (MILL): DIVISI-SORTING: GENERAL"
  },
  {
    "code": "002-10.026.002",
    "label": "PT. MUL (MILL): DIVISI-SORTING: SPLITTER"
  },
  {
    "code": "002-10.027",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE"
  },
  {
    "code": "002-10.027.001",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: GENERAL"
  },
  {
    "code": "002-10.027.002",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL"
  },
  {
    "code": "002-10.027.002.01",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: LATHE MACHINE"
  },
  {
    "code": "002-10.027.002.02",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: SHAPING MACHINE"
  },
  {
    "code": "002-10.027.002.03",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: COMPRESSOR"
  },
  {
    "code": "002-10.027.002.04",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: BOR MILLING MACHINE"
  },
  {
    "code": "002-10.027.002.05",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: HACKSAW MACHINE"
  },
  {
    "code": "002-10.027.002.06",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: HAND GRINDING 4\""
  },
  {
    "code": "002-10.027.002.07",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: HAND GRINDING 7\""
  },
  {
    "code": "002-10.027.002.08",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: BENCH GRINDING"
  },
  {
    "code": "002-10.027.002.09",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: PANEL MCC"
  },
  {
    "code": "002-10.027.002.10",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: WELDING MACHINE C/W CABLE"
  },
  {
    "code": "002-10.027.002.11",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: CUT OF SAW"
  },
  {
    "code": "002-10.027.002.12",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: DONGKRAK"
  },
  {
    "code": "002-10.027.002.13",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: MESIN ROLL"
  },
  {
    "code": "002-10.027.002.14",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: MANEGTIC DRILL"
  },
  {
    "code": "002-10.027.002.15",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: POMPA CLEANING AC"
  },
  {
    "code": "002-10.027.002.16",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: CUTTING MACHINE"
  },
  {
    "code": "002-10.027.002.17",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: MEKANIKAL: GENERAL"
  },
  {
    "code": "002-10.027.003",
    "label": "PT. MUL (MILL): DIVISI-MAINTENANCE: ELECTRICAL"
  },
  {
    "code": "002-10.030",
    "label": "PT. MUL (MILL): PROSES"
  },
  {
    "code": "002-10.030.001",
    "label": "PT. MUL (MILL): PROSES: GENERAL"
  },
  {
    "code": "002-10.031",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP"
  },
  {
    "code": "002-10.031.001",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: General"
  },
  {
    "code": "002-10.031.002",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: HYDRAULIC POWERPACK LOADING HOPPER"
  },
  {
    "code": "002-10.031.003",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: HYDRAULIC POWERPACK CAPSTAN NO.1"
  },
  {
    "code": "002-10.031.004",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: BOLLARD NO.1"
  },
  {
    "code": "002-10.031.005",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: BOLLARD NO.2"
  },
  {
    "code": "002-10.031.006",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: TRANSFER CARRIAGE NO.1 (DINONAKTIFKAN)"
  },
  {
    "code": "002-10.031.007",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: RAIL TRACK"
  },
  {
    "code": "002-10.031.008",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: PANEL MCC 1"
  },
  {
    "code": "002-10.031.009",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 1"
  },
  {
    "code": "002-10.031.010",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 2"
  },
  {
    "code": "002-10.031.011",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 3"
  },
  {
    "code": "002-10.031.012",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 4"
  },
  {
    "code": "002-10.031.013",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 5"
  },
  {
    "code": "002-10.031.014",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 6"
  },
  {
    "code": "002-10.031.015",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 7"
  },
  {
    "code": "002-10.031.016",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 8"
  },
  {
    "code": "002-10.031.017",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 9"
  },
  {
    "code": "002-10.031.018",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 10"
  },
  {
    "code": "002-10.031.019",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 11"
  },
  {
    "code": "002-10.031.020",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 12"
  },
  {
    "code": "002-10.031.021",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 13"
  },
  {
    "code": "002-10.031.022",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 14"
  },
  {
    "code": "002-10.031.023",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 15"
  },
  {
    "code": "002-10.031.024",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 16"
  },
  {
    "code": "002-10.031.025",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 17"
  },
  {
    "code": "002-10.031.026",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 18"
  },
  {
    "code": "002-10.031.027",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 19"
  },
  {
    "code": "002-10.031.028",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 20"
  },
  {
    "code": "002-10.031.029",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 21"
  },
  {
    "code": "002-10.031.030",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 22"
  },
  {
    "code": "002-10.031.031",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 23"
  },
  {
    "code": "002-10.031.032",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 24"
  },
  {
    "code": "002-10.031.033",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 25"
  },
  {
    "code": "002-10.031.034",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 26"
  },
  {
    "code": "002-10.031.035",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 27"
  },
  {
    "code": "002-10.031.036",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 28"
  },
  {
    "code": "002-10.031.037",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 29"
  },
  {
    "code": "002-10.031.038",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 30"
  },
  {
    "code": "002-10.031.039",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 31"
  },
  {
    "code": "002-10.031.040",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 32"
  },
  {
    "code": "002-10.031.041",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 33"
  },
  {
    "code": "002-10.031.042",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 34"
  },
  {
    "code": "002-10.031.043",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: LORY 35"
  },
  {
    "code": "002-10.031.044",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: SPLITTER (DINONAKTIFKAN)"
  },
  {
    "code": "002-10.031.045",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: SCRAPPER CONVEYOR"
  },
  {
    "code": "002-10.031.046",
    "label": "PT. MUL (MILL): DIVISI-LOADING RAMP: CATWALK C/W HOPPER"
  },
  {
    "code": "002-10.032",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER"
  },
  {
    "code": "002-10.032.001",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: GENERAL"
  },
  {
    "code": "002-10.032.002",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: HYDRAULIC POWERPACK CAPSTAN NO 2"
  },
  {
    "code": "002-10.032.003",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: HYDRAULIC POWERPACK CAPSTAN NO 3"
  },
  {
    "code": "002-10.032.004",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: TROLLEY BRIDGE NO.1"
  },
  {
    "code": "002-10.032.005",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: TROLLEY BRIDGE NO.2"
  },
  {
    "code": "002-10.032.006",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: TROLLEY BRIDGE INDEXER NO.1"
  },
  {
    "code": "002-10.032.007",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: TROLLEY BRIDGE INDEXER NO.2"
  },
  {
    "code": "002-10.032.008",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: TROLLEY BRIDGE INDEXER NO.3"
  },
  {
    "code": "002-10.032.009",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: TROLLEY BRIDGE INDEXER NO.4"
  },
  {
    "code": "002-10.032.010",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: TRANSFER CARRIAGE INDEXER NO.1"
  },
  {
    "code": "002-10.032.011",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: TRANSFER CARRIAGE INDEXER NO.2"
  },
  {
    "code": "002-10.032.012",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: COMPRESSOR"
  },
  {
    "code": "002-10.032.013",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: CONDENSATE PIT C/W PUMP NO 1"
  },
  {
    "code": "002-10.032.014",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: CONDENSATE PIT C/W PUMP NO 2"
  },
  {
    "code": "002-10.032.015",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: PANEL STERILIZER"
  },
  {
    "code": "002-10.032.016",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: BOLLARD NO.3"
  },
  {
    "code": "002-10.032.017",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: BOLLARD NO.4"
  },
  {
    "code": "002-10.032.018",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: BOLLARD NO.5"
  },
  {
    "code": "002-10.032.019",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: BOLLARD NO.6"
  },
  {
    "code": "002-10.032.020",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: FAT PIT TANK NO.2"
  },
  {
    "code": "002-10.032.021",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: CAPSTAN NO.2"
  },
  {
    "code": "002-10.032.022",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: CAPSTAN NO.3"
  },
  {
    "code": "002-10.032.023",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: STERILIZER NO.1"
  },
  {
    "code": "002-10.032.024",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: STERILIZER NO.2"
  },
  {
    "code": "002-10.032.025",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: STERILIZER NO.3"
  },
  {
    "code": "002-10.032.026",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: INDEXER RAIL TRACK NO 1"
  },
  {
    "code": "002-10.032.027",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: INDEXER RAIL TRACK NO 2"
  },
  {
    "code": "002-10.032.028",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: INDEXER RAIL TRACK NO 3"
  },
  {
    "code": "002-10.032.029",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: INDEXER RAIL TRACK NO 4"
  },
  {
    "code": "002-10.032.030",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: INDEXER 2"
  },
  {
    "code": "002-10.032.031",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: CATWALK C/W PLATFORM"
  },
  {
    "code": "002-10.032.032",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: TRANSFER CARRIAGE NO 1"
  },
  {
    "code": "002-10.032.033",
    "label": "PT. MUL (MILL): DIVISI-STERILIZER: CAPSTAN NO. 4"
  },
  {
    "code": "002-10.033",
    "label": "PT. MUL (MILL): DIVISI-THRESHER"
  },
  {
    "code": "002-10.033.001",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: GENERAL"
  },
  {
    "code": "002-10.033.002",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: TRANSFER CARRIAGE NO.2"
  },
  {
    "code": "002-10.033.003",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: HYDRAULIC POWERPACK CAPSTANS NO.4"
  },
  {
    "code": "002-10.033.004",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: TIPPLER"
  },
  {
    "code": "002-10.033.005",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: RAIL TRACK"
  },
  {
    "code": "002-10.033.006",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: INCLINED SCRAPPER BUNCH ELEVATOR"
  },
  {
    "code": "002-10.033.007",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: HORIZONTAL EMPTY BUNCH CONVEYOR NO.1"
  },
  {
    "code": "002-10.033.008",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: HORIZONTAL EMPTY BUNCH CONVEYOR NO.2"
  },
  {
    "code": "002-10.033.009",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: HORIZONTAL EMPTY BUNCH CONVEYOR TO BUNCH PRESS"
  },
  {
    "code": "002-10.033.010",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: INCLINED EMPTY BUNCH ELEVATOR NO.1"
  },
  {
    "code": "002-10.033.011",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: INCLINED EMPTY BUNCH ELEVATOR NO.2"
  },
  {
    "code": "002-10.033.012",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: INCLINED EMPTY BUNCH ELEVATOR NO.3"
  },
  {
    "code": "002-10.033.013",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: THRESSER DRUM NO.1"
  },
  {
    "code": "002-10.033.014",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: THRESSER DRUM NO.2"
  },
  {
    "code": "002-10.033.015",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: THRESSER DRUM NO.3"
  },
  {
    "code": "002-10.033.016",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: UNDER THRESHER CONVEYOR NO.1"
  },
  {
    "code": "002-10.033.017",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: UNDER THRESHER CONVEYOR NO.2"
  },
  {
    "code": "002-10.033.018",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: UNDER THRESHER CONVEYOR NO.3"
  },
  {
    "code": "002-10.033.019",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: BOTTOM CROSS CONVEYOR NO.1"
  },
  {
    "code": "002-10.033.020",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: BOTTOM CROSS CONVEYOR NO.2"
  },
  {
    "code": "002-10.033.021",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: MESIN PEMIPIL"
  },
  {
    "code": "002-10.033.022",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: CATWALK C/W PLATFORM"
  },
  {
    "code": "002-10.033.023",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: INCINERATOR NO 1"
  },
  {
    "code": "002-10.033.024",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: INCINERATOR NO 2"
  },
  {
    "code": "002-10.033.025",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: PANEL MCC 2"
  },
  {
    "code": "002-10.033.026",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: BUNCH CRUSHER"
  },
  {
    "code": "002-10.033.027",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: HYDRAULIC POWERPACK TIPPLER"
  },
  {
    "code": "002-10.033.028",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: AUTO FEEDER"
  },
  {
    "code": "002-10.033.029",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: RECYLING ELEVATOR NO.1"
  },
  {
    "code": "002-10.033.030",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: RECYLING ELEVATOR NO.2"
  },
  {
    "code": "002-10.033.031",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: FRUIT ELEVATOR NO.1"
  },
  {
    "code": "002-10.033.032",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: FRUIT ELEVATOR NO.2"
  },
  {
    "code": "002-10.033.033",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: FRUIT ELEVATOR NO.3"
  },
  {
    "code": "002-10.033.034",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: FRUIT DISTRIBUTING CONVEYOR"
  },
  {
    "code": "002-10.033.035",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: BOLLARD NO.7"
  },
  {
    "code": "002-10.033.036",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: EMPTY BUNCH PRESS NO.1"
  },
  {
    "code": "002-10.033.037",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: EMPTY BUNCH PRESS NO.2"
  },
  {
    "code": "002-10.033.038",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: VIBRATING"
  },
  {
    "code": "002-10.033.039",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: LIQUOR OIL TANK C/W POMPA"
  },
  {
    "code": "002-10.033.040",
    "label": "PT. MUL (MILL): DIVISI-THRESHER: SHREDDER"
  },
  {
    "code": "002-10.034",
    "label": "PT. MUL (MILL): DIVISI-PRESSING"
  },
  {
    "code": "002-10.034.001",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: GENERAL"
  },
  {
    "code": "002-10.034.002",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: TOP CROSS CONVEYOR"
  },
  {
    "code": "002-10.034.003",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: DIGESTER NO.1"
  },
  {
    "code": "002-10.034.004",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: DIGESTER NO.2"
  },
  {
    "code": "002-10.034.005",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: DIGESTER NO.3"
  },
  {
    "code": "002-10.034.006",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: DIGESTER NO.4"
  },
  {
    "code": "002-10.034.007",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: DIGESTER NO.5"
  },
  {
    "code": "002-10.034.008",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: DIGESTER NO.6"
  },
  {
    "code": "002-10.034.009",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: RECYCLING FRUIT CONVEYOR"
  },
  {
    "code": "002-10.034.010",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: RECYCLING CHUTE FRUIT"
  },
  {
    "code": "002-10.034.011",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: SCREW PRESS NO.1"
  },
  {
    "code": "002-10.034.012",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: SCREW PRESS NO.2"
  },
  {
    "code": "002-10.034.013",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: SCREW PRESS NO.3"
  },
  {
    "code": "002-10.034.014",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: SCREW PRESS NO.4"
  },
  {
    "code": "002-10.034.015",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: SCREW PRESS NO.5"
  },
  {
    "code": "002-10.034.016",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: SCREW PRESS NO.6"
  },
  {
    "code": "002-10.034.017",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: HYDRAULIC POWERPACK SCREW PRESS NO.1"
  },
  {
    "code": "002-10.034.018",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: HYDRAULIC POWERPACK SCREW PRESS NO.2"
  },
  {
    "code": "002-10.034.019",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: HYDRAULIC POWERPACK SCREW PRESS NO.3"
  },
  {
    "code": "002-10.034.020",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: HYDRAULIC POWERPACK SCREW PRESS NO.4"
  },
  {
    "code": "002-10.034.021",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: HYDRAULIC POWERPACK SCREW PRESS NO.5"
  },
  {
    "code": "002-10.034.022",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: HYDRAULIC POWERPACK SCREW PRESS NO.6"
  },
  {
    "code": "002-10.034.023",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: CBC NO.1"
  },
  {
    "code": "002-10.034.024",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: CBC NO.2"
  },
  {
    "code": "002-10.034.025",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: PANEL CONTROL SCREW PRESS & DIGESTER NO 1"
  },
  {
    "code": "002-10.034.026",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: PANEL CONTROL SCREW PRESS & DIGESTER NO 2"
  },
  {
    "code": "002-10.034.027",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: PANEL CONTROL SCREW PRESS & DIGESTER NO 3"
  },
  {
    "code": "002-10.034.028",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: PANEL CONTROL SCREW PRESS & DIGESTER NO 4"
  },
  {
    "code": "002-10.034.029",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: PANEL CONTROL SCREW PRESS & DIGESTER NO 5"
  },
  {
    "code": "002-10.034.030",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: PANEL CONTROL SCREW PRESS & DIGESTER NO 6"
  },
  {
    "code": "002-10.034.031",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: PANEL MCC 3"
  },
  {
    "code": "002-10.034.032",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: OIL GUTTER"
  },
  {
    "code": "002-10.034.033",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: VIBRATING SCREEN NO.1"
  },
  {
    "code": "002-10.034.034",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: VIBRATING SCREEN NO.2"
  },
  {
    "code": "002-10.034.035",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: VIBRATING SCREEN NO.3"
  },
  {
    "code": "002-10.034.036",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: CRUDE OIL TANK"
  },
  {
    "code": "002-10.034.037",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: CRUDE OIL PUMP NO.1"
  },
  {
    "code": "002-10.034.038",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: CRUDE OIL PUMP NO.2"
  },
  {
    "code": "002-10.034.039",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: CATWALK C/W PLATFORM"
  },
  {
    "code": "002-10.034.040",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: SAND TRAP TANK NO.1"
  },
  {
    "code": "002-10.034.041",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: SAND TRAP TANK NO.2"
  },
  {
    "code": "002-10.034.042",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: SLUDGE WASTE CONVEYOR"
  },
  {
    "code": "002-10.034.043",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: DISTRIBUTING CONVEYOR"
  },
  {
    "code": "002-10.034.044",
    "label": "PT. MUL (MILL): DIVISI-PRESSING: DIGESTER NO. 7"
  },
  {
    "code": "002-10.035",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION"
  },
  {
    "code": "002-10.035.001",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: GENERAL"
  },
  {
    "code": "002-10.035.002",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: C.S.TANK NO.1"
  },
  {
    "code": "002-10.035.003",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: C.S.TANK NO.2"
  },
  {
    "code": "002-10.035.004",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: SLUDGE TANK"
  },
  {
    "code": "002-10.035.005",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: OIL TANK"
  },
  {
    "code": "002-10.035.006",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: FAT PIT TANK NO.1"
  },
  {
    "code": "002-10.035.007",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: RECLAIMED OIL PUMP NO.1"
  },
  {
    "code": "002-10.035.008",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: RECLAIMED OIL PUMP NO.2"
  },
  {
    "code": "002-10.035.009",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: RECLAIMED OIL PUMP NO.3"
  },
  {
    "code": "002-10.035.010",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: SLUDGE PIT PUMP NO.1"
  },
  {
    "code": "002-10.035.011",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: SLUDGE PIT PUMP NO.2"
  },
  {
    "code": "002-10.035.012",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: SLUDGE BUFFER TANK"
  },
  {
    "code": "002-10.035.013",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: DECANTER NO.1"
  },
  {
    "code": "002-10.035.014",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: DECANTER NO.2"
  },
  {
    "code": "002-10.035.015",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: PANEL DECANTER NO.1"
  },
  {
    "code": "002-10.035.016",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: PANEL DECANTER NO.2"
  },
  {
    "code": "002-10.035.017",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: SOLID CONVEYOR"
  },
  {
    "code": "002-10.035.018",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: OIL PURIFIER  C/W POMPA NO.1"
  },
  {
    "code": "002-10.035.019",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: OIL PURIFIER  C/W POMPA NO.2"
  },
  {
    "code": "002-10.035.020",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: OIL PURIFIER  C/W POMPA NO.3"
  },
  {
    "code": "002-10.035.021",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: PANEL OIL PURIFIER NO.1"
  },
  {
    "code": "002-10.035.022",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: PANEL OIL PURIFIER NO.2"
  },
  {
    "code": "002-10.035.023",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: PANEL OIL PURIFIER NO.3"
  },
  {
    "code": "002-10.035.024",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: VACUUM PUMP"
  },
  {
    "code": "002-10.035.025",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: OIL TRANSFER PUMP NO 1"
  },
  {
    "code": "002-10.035.026",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: OIL TRANSFER PUMP NO 2"
  },
  {
    "code": "002-10.035.027",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: HOT WELL TANK"
  },
  {
    "code": "002-10.035.028",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: HOT WELL PUMP NO.1"
  },
  {
    "code": "002-10.035.029",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: HOT WELL PUMP NO.2"
  },
  {
    "code": "002-10.035.030",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: HOT WATER TANK"
  },
  {
    "code": "002-10.035.031",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: SINGLE STAGE CYCLONE NO.1"
  },
  {
    "code": "002-10.035.032",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: SINGLE CYCLONE PUMP NO.1"
  },
  {
    "code": "002-10.035.033",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: SINGLE CYCLONE PUMP NO.2"
  },
  {
    "code": "002-10.035.034",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: MULTI STAGE CYCLONE NO.2"
  },
  {
    "code": "002-10.035.035",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: MULTI CYCLONE PUMP NO.1"
  },
  {
    "code": "002-10.035.036",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: MULTI CYCLONE PUMP NO.2"
  },
  {
    "code": "002-10.035.037",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: VACUUM TANK"
  },
  {
    "code": "002-10.035.038",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: PANEL MCC 5"
  },
  {
    "code": "002-10.035.039",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: SOLID HOPPER C/W CONVEYOR"
  },
  {
    "code": "002-10.035.040",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: RECOVERY TANK NO 1"
  },
  {
    "code": "002-10.035.041",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: RECOVERY TANK NO 2"
  },
  {
    "code": "002-10.035.042",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: RECOVERY TANK NO 3"
  },
  {
    "code": "002-10.035.043",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: VIBRATING SCREEN SINGLE DECK"
  },
  {
    "code": "002-10.035.044",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: TRANSFER PUMP NO 1 (dari fatpit 1 ke fatpit 2)"
  },
  {
    "code": "002-10.035.045",
    "label": "PT. MUL (MILL): DIVISI-CLARIFICATION: TRANSFER PUMP NO 2 (dari fatpit 1 ke fatpit 2)"
  },
  {
    "code": "002-10.036",
    "label": "PT. MUL (MILL): DIVISI-KERNEL"
  },
  {
    "code": "002-10.036.001",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: GENERAL"
  },
  {
    "code": "002-10.036.002",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: NUT POLISHING DRUM NO 1"
  },
  {
    "code": "002-10.036.003",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: NUT POLISHING DRUM NO 2"
  },
  {
    "code": "002-10.036.004",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: BROKEN KERNEL FAN"
  },
  {
    "code": "002-10.036.005",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET NUT CONVEYOR NO 1"
  },
  {
    "code": "002-10.036.006",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET NUT CONVEYOR NO 2"
  },
  {
    "code": "002-10.036.007",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: DESTONER FAN NO.1"
  },
  {
    "code": "002-10.036.008",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: DESTONER FAN NO.2"
  },
  {
    "code": "002-10.036.009",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: DESTONER AIRLOCK NO.1"
  },
  {
    "code": "002-10.036.010",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: DESTONER AIRLOCK NO.2"
  },
  {
    "code": "002-10.036.011",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: DESTONER CYCLONE C/W AIRLOCK NO.1"
  },
  {
    "code": "002-10.036.012",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: DESTONER CYCLONE C/W AIRLOCK NO.2"
  },
  {
    "code": "002-10.036.013",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: NUT GRADING DRUM NO.1"
  },
  {
    "code": "002-10.036.014",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: NUT GRADING DRUM NO.2"
  },
  {
    "code": "002-10.036.015",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: NUT HOPPER"
  },
  {
    "code": "002-10.036.016",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET SHELL HOPPER"
  },
  {
    "code": "002-10.036.017",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: DRY SHELL HOPPER"
  },
  {
    "code": "002-10.036.018",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: RIPPLE MILL C/W VIBRATOR FEEDER NO.1"
  },
  {
    "code": "002-10.036.019",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: RIPPLE MILL C/W VIBRATOR FEEDER NO.2"
  },
  {
    "code": "002-10.036.020",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: RIPPLE MILL C/W VIBRATOR FEEDER NO.3"
  },
  {
    "code": "002-10.036.021",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: RIPPLE MILL C/W VIBRATOR FEEDER NO.4"
  },
  {
    "code": "002-10.036.022",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: CRACKED MIXTURE CONVEYOR NO.1"
  },
  {
    "code": "002-10.036.023",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: CRACKED MIXTURE CONVEYOR NO.2"
  },
  {
    "code": "002-10.036.024",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: CM ELEVATOR NO.1"
  },
  {
    "code": "002-10.036.025",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: CM ELEVATOR NO.2"
  },
  {
    "code": "002-10.036.026",
    "label": "PT. MUL (MILL): DIVISI-KERNEL:  LTDS FAN C/W AIRLOCK NO.1"
  },
  {
    "code": "002-10.036.027",
    "label": "PT. MUL (MILL): DIVISI-KERNEL:  LTDS FAN C/W AIRLOCK NO.2"
  },
  {
    "code": "002-10.036.028",
    "label": "PT. MUL (MILL): DIVISI-KERNEL:  LTDS FAN C/W AIRLOCK NO.3"
  },
  {
    "code": "002-10.036.029",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: LTDS FAN C/W AIRLOCK NO.4"
  },
  {
    "code": "002-10.036.030",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: CYCLONE C/W DUCTING & AIRLOCK NO 1"
  },
  {
    "code": "002-10.036.031",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: CYCLONE C/W DUCTING & AIRLOCK NO 2"
  },
  {
    "code": "002-10.036.032",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: CYCLONE C/W DUCTING & AIRLOCK NO 3"
  },
  {
    "code": "002-10.036.033",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: CYCLONE C/W DUCTING & AIRLOCK NO 4"
  },
  {
    "code": "002-10.036.034",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: VIBRATING CLAYBATH C/W PUMP NO1"
  },
  {
    "code": "002-10.036.035",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: VIBRATING CLAYBATH C/W PUMP NO2"
  },
  {
    "code": "002-10.036.036",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET KERNEL CONVEYOR"
  },
  {
    "code": "002-10.036.037",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET KERNEL ELEVATOR"
  },
  {
    "code": "002-10.036.038",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET SHELL CONVEYOR NO.1"
  },
  {
    "code": "002-10.036.039",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET SHELL CONVEYOR NO.2"
  },
  {
    "code": "002-10.036.040",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET SHELL CONVEYOR NO.3"
  },
  {
    "code": "002-10.036.041",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET SHELL CONVEYOR NO.4"
  },
  {
    "code": "002-10.036.042",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET SHELL CONVEYOR NO.5"
  },
  {
    "code": "002-10.036.043",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET SHELL TRANSPORT FAN"
  },
  {
    "code": "002-10.036.044",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET SHELL ELEVATOR"
  },
  {
    "code": "002-10.036.045",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET KERNEL DISTRIBUTING CONVEYOR"
  },
  {
    "code": "002-10.036.046",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: KERNEL SILO C/W HEATER & FAN NO 1"
  },
  {
    "code": "002-10.036.047",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: KERNEL SILO C/W HEATER & FAN NO 2"
  },
  {
    "code": "002-10.036.048",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: KERNEL SILO C/W HEATER & FAN NO 3"
  },
  {
    "code": "002-10.036.049",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: KERNEL SILO C/W HEATER & FAN NO 4"
  },
  {
    "code": "002-10.036.050",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: KERNEL SILO VIBRATING NO 1"
  },
  {
    "code": "002-10.036.051",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: KERNEL SILO VIBRATING NO 2"
  },
  {
    "code": "002-10.036.052",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: KERNEL SILO VIBRATING NO 3"
  },
  {
    "code": "002-10.036.053",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: KERNEL SILO VIBRATING NO 4"
  },
  {
    "code": "002-10.036.054",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: DRY KERNEL CONVEYOR NO 1"
  },
  {
    "code": "002-10.036.055",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: DRY KERNEL CONVEYOR NO 2"
  },
  {
    "code": "002-10.036.056",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: CATWALK C/W PLATFORM"
  },
  {
    "code": "002-10.036.057",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: KERNEL TRANSPORT FAN C/W DUCTING&AIRLOCK"
  },
  {
    "code": "002-10.036.058",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: KERNEL STORAGE BIN"
  },
  {
    "code": "002-10.036.059",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: KERNEL DISTRIBUTING STORAGE BIN"
  },
  {
    "code": "002-10.036.060",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: PANEL MCC 4"
  },
  {
    "code": "002-10.036.061",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: FIBRE SHELL CONVEYOR"
  },
  {
    "code": "002-10.036.062",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: FIBRE CYCLONE C/W AIRLOCK NO 1"
  },
  {
    "code": "002-10.036.063",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: FIBRE CYCLONE C/W AIRLOCK NO 2"
  },
  {
    "code": "002-10.036.064",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: FIBRE CYCLONE FAN C/W DUCTING NO 1"
  },
  {
    "code": "002-10.036.065",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: FIBRE CYCLONE FAN C/W DUCTING NO 2"
  },
  {
    "code": "002-10.036.066",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: CLAYBATH AGITATOR"
  },
  {
    "code": "002-10.036.067",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: WET NUT RECYCLING CONVEYOR"
  },
  {
    "code": "002-10.036.068",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: NUT ELEVATOR"
  },
  {
    "code": "002-10.036.069",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: INCLENED SHELL CONVEYOR"
  },
  {
    "code": "002-10.036.070",
    "label": "PT. MUL (MILL): DIVISI-KERNEL: SHELL ELEVATOR"
  },
  {
    "code": "002-10.037",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT"
  },
  {
    "code": "002-10.037.001",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: GENERAL"
  },
  {
    "code": "002-10.037.002",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.1"
  },
  {
    "code": "002-10.037.003",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.2"
  },
  {
    "code": "002-10.037.004",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.3"
  },
  {
    "code": "002-10.037.005",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.4"
  },
  {
    "code": "002-10.037.006",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.5"
  },
  {
    "code": "002-10.037.007",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.6"
  },
  {
    "code": "002-10.037.008",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.7"
  },
  {
    "code": "002-10.037.009",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.8"
  },
  {
    "code": "002-10.037.010",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.9"
  },
  {
    "code": "002-10.037.011",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.10"
  },
  {
    "code": "002-10.037.012",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.11"
  },
  {
    "code": "002-10.037.013",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.12"
  },
  {
    "code": "002-10.037.014",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.13"
  },
  {
    "code": "002-10.037.015",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.14"
  },
  {
    "code": "002-10.037.016",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.15"
  },
  {
    "code": "002-10.037.017",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.16"
  },
  {
    "code": "002-10.037.018",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.17"
  },
  {
    "code": "002-10.037.019",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.18"
  },
  {
    "code": "002-10.037.020",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM LIMBAH NO.19"
  },
  {
    "code": "002-10.037.021",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: KOLAM PENDINGIN"
  },
  {
    "code": "002-10.037.022",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA KOLAM PENDINGIN NO.1"
  },
  {
    "code": "002-10.037.023",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA KOLAM PENDINGIN NO.2"
  },
  {
    "code": "002-10.037.024",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA INJEKTOR NO.1"
  },
  {
    "code": "002-10.037.025",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA INJEKTOR NO.2"
  },
  {
    "code": "002-10.037.026",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA INJEKTOR NO.3"
  },
  {
    "code": "002-10.037.027",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA VAUGHAN"
  },
  {
    "code": "002-10.037.028",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: AERATOR SAMPAN NO 1"
  },
  {
    "code": "002-10.037.029",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: AERATOR SAMPAN NO 2"
  },
  {
    "code": "002-10.037.030",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: AERATOR SAMPAN NO 3"
  },
  {
    "code": "002-10.037.031",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: FLOATING AERATOR NO.1"
  },
  {
    "code": "002-10.037.032",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: FLOATING AERATOR NO.2"
  },
  {
    "code": "002-10.037.033",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA CELUP  FLYGHT NO.1"
  },
  {
    "code": "002-10.037.034",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA CELUP  FLYGHT NO.2"
  },
  {
    "code": "002-10.037.035",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA CELUP  FLYGHT NO.3"
  },
  {
    "code": "002-10.037.036",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA CELUP  FLYGHT NO.4"
  },
  {
    "code": "002-10.037.037",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA CELUP  FLYGHT NO.5"
  },
  {
    "code": "002-10.037.038",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA CELUP LOWARA"
  },
  {
    "code": "002-10.037.039",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: POMPA CELUP SHAUFON"
  },
  {
    "code": "002-10.037.040",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: TRANSFER PUMP NO 1"
  },
  {
    "code": "002-10.037.041",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: TRANSFER PUMP NO 2"
  },
  {
    "code": "002-10.037.042",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: PANEL MCC"
  },
  {
    "code": "002-10.037.043",
    "label": "PT. MUL (MILL): DIVISI-EFFLUENT: MESIN POTONG RUMPUT (EFFLUENT)"
  },
  {
    "code": "002-10.038",
    "label": "PT. MUL (MILL): DIVISI-BOILER"
  },
  {
    "code": "002-10.038.001",
    "label": "PT. MUL (MILL): DIVISI-BOILER: GENERAL"
  },
  {
    "code": "002-10.038.002",
    "label": "PT. MUL (MILL): DIVISI-BOILER: DEARATOR PUMP NO.1"
  },
  {
    "code": "002-10.038.003",
    "label": "PT. MUL (MILL): DIVISI-BOILER: DEARATOR PUMP NO.2"
  },
  {
    "code": "002-10.038.004",
    "label": "PT. MUL (MILL): DIVISI-BOILER: INDUCED DRAFT FAN C/W MOTOR"
  },
  {
    "code": "002-10.038.005",
    "label": "PT. MUL (MILL): DIVISI-BOILER: FORCED DRAFT FAN C/W MOTOR"
  },
  {
    "code": "002-10.038.006",
    "label": "PT. MUL (MILL): DIVISI-BOILER: SECONDARY DRAFT FAN C/W MOTOR"
  },
  {
    "code": "002-10.038.007",
    "label": "PT. MUL (MILL): DIVISI-BOILER: ELECTRIC DRIVEN PUMP NO 1"
  },
  {
    "code": "002-10.038.008",
    "label": "PT. MUL (MILL): DIVISI-BOILER: ELECTRIC DRIVEN PUMP NO 2"
  },
  {
    "code": "002-10.038.009",
    "label": "PT. MUL (MILL): DIVISI-BOILER: DUST COLLECTOR DAMPER C/W AIRLOCK NO 1"
  },
  {
    "code": "002-10.038.010",
    "label": "PT. MUL (MILL): DIVISI-BOILER: DUST COLLECTOR DAMPER C/W AIRLOCK NO 2"
  },
  {
    "code": "002-10.038.011",
    "label": "PT. MUL (MILL): DIVISI-BOILER: TURBIN PUMP"
  },
  {
    "code": "002-10.038.012",
    "label": "PT. MUL (MILL): DIVISI-BOILER: FUEL FEEDER FAN"
  },
  {
    "code": "002-10.038.013",
    "label": "PT. MUL (MILL): DIVISI-BOILER: FUEL AUTO FEEDER"
  },
  {
    "code": "002-10.038.014",
    "label": "PT. MUL (MILL): DIVISI-BOILER: PANEL CONTROL BOILER"
  },
  {
    "code": "002-10.038.015",
    "label": "PT. MUL (MILL): DIVISI-BOILER: FEED WATER TANK"
  },
  {
    "code": "002-10.038.016",
    "label": "PT. MUL (MILL): DIVISI-BOILER: DEARATOR TANK"
  },
  {
    "code": "002-10.038.017",
    "label": "PT. MUL (MILL): DIVISI-BOILER: PANEL MCC"
  },
  {
    "code": "002-10.038.018",
    "label": "PT. MUL (MILL): DIVISI-BOILER: INTERNAL CHEMICAL DOSING PUMP NO 1 C/W STIRRER"
  },
  {
    "code": "002-10.038.019",
    "label": "PT. MUL (MILL): DIVISI-BOILER: INTERNAL CHEMICAL DOSING PUMP NO 2 C/W STIRRER"
  },
  {
    "code": "002-10.038.020",
    "label": "PT. MUL (MILL): DIVISI-BOILER: CATWALK C/W PLATFORM"
  },
  {
    "code": "002-10.038.021",
    "label": "PT. MUL (MILL): DIVISI-BOILER: BOILER"
  },
  {
    "code": "002-10.038.022",
    "label": "PT. MUL (MILL): DIVISI-BOILER: COMPRESSOR"
  },
  {
    "code": "002-10.038.023",
    "label": "PT. MUL (MILL): DIVISI-BOILER: RECYCLING FUEL BUCKET ELEVATOR"
  },
  {
    "code": "002-10.038.024",
    "label": "PT. MUL (MILL): DIVISI-BOILER: FUEL DISTRIBUTING CONVEYOR"
  },
  {
    "code": "002-10.039",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT"
  },
  {
    "code": "002-10.039.001",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: GENERAL"
  },
  {
    "code": "002-10.039.002",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: WATER INTAKE PUMP NO.1"
  },
  {
    "code": "002-10.039.003",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: WATER INTAKE PUMP NO.2"
  },
  {
    "code": "002-10.039.004",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: WATER INTAKE PUMP NO.3"
  },
  {
    "code": "002-10.039.005",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: WATER INTAKE PUMP NO.4"
  },
  {
    "code": "002-10.039.006",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: WATER INTAKE PUMP NO.5"
  },
  {
    "code": "002-10.039.007",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: WATER INTAKE PUMP NO.6"
  },
  {
    "code": "002-10.039.008",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: EXTERNAL CHEMICAL DOSING PUMP NO.1"
  },
  {
    "code": "002-10.039.009",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: EXTERNAL CHEMICAL DOSING PUMP NO.2"
  },
  {
    "code": "002-10.039.010",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: EXTERNAL CHEMICAL DOSING PUMP NO.3"
  },
  {
    "code": "002-10.039.011",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: SAND FILTER TANK C/W PUMP NO.1"
  },
  {
    "code": "002-10.039.012",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: SAND FILTER TANK C/W PUMP NO.2"
  },
  {
    "code": "002-10.039.013",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: POMPA HYDRANT"
  },
  {
    "code": "002-10.039.014",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: WATER TOWER TANK"
  },
  {
    "code": "002-10.039.015",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: WATER CLARIFIER TANK"
  },
  {
    "code": "002-10.039.016",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: REVERSE OSMOSIS (RO)"
  },
  {
    "code": "002-10.039.017",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: CARBON PUMP"
  },
  {
    "code": "002-10.039.018",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: PANEL MCC"
  },
  {
    "code": "002-10.039.019",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: KATION TANK C/W PUMP"
  },
  {
    "code": "002-10.039.020",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: ANION TANK C/W PUMP"
  },
  {
    "code": "002-10.039.021",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: RUMAH POMPA"
  },
  {
    "code": "002-10.039.022",
    "label": "PT. MUL (MILL): DIVISI-WATER TREATMENT: POMPA DIESEL"
  },
  {
    "code": "002-10.040",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE"
  },
  {
    "code": "002-10.040.001",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE: GENERAL"
  },
  {
    "code": "002-10.040.002",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE: GENSET 1"
  },
  {
    "code": "002-10.040.003",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE: GENSET 2"
  },
  {
    "code": "002-10.040.004",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE: TURBIN  C/W VALVE & PIPING NO.1"
  },
  {
    "code": "002-10.040.005",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE: TURBIN  C/W VALVE & PIPING NO.2"
  },
  {
    "code": "002-10.040.006",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE: MAIN LIGHTING PANEL"
  },
  {
    "code": "002-10.040.007",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE: FUEL STORAGE DAILY TANK"
  },
  {
    "code": "002-10.040.008",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE: BACK PRESSURE VESSEL C/W VALVE & PIPING"
  },
  {
    "code": "002-10.040.009",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE: AUTOMATIC STEAM REDUCING VALVE"
  },
  {
    "code": "002-10.040.010",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE: MAIN SWITCH BOARD"
  },
  {
    "code": "002-10.040.011",
    "label": "PT. MUL (MILL): DIVISI-ENGINE/POWER HOUSE: GENSET 3"
  },
  {
    "code": "002-10.041",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR"
  },
  {
    "code": "002-10.041.001",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: GENERAL"
  },
  {
    "code": "002-10.041.002",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: SINGLE STAGE CYCLONE NO.1"
  },
  {
    "code": "002-10.041.003",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: SINGLE CYCLONE PUMP NO.1"
  },
  {
    "code": "002-10.041.004",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: SINGLE CYCLONE PUMP NO.2"
  },
  {
    "code": "002-10.041.005",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: MULTI STAGE CYCLONE NO.2"
  },
  {
    "code": "002-10.041.006",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: MULTI CYCLONE PUMP NO.1"
  },
  {
    "code": "002-10.041.007",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: MULTI CYCLONE PUMP NO.2"
  },
  {
    "code": "002-10.041.008",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: BUFFER TANK UMPAN SEPARATOR"
  },
  {
    "code": "002-10.041.009",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: HOT WATER TANK"
  },
  {
    "code": "002-10.041.010",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: SLUDGE SEPARATOR NO.1"
  },
  {
    "code": "002-10.041.011",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: SLUDGE SEPARATOR NO.2"
  },
  {
    "code": "002-10.041.012",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: SLUDGE SEPARATOR NO.3"
  },
  {
    "code": "002-10.041.013",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: RECYCLING OIL PUMP NO.1"
  },
  {
    "code": "002-10.041.014",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: RECYCLING OIL PUMP NO.2"
  },
  {
    "code": "002-10.041.015",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: VIBRATING SCREEN SLUDGE SEPARATOR"
  },
  {
    "code": "002-10.041.016",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: PIPING SLUDGE SEPARATOR"
  },
  {
    "code": "002-10.041.017",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: PANEL SLUDGE SEPARATOR NO.1"
  },
  {
    "code": "002-10.041.018",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: PANEL SLUDGE SEPARATOR NO.2"
  },
  {
    "code": "002-10.041.019",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: PANEL SLUDGE SEPARATOR NO.3"
  },
  {
    "code": "002-10.041.020",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: CATWALK C/W PLATFORM"
  },
  {
    "code": "002-10.041.021",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: BRUSH STRAINER"
  },
  {
    "code": "002-10.041.027",
    "label": "PT. MUL (MILL): DIVISI-SLUDGE SPARATOR: PANEL MCC"
  },
  {
    "code": "002-10.042",
    "label": "PT. MUL (MILL): TUNGKU BAKAR"
  },
  {
    "code": "002-10.042.001",
    "label": "PT. MUL (MILL): TUNGKU BAKAR: GENERAL"
  },
  {
    "code": "002-10.042.002",
    "label": "PT. MUL (MILL): TUNGKU BAKAR: INCINERATOR NO 1"
  },
  {
    "code": "002-10.042.003",
    "label": "PT. MUL (MILL): TUNGKU BAKAR: INCINERATOR NO 2"
  },
  {
    "code": "002-10.043",
    "label": "PT. MUL (MILL): BUNCH PRESS"
  },
  {
    "code": "002-10.043.001",
    "label": "PT. MUL (MILL): BUNCH PRESS: GENERAL"
  },
  {
    "code": "002-10.043.002",
    "label": "PT. MUL (MILL): BUNCH PRESS: EMPTY BUNCH PRESS NO. 1"
  },
  {
    "code": "002-10.043.003",
    "label": "PT. MUL (MILL): BUNCH PRESS: EMPTY BUNCH PRESS NO. 2"
  },
  {
    "code": "002-10.043.004",
    "label": "PT. MUL (MILL): BUNCH PRESS: VIBRATING BUNCH PRESS"
  },
  {
    "code": "002-10.043.005",
    "label": "PT. MUL (MILL): BUNCH PRESS: LIQUOR OIL TANK C/W POMPA"
  },
  {
    "code": "002-10.043.006",
    "label": "PT. MUL (MILL): BUNCH PRESS: EMPTY BUNCH SHREDDER BOR"
  },
  {
    "code": "002-10.044",
    "label": "PT. MUL (MILL): DIVISI-PENGANGKUTAN PIHAK LUAR"
  },
  {
    "code": "002-10.044.001",
    "label": "PT. MUL (MILL): DIVISI-PENGANGKUTAN PIHAK LUAR: GENERAL"
  },
  {
    "code": "002-10.101",
    "label": "PT. MUL (MILL): DIVISI-HEAVY EQUIPMENT/ALAT BERAT"
  },
  {
    "code": "002-10.101.001",
    "label": "PT. MUL (MILL): DIVISI-HEAVY EQUIPMENT/ALAT BERAT: GENERAL"
  },
  {
    "code": "002-10.101.011",
    "label": "PT. MUL (MILL): DIVISI-HEAVY EQUIPMENT/ALAT BERAT: WHEEL LOADER UNIT 1"
  },
  {
    "code": "002-10.101.012",
    "label": "PT. MUL (MILL): DIVISI-HEAVY EQUIPMENT/ALAT BERAT: WHEEL LOADER UNIT 2"
  },
  {
    "code": "002-10.101.013",
    "label": "PT. MUL (MILL): DIVISI-HEAVY EQUIPMENT/ALAT BERAT: COLT DIESEL"
  },
  {
    "code": "002-10.101.014",
    "label": "PT. MUL (MILL): DIVISI-HEAVY EQUIPMENT/ALAT BERAT: WHEEL LOADER LG 936 L"
  },
  {
    "code": "002-10.101.015",
    "label": "PT. MUL (MILL): DIVISI-HEAVY EQUIPMENT/ALAT BERAT: WHEEL LOADER SDLG LG 936 L"
  },
  {
    "code": "002-10.102",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT"
  },
  {
    "code": "002-10.102.001",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: General"
  },
  {
    "code": "002-10.102.101",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BM 8052 SC / DUMP TRUCK"
  },
  {
    "code": "002-10.102.102",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BM 8053 SC / DUMP TRUCK"
  },
  {
    "code": "002-10.102.103",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BM 8289 SU / DUMP TRUCK"
  },
  {
    "code": "002-10.102.104",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BM 8290 SU / DUMP TRUCK"
  },
  {
    "code": "002-10.102.105",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BM 8291 SU / DUMP TRUCK"
  },
  {
    "code": "002-10.102.106",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BM 8292 SU / DUMP TRUCK"
  },
  {
    "code": "002-10.102.107",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BM 9780 DE / DUMP TRUCK"
  },
  {
    "code": "002-10.102.108",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BM 9729 DU / DUMP TRUCK"
  },
  {
    "code": "002-10.102.109",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BM 9574 SA ( EX BM 9159 LP / BAK MATI)"
  },
  {
    "code": "002-10.102.110",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BM 9240 BP / BAK MATI"
  },
  {
    "code": "002-10.102.111",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BK 9889 IA / BAK MATI (MISDI)"
  },
  {
    "code": "002-10.102.112",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: BK 9425 BQ / DUMP TRUCK"
  },
  {
    "code": "002-10.102.401",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI 1 (BK 9322 CN)"
  },
  {
    "code": "002-10.102.402",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI 2 (BK 9314 CN)"
  },
  {
    "code": "002-10.102.403",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI 3 (BK 9321 CN)"
  },
  {
    "code": "002-10.102.404",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI 4 (BK 9320 CN)"
  },
  {
    "code": "002-10.102.405",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI 5 (BK 9315 CN)"
  },
  {
    "code": "002-10.102.406",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI 6 (BK 9011 CQ)"
  },
  {
    "code": "002-10.102.407",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI 7 (BK 9012 CQ)"
  },
  {
    "code": "002-10.102.408",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI 8 (BK 9013 CQ)"
  },
  {
    "code": "002-10.102.409",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI BK 8029 FL (EX BK 9315)"
  },
  {
    "code": "002-10.102.409.001",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI BK 8029 FL (EX BK 9315): GENERAL"
  },
  {
    "code": "002-10.102.410",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI BK 8845 FW (EX BK 9322 CN)"
  },
  {
    "code": "002-10.102.411",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI BK 8846 FW (EX BK 9320 CN)"
  },
  {
    "code": "002-10.102.412",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI BK 8847 FW (EX BK 9314 CN)"
  },
  {
    "code": "002-10.102.413",
    "label": "PT. MUL (MILL): DIVISI-TRANSPORT: TANGKI BK 8844 FW (EX BK 9321 CN)"
  },
  {
    "code": "002-20",
    "label": "PT. MUL (ESTATE)"
  },
  {
    "code": "002-20.001",
    "label": "PT. MUL (ESTATE): ADMIN & UMUM"
  },
  {
    "code": "002-20.001.001",
    "label": "PT. MUL (ESTATE): ADMIN & UMUM: GENERAL"
  },
  {
    "code": "002-20.003",
    "label": "PT. MUL (ESTATE): DIVISI-MOBIL OPERASIONAL"
  },
  {
    "code": "002-20.003.001",
    "label": "PT. MUL (ESTATE): DIVISI-MOBIL OPERASIONAL: BK 8140 BY / PICK UP TURBO RANGER"
  },
  {
    "code": "002-20.003.002",
    "label": "PT. MUL (ESTATE): DIVISI-MOBIL OPERASIONAL: BK 9868 GO / STRADA L 200"
  },
  {
    "code": "002-20.003.003",
    "label": "PT. MUL (ESTATE): DIVISI-MOBIL OPERASIONAL: BM 7195 SA / BUS SEKOLAH"
  },
  {
    "code": "002-20.004",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL"
  },
  {
    "code": "002-20.004.001",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 4775 YC / MEGAPRO"
  },
  {
    "code": "002-20.004.002",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 4776 YC / MEGAPRO"
  },
  {
    "code": "002-20.004.003",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 4777 YC / MEGAPRO"
  },
  {
    "code": "002-20.004.004",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 4778 YC / MEGAPRO"
  },
  {
    "code": "002-20.004.005",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 4779 YC / MEGAPRO"
  },
  {
    "code": "002-20.004.006",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 6865 YC / MEGAPRO"
  },
  {
    "code": "002-20.004.007",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 2146 YJ / MEGAPRO"
  },
  {
    "code": "002-20.004.008",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 2147 YJ / MEGAPRO"
  },
  {
    "code": "002-20.004.009",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BK 3061 VF"
  },
  {
    "code": "002-20.004.010",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 4845 SI"
  },
  {
    "code": "002-20.004.011",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 2700 SH"
  },
  {
    "code": "002-20.004.012",
    "label": "PT. MUL (ESTATE): DIVISI-SEPEDA MOTOR OPERASIONAL: BM 4627 DZ"
  },
  {
    "code": "002-20.201",
    "label": "PT. MUL (ESTATE): PRE NUSERY"
  },
  {
    "code": "002-20.201.001",
    "label": "PT. MUL (ESTATE): PRE NUSERY: GENERAL"
  },
  {
    "code": "002-20.201.001.00",
    "label": "PT. MUL (ESTATE): PRE NUSERY: GENERAL: GENERAL"
  },
  {
    "code": "002-20.202",
    "label": "PT. MUL (ESTATE): MAIN NUSERY"
  },
  {
    "code": "002-20.202.001",
    "label": "PT. MUL (ESTATE): MAIN NUSERY: GENERAL"
  },
  {
    "code": "002-20.202.001.00",
    "label": "PT. MUL (ESTATE): MAIN NUSERY: GENERAL: GENERAL"
  },
  {
    "code": "002-20.203",
    "label": "PT. MUL (ESTATE): PEMBIBITAN KARET"
  },
  {
    "code": "002-20.203.001",
    "label": "PT. MUL (ESTATE): PEMBIBITAN KARET: GENERAL"
  },
  {
    "code": "002-20.203.001.00",
    "label": "PT. MUL (ESTATE): PEMBIBITAN KARET: GENERAL: GENERAL"
  },
  {
    "code": "002-20.211",
    "label": "PT. MUL (ESTATE): AFDELING 1"
  },
  {
    "code": "002-20.211.A1",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK A1"
  },
  {
    "code": "002-20.211.A1.96",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK A1: BLOK A1"
  },
  {
    "code": "002-20.211.A2",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK A2"
  },
  {
    "code": "002-20.211.A2.96",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK A2: BLOK A2"
  },
  {
    "code": "002-20.211.B1",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK B1"
  },
  {
    "code": "002-20.211.B1.96",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK B1: BLOK B1"
  },
  {
    "code": "002-20.211.B2",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK B2"
  },
  {
    "code": "002-20.211.B2.96",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK B2: BLOK B2"
  },
  {
    "code": "002-20.211.B3",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK B3"
  },
  {
    "code": "002-20.211.B3.96",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK B3: BLOK B3"
  },
  {
    "code": "002-20.211.C1",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK C1"
  },
  {
    "code": "002-20.211.C1.96",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK C1: BLOK C1"
  },
  {
    "code": "002-20.211.C2",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK C2"
  },
  {
    "code": "002-20.211.C2.96",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK C2: BLOK C2"
  },
  {
    "code": "002-20.211.D1",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK D1"
  },
  {
    "code": "002-20.211.D1.97",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK D1: BLOK D1"
  },
  {
    "code": "002-20.211.D2",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK D2"
  },
  {
    "code": "002-20.211.D2.97",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK D2: BLOK D2"
  },
  {
    "code": "002-20.211.E1",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK E1"
  },
  {
    "code": "002-20.211.E1.98",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK E1: BLOK E1"
  },
  {
    "code": "002-20.211.E2",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK E2"
  },
  {
    "code": "002-20.211.E2.98",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK E2: BLOK E2"
  },
  {
    "code": "002-20.211.E3",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK E3"
  },
  {
    "code": "002-20.211.E3.98",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK E3: BLOK E3"
  },
  {
    "code": "002-20.211.E4",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK E4"
  },
  {
    "code": "002-20.211.E4.98",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK E4: BLOK E4"
  },
  {
    "code": "002-20.211.E5",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK E5"
  },
  {
    "code": "002-20.211.E5.98",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK E5: BLOK E5"
  },
  {
    "code": "002-20.211.F1",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F1"
  },
  {
    "code": "002-20.211.F1.06",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F1: BLOK F1"
  },
  {
    "code": "002-20.211.F10",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F10"
  },
  {
    "code": "002-20.211.F10.06",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F10: BLOK F10"
  },
  {
    "code": "002-20.211.F2",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F2"
  },
  {
    "code": "002-20.211.F2.06",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F2: BLOK F2"
  },
  {
    "code": "002-20.211.F3",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F3"
  },
  {
    "code": "002-20.211.F3.06",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F3: BLOK F3"
  },
  {
    "code": "002-20.211.F4",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F4"
  },
  {
    "code": "002-20.211.F4.00",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F4: BLOK F4"
  },
  {
    "code": "002-20.211.F5",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F5"
  },
  {
    "code": "002-20.211.F5.00",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F5: BLOK F5"
  },
  {
    "code": "002-20.211.F6",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F6"
  },
  {
    "code": "002-20.211.F6.00",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F6: BLOK F6"
  },
  {
    "code": "002-20.211.F7",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F7"
  },
  {
    "code": "002-20.211.F7.00",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F7: BLOK F7"
  },
  {
    "code": "002-20.211.F8",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F8"
  },
  {
    "code": "002-20.211.F8.00",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F8: BLOK F8"
  },
  {
    "code": "002-20.211.F9",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F9"
  },
  {
    "code": "002-20.211.F9.00",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK F9: BLOK F9"
  },
  {
    "code": "002-20.211.Q",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK Q"
  },
  {
    "code": "002-20.211.Q.00",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK Q: BLOK Q"
  },
  {
    "code": "002-20.211.Z1",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK Z1"
  },
  {
    "code": "002-20.211.Z1.96",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK Z1: BLOK Z1"
  },
  {
    "code": "002-20.211.Z2",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK Z2"
  },
  {
    "code": "002-20.211.Z2.97",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK Z2: BLOK Z2"
  },
  {
    "code": "002-20.211.Z3",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK Z3"
  },
  {
    "code": "002-20.211.Z3.03",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK Z3: BLOK Z3"
  },
  {
    "code": "002-20.211.Z4",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK Z4"
  },
  {
    "code": "002-20.211.Z4.06",
    "label": "PT. MUL (ESTATE): AFDELING 1 : BLOK Z4: BLOK Z4"
  },
  {
    "code": "002-20.212",
    "label": "PT. MUL (ESTATE): AFDELING 2"
  },
  {
    "code": "002-20.212.G1",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G1"
  },
  {
    "code": "002-20.212.G1.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G1: BLOK G1"
  },
  {
    "code": "002-20.212.G10",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G10"
  },
  {
    "code": "002-20.212.G10.00",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G10: BLOK G10"
  },
  {
    "code": "002-20.212.G11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G11"
  },
  {
    "code": "002-20.212.G11.08",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G11: BLOK G11"
  },
  {
    "code": "002-20.212.G11.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G11: BLOK G11"
  },
  {
    "code": "002-20.212.G2",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G2"
  },
  {
    "code": "002-20.212.G2.07",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G2: BLOK G2"
  },
  {
    "code": "002-20.212.G3",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G3"
  },
  {
    "code": "002-20.212.G3.07",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G3: BLOK G3"
  },
  {
    "code": "002-20.212.G3.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G3: BLOK G3"
  },
  {
    "code": "002-20.212.G4",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G4"
  },
  {
    "code": "002-20.212.G4.07",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G4: BLOK G4"
  },
  {
    "code": "002-20.212.G4.10",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G4: BLOK G4"
  },
  {
    "code": "002-20.212.G4.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G4: BLOK G4"
  },
  {
    "code": "002-20.212.G5",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G5"
  },
  {
    "code": "002-20.212.G5.99",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G5: BLOK G5"
  },
  {
    "code": "002-20.212.G6",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G6"
  },
  {
    "code": "002-20.212.G6.99",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G6: BLOK G6"
  },
  {
    "code": "002-20.212.G7",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G7"
  },
  {
    "code": "002-20.212.G7.00",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G7: BLOK G7"
  },
  {
    "code": "002-20.212.G8",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G8"
  },
  {
    "code": "002-20.212.G8.00",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G8: BLOK G8"
  },
  {
    "code": "002-20.212.G9",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G9"
  },
  {
    "code": "002-20.212.G9.99",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK G9: BLOK G9"
  },
  {
    "code": "002-20.212.H1",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H1"
  },
  {
    "code": "002-20.212.H1.02",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H1: BLOK H1"
  },
  {
    "code": "002-20.212.H1.04",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H1: BLOK H1"
  },
  {
    "code": "002-20.212.H1.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H1: BLOK H1"
  },
  {
    "code": "002-20.212.H2",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H2"
  },
  {
    "code": "002-20.212.H2.02",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H2: BLOK H2"
  },
  {
    "code": "002-20.212.H2.07",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H2: BLOK H2"
  },
  {
    "code": "002-20.212.H2.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H2: BLOK H2"
  },
  {
    "code": "002-20.212.H3",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H3"
  },
  {
    "code": "002-20.212.H3.02",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H3: BLOK H3"
  },
  {
    "code": "002-20.212.H4",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H4"
  },
  {
    "code": "002-20.212.H4.04",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H4: BLOK H4"
  },
  {
    "code": "002-20.212.H4.07",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H4: BLOK H4"
  },
  {
    "code": "002-20.212.H5",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H5"
  },
  {
    "code": "002-20.212.H5.02",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H5: BLOK H5"
  },
  {
    "code": "002-20.212.H5.07",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H5: BLOK H5"
  },
  {
    "code": "002-20.212.H6",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H6"
  },
  {
    "code": "002-20.212.H6.03",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H6: BLOK H6"
  },
  {
    "code": "002-20.212.H7",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H7"
  },
  {
    "code": "002-20.212.H7.03",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H7: BLOK H7"
  },
  {
    "code": "002-20.212.H7.07",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H7: BLOK H7"
  },
  {
    "code": "002-20.212.H8",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H8"
  },
  {
    "code": "002-20.212.H8.03",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H8: BLOK H8"
  },
  {
    "code": "002-20.212.H8.10",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H8: BLOK H8"
  },
  {
    "code": "002-20.212.H8.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H8: BLOK H8"
  },
  {
    "code": "002-20.212.H9",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H9"
  },
  {
    "code": "002-20.212.H9.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK H9: BLOK H9"
  },
  {
    "code": "002-20.212.I1",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I1"
  },
  {
    "code": "002-20.212.I1.08",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I1: BLOK I1"
  },
  {
    "code": "002-20.212.I1.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I1: BLOK I1"
  },
  {
    "code": "002-20.212.I2",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I2"
  },
  {
    "code": "002-20.212.I2.08",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I2: BLOK I2"
  },
  {
    "code": "002-20.212.I2.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I2: BLOK I2"
  },
  {
    "code": "002-20.212.I3",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I3"
  },
  {
    "code": "002-20.212.I3.08",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I3: BLOK I3"
  },
  {
    "code": "002-20.212.I4",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I4"
  },
  {
    "code": "002-20.212.I4.08",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I4: BLOK I4"
  },
  {
    "code": "002-20.212.I4.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I4: BLOK I4"
  },
  {
    "code": "002-20.212.I5",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I5"
  },
  {
    "code": "002-20.212.I5.08",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I5: BLOK I5"
  },
  {
    "code": "002-20.212.I6",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I6"
  },
  {
    "code": "002-20.212.I6.08",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I6: BLOK I6"
  },
  {
    "code": "002-20.212.I6.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I6: BLOK I6"
  },
  {
    "code": "002-20.212.I7",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I7"
  },
  {
    "code": "002-20.212.I7.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK I7: BLOK I7"
  },
  {
    "code": "002-20.212.J1",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK J1"
  },
  {
    "code": "002-20.212.J1.08",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK J1: BLOK J1"
  },
  {
    "code": "002-20.212.J1.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK J1: BLOK J1"
  },
  {
    "code": "002-20.212.J2",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK J2"
  },
  {
    "code": "002-20.212.J2.08",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK J2: BLOK J2"
  },
  {
    "code": "002-20.212.J2.11",
    "label": "PT. MUL (ESTATE): AFDELING 2: BLOK J2: BLOK J2"
  },
  {
    "code": "002-20.213",
    "label": "PT. MUL (ESTATE): KEBUN PKS"
  },
  {
    "code": "002-20.213.001",
    "label": "PT. MUL (ESTATE): KEBUN PKS: AFDELING 3"
  },
  {
    "code": "002-20.213.A1",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK A1"
  },
  {
    "code": "002-20.213.A1.98",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK A1: 1998"
  },
  {
    "code": "002-20.213.A2",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK A2"
  },
  {
    "code": "002-20.213.A2.07",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK A2: 2007"
  },
  {
    "code": "002-20.213.A3",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK A3"
  },
  {
    "code": "002-20.213.A3.07",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK A3: 2007"
  },
  {
    "code": "002-20.213.B1",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK B1"
  },
  {
    "code": "002-20.213.B1.03",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK B1: 2003"
  },
  {
    "code": "002-20.213.B2",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK B2"
  },
  {
    "code": "002-20.213.B2.97",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK B2: 1997"
  },
  {
    "code": "002-20.213.B3",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK B3"
  },
  {
    "code": "002-20.213.B3.03",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK B3: 2003"
  },
  {
    "code": "002-20.213.B4",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK B4"
  },
  {
    "code": "002-20.213.B4.03",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK B4: 2003"
  },
  {
    "code": "002-20.213.B4.07",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK B4: 2007"
  },
  {
    "code": "002-20.213.C1",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK C1"
  },
  {
    "code": "002-20.213.C1.05",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK C1: 2005"
  },
  {
    "code": "002-20.213.C2",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK C2"
  },
  {
    "code": "002-20.213.C2.06",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK C2: 2006"
  },
  {
    "code": "002-20.213.D1",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK D1"
  },
  {
    "code": "002-20.213.D1.05",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK D1: 2005"
  },
  {
    "code": "002-20.213.D2",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK D2"
  },
  {
    "code": "002-20.213.D2.04",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK D2: 2004"
  },
  {
    "code": "002-20.213.E1",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK E1"
  },
  {
    "code": "002-20.213.E1.06",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK E1: 2006"
  },
  {
    "code": "002-20.213.E2",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK E2"
  },
  {
    "code": "002-20.213.E2.05",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK E2: 2005"
  },
  {
    "code": "002-20.213.E3",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK E3"
  },
  {
    "code": "002-20.213.E3.03",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK E3: 2003"
  },
  {
    "code": "002-20.213.E3.07",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK E3: 2007"
  },
  {
    "code": "002-20.213.F1",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK F1"
  },
  {
    "code": "002-20.213.F1.02",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK F1: 2002"
  },
  {
    "code": "002-20.213.F2",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK F2"
  },
  {
    "code": "002-20.213.F2.06",
    "label": "PT. MUL (ESTATE): KEBUN PKS: BLOK F2: 2006"
  },
  {
    "code": "002-80",
    "label": "PT. MUL (ENGINEERING)"
  },
  {
    "code": "002-80.101",
    "label": "PT. MUL (ENGINEERING): HEAVY EQUIPMENT"
  },
  {
    "code": "002-80.101.001",
    "label": "PT. MUL (ENGINEERING): HEAVY EQUIPMENT: GENERAL"
  },
  {
    "code": "002-80.101.011",
    "label": "PT. MUL (ENGINEERING): HEAVY EQUIPMENT: WHELL LOADER 1"
  },
  {
    "code": "002-80.101.021",
    "label": "PT. MUL (ENGINEERING): HEAVY EQUIPMENT: EXCAVATOR 1 (KOMATSU)"
  },
  {
    "code": "002-80.101.022",
    "label": "PT. MUL (ENGINEERING): HEAVY EQUIPMENT: EXCAVATOR 2 (HITACHI)"
  },
  {
    "code": "002-80.101.031",
    "label": "PT. MUL (ENGINEERING): HEAVY EQUIPMENT: COMPACTOR 1"
  },
  {
    "code": "002-80.101.041",
    "label": "PT. MUL (ENGINEERING): HEAVY EQUIPMENT: ROAD GRADER 1"
  },
  {
    "code": "002-80.101.051",
    "label": "PT. MUL (ENGINEERING): HEAVY EQUIPMENT: BULLDOZER 1"
  },
  {
    "code": "002-80.101.061",
    "label": "PT. MUL (ENGINEERING): HEAVY EQUIPMENT: BACHOE LOADER 1"
  },
  {
    "code": "002-80.102",
    "label": "PT. MUL (ENGINEERING): TRANSPORT"
  },
  {
    "code": "002-80.102.001",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : GENERAL"
  },
  {
    "code": "002-80.102.001.00",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : GENERAL: GENERAL"
  },
  {
    "code": "002-80.102.011",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : EUROSTAR 1"
  },
  {
    "code": "002-80.102.012",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : EUROSTAR 2"
  },
  {
    "code": "002-80.102.101",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : BM 8351 SC / PS 120"
  },
  {
    "code": "002-80.102.102",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : BM 9218 SC / PS 125"
  },
  {
    "code": "002-80.102.103",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : BM 9219 SC / PS 125"
  },
  {
    "code": "002-80.102.104",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : BM 9158 SC / PS 125"
  },
  {
    "code": "002-80.102.105",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : BM 8234 DD / PS 135"
  },
  {
    "code": "002-80.102.106",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : BM 8233 DD / PS 135"
  },
  {
    "code": "002-80.102.401",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : TANGKI 1"
  },
  {
    "code": "002-80.102.501",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : SPEED BOAT"
  },
  {
    "code": "002-80.102.521",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : KETEK/SAMPAN 1"
  },
  {
    "code": "002-80.102.541",
    "label": "PT. MUL (ENGINEERING): TRANSPORT : POMPONG"
  },
  {
    "code": "002-80.103",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR"
  },
  {
    "code": "002-80.103.001",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN POMPA AIR ROBIN 01 EY 15"
  },
  {
    "code": "002-80.103.002",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN POMPA AIR SANYO"
  },
  {
    "code": "002-80.103.003",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN POMPA AIR ROBIN 02 EY 15"
  },
  {
    "code": "002-80.103.004",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN POMPA AIR ROBIN 03 EY 15"
  },
  {
    "code": "002-80.103.005",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN POMPA AIR ROBIN 04 EY 15"
  },
  {
    "code": "002-80.103.006",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN POMPA AIR ROBIN 05 EY 15"
  },
  {
    "code": "002-80.103.007",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN POMPA AIR SANCHIN SCN 30"
  },
  {
    "code": "002-80.103.008",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN POMPA ELECTRA"
  },
  {
    "code": "002-80.103.031",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.1 DENYO D 1403 KA"
  },
  {
    "code": "002-80.103.031.01",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.1 DENYO D 1403 KA: MESIN GENSET NO.1 DENYO D 1403 KA"
  },
  {
    "code": "002-80.103.031.02",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.1 DENYO D 1403 KA: MESIN GENSET NO.2 MITSUBISHI JINLONG"
  },
  {
    "code": "002-80.103.031.03",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.1 DENYO D 1403 KA: MESIN GENSET NO.3 MITSUBISHI PS 100"
  },
  {
    "code": "002-80.103.031.04",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.1 DENYO D 1403 KA: MESIN GENSET NO.4 MITSUBISHI PS 100"
  },
  {
    "code": "002-80.103.031.05",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.1 DENYO D 1403 KA: MESIN GENSET NO.5"
  },
  {
    "code": "002-80.103.031.06",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.1 DENYO D 1403 KA: MESIN GENSET NO.6"
  },
  {
    "code": "002-80.103.032",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.2 MITSUBISHI JINLONG"
  },
  {
    "code": "002-80.103.033",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.3 MITSUBISHI PS 100"
  },
  {
    "code": "002-80.103.034",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.4 MITSUBISHI PS 100"
  },
  {
    "code": "002-80.103.035",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.5"
  },
  {
    "code": "002-80.103.036",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN GENSET NO.6"
  },
  {
    "code": "002-80.103.041",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN COMPRESSOR LWU 6502 SHARK"
  },
  {
    "code": "002-80.103.042",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN DONG PENG R 175 A"
  },
  {
    "code": "002-80.103.043",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN DONG PENG DK 1115 BS"
  },
  {
    "code": "002-80.103.044",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN MOLEN DONG PENG R 175"
  },
  {
    "code": "002-80.103.045",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN CHAINSAW NO.01 STHEEL"
  },
  {
    "code": "002-80.103.046",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN CHAINSAW NO.02 STHEEL"
  },
  {
    "code": "002-80.103.047",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN CHAINSAW NO.03 STHEEL"
  },
  {
    "code": "002-80.103.048",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: MESIN CHAINSAW NO.04 STHEEL"
  },
  {
    "code": "002-80.103.061",
    "label": "PT. MUL (ENGINEERING): MESIN LISTRIK & AIR: TANGKI AIR"
  }
]