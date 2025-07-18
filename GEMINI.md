<!-- jadi sbenernya aku cuma mau buat budget name , company, start date dan end date nya itu cuma di baris pertama nya aja.. engga berulang2..

Budget Name	Start Date	End Date	Company
Budget KPNJ 2025-SEPEDA MOTOR OPS	2025-01-01	2025-12-31	PT Karya Pratama NiagaJaya <- HANYA PERTAMA AJA {lalu disini lanjut output yg kayak data budget nya} -->


tambahin ini di baris pertama outputnya untuk header:
Budget Name	    Start Date	    End Date	    Company	    Budget Lines/Budgetary Position	    Budget Lines/Analytic Account   Budget Lines/Start Date     Budget Lines/End Date       Budget Lines/Planned Amount


### MASALAH ####
jadi masalahnya itu begini,, aku mau ada menu checkbox sbu sbu lain,,  dimana list  select nya ini bisa berubah sesuai checkbox yg aku pilih, begitu juga budget name dan company nya..

sebenernya kalau kamu lihat, aku sudah ketik manual di codingnya untuk SBU kpnj,, karna aku udh buat variable deparmentsKpnj, padhaal SBU2 lain itu sudah ada filenya,, jadi sewaktu2 aku mau ganti PT,, aku ubah variable departmentsKpnj ini menjadi variable departmentsIsa , budget name nya juga jadi ada tambahan :PT. Intan Sejati Andalan dan company name nya juga..

maksud ku itu, dengan ngebuat checkbox nama nama SBU,, maka nti aku tinggal centang checkbox itu, maka data2 yg kurubah diatas, juga berubah otomatis..

kalau kamu lihat,, sbnrny aku pakai variable departmentsKpnj untuk pt KPNJ, nah variable pt lain sbnrny sudah ada,, kamu tinggal buat aja dengan keterangan2 SBU lain adalah:
[
  {
    name: "PT Berlian Inti Mekar - Palembang",
    department: "departmentsBimp"
  },
  {
    name: "PT Berlian Inti Mekar - Rengat",
    department: "departmentsBimr"
  },
  {
    name: "PT Berlian Inti Mekar - Siak",
    department: "departmentsBims"
  },
  {
    name: "PT Dumai Paricipta Abadi",
    department: "departmentsDpa"
  },
  {
    name: "PT Intan Sejati Andalan",
    department: "departmentsIsa"
  },
  {
    name: "PT Intan Sejati Andalan - Refinery",
    department: "departmentsIsaref"
  },
  {
    name: "PT Karya Mitra Andalan",
    department: "departmentsKma"
  },
  {
    name: "PT Karya Pratama NiagaJaya",
    department: "departmentsKpnj"
  },
  {
    name: "PT Mutiara Unggul Lestari",
    department: "departmentsMul"
  },
  {
    name: "PT Mahkota Group, Tbk",
    department: "departmentsMg"
  }
]


### double input
70.11.00.0000.05	BIAYA PEMEL.BANGUNAN GEDUNG PABRIK	 5.500.000 	 5.500.000 	 5.500.000 	 5.500.000 	 5.500.000 	 5.500.000 						
70.11.00.0000.05	BIAYA PEMEL.GUDANG	 -   	 -   	 -   	 -   	 -   	 -   	 -   	 -   	 -   	 -   	 -   	 -   
