let filteredLines = [];
let overrideWithInputName = {};
let duplicateCoaByDept = {};
let ignoredDuplicateCoa = {}; // key: dept, value: Set of COA code

const DATABASE = 'https://budget-generator.tiiny.site/db.json'

const sbuData = {
  bimp: {
    name: "PT Berlian Inti Mekar - Palembang",
    departments: typeof departmentsBimp !== "undefined" ? departmentsBimp : [],
  },
  bims: {
    name: "PT Berlian Inti Mekar - Siak",
    departments: typeof departmentsBims !== "undefined" ? departmentsBims : [],
  },
  bimr: {
    name: "PT Berlian Inti Mekar - Rengat",
    departments: typeof departmentsBimr !== "undefined" ? departmentsBimr : [],
  },
  kpnj: {
    name: "PT Karya Pratama NiagaJaya",
    departments: typeof departmentsKpnj !== "undefined" ? departmentsKpnj : [],
  },
  isa: {
    name: "PT Intan Sejati Andalan",
    departments: typeof departmentsIsa !== "undefined" ? departmentsIsa : [],
  },
  isaref: {
    name: "PT Intan Sejati Andalan - Refinery",
    departments:
      typeof departmentsIsaref !== "undefined" ? departmentsIsaref : [],
  },
  kma: {
    name: "PT Karya Mitra Andalan",
    departments: typeof departmentsKma !== "undefined" ? departmentsKma : [],
  },
  mg: {
    name: "PT Mahkota Group, Tbk",
    departments: typeof departmentsMg !== "undefined" ? departmentsMg : [],
  },
  mul: {
    name: "PT Mutiara Unggul Lestari",
    departments: typeof departmentsMul !== "undefined" ? departmentsMul : [],
  },
  dpa: {
    name: "PT Dumai Paricipta Abadi",
    departments: typeof departmentsDpa !== "undefined" ? departmentsDpa : [],
  },
};

function getSelectedCOA() {
  const selectedSBU = getSelectedSBU();
  const departmentName = document.getElementById("dept").value.trim();
  const coa = selectedSBU.departments.find((d) => d.label === departmentName);
  return coa;
}

function loadSBUData() {
  const deptSelect = document.getElementById("dept");
  deptSelect.innerHTML = ""; // Kosongkan pilihan departemen

  const checkboxes = document.querySelectorAll(
    '#sbuCheckboxes input[type="checkbox"]:checked'
  );
  let selectedDepartments = [];

  checkboxes.forEach((checkbox) => {
    const sbuKey = checkbox.value;
    if (sbuData[sbuKey] && sbuData[sbuKey].departments) {
      selectedDepartments = selectedDepartments.concat(
        sbuData[sbuKey].departments
      );
    }
  });

  // Jika tidak ada checkbox yang dipilih, default ke KPNJ
  if (selectedDepartments.length === 0) {
    selectedDepartments = sbuData.bimr.departments;
    document.querySelector('#sbuCheckboxes input[value="bimr"]').checked = true;
  }

  selectedDepartments.forEach((dept) => {
    const option = document.createElement("option");
    option.value = dept.label;
    option.textContent = `${dept.code}: ${dept.label}`;
    deptSelect.appendChild(option);
  });

  filterDepts(); // Terapkan filter setelah memuat data baru
  checkMismatch(); // Perbarui COA ganda setelah SBU/departemen berubah
}

const bulan = [
  ["2025-01-01", "2025-01-31"],
  ["2025-02-01", "2025-02-28"],
  ["2025-03-01", "2025-03-31"],
  ["2025-04-01", "2025-04-30"],
  ["2025-05-01", "2025-05-31"],
  ["2025-06-01", "2025-06-30"],
  ["2025-07-01", "2025-07-31"],
  ["2025-08-01", "2025-08-31"],
  ["2025-09-01", "2025-09-30"],
  ["2025-10-01", "2025-10-31"],
  ["2025-11-01", "2025-11-30"],
  ["2025-12-01", "2025-12-31"],
];

function filterDepts() {
  const searchInput = document.getElementById("deptSearch");
  const filter = searchInput.value.toUpperCase();
  const deptSelect = document.getElementById("dept");
  const options = deptSelect.getElementsByTagName("option");

  for (let i = 0; i < options.length; i++) {
    const txtValue = options[i].textContent || options[i].innerText;
    if (txtValue.toUpperCase().indexOf(filter) > -1) {
      options[i].style.display = "";
    } else {
      options[i].style.display = "none";
    }
  }
}

function checkMismatch() {
  const refMap = new Map();
  Accounts.forEach((acc) => refMap.set(acc.code, acc.name));

  const originalInputLines = document
    .getElementById("input")
    .value.trim()
    .split("\n");

  const inputLines = originalInputLines.filter((line) => {
    const code = line.split("\t")[0].trim();
    if (!code) {
      return false; // Skip if code is empty
    }
    const lastDotIndex = code.lastIndexOf(".");
    if (lastDotIndex === -1) {
      return true; // Keep if no dot
    }
    const lastPart = code.substring(lastDotIndex + 1);
    if (!/^\d+$/.test(lastPart)) {
      return true; // Keep if last part is not a number.
    }
    const numericValue = parseInt(lastPart, 10);
    return numericValue !== 0;
  });

  const tidakDikenal = [];
  const namaBerbeda = [];
  const codePositions = {};

  // Reset global state
  filteredLines = [];
  overrideWithInputName = {};
  duplicateCoaByDept = {};

  const dept = document.getElementById("dept").value.trim();
  if (!duplicateCoaByDept[dept]) {
    duplicateCoaByDept[dept] = {};
  }

  inputLines.forEach((line, idx) => {
    const [code, name, ...values] = line.split("\t").map((v) => v.trim());

    if (!codePositions[code]) {
      codePositions[code] = { positions: [], lines: [] };
    }
    codePositions[code].positions.push(idx + 1);
    codePositions[code].lines.push({ line, name });

    if (code.endsWith(".00") || !refMap.has(code)) {
      tidakDikenal.push(`${code}\t${name}`);
      filteredLines.push({ line, remove: false });
    } else {
      const refName = refMap.get(code);
      if (name !== refName) {
        namaBerbeda.push({ index: idx, code, inputName: name, refName });
        overrideWithInputName[idx] = false;
      }
      filteredLines.push({ line, remove: false });
    }
  });

  for (const code in codePositions) {
    if (codePositions[code].positions.length > 1) {
      if (!duplicateCoaByDept[dept][code]) {
        duplicateCoaByDept[dept][code] = {
          name: codePositions[code].lines[0].name, // Ambil nama dari kemunculan pertama
          positions: codePositions[code].positions,
        };
      }
    }
  }

  document.getElementById("fullMismatch").textContent = tidakDikenal.join("\n");

  const mismatchDiv = document.getElementById("nameMismatch");
  mismatchDiv.innerHTML = "";
  namaBerbeda.forEach((m) => {
    const item = document.createElement("div");
    item.className = "mismatch-item";
    item.innerHTML = `\n      <input type="checkbox" data-index="${m.index}" onchange="toggleRemove(${m.index}, this.checked)"> Hapus baris ini<br>\n      <label><input type="checkbox" onchange="toggleNameOverride(${m.index}, this.checked)"> Gunakan nama input (bukan nama referensi)</label>\n      <div><b>${m.code}</b></div>\n      <div>Nama input: ${m.inputName}</div>\n      <div>Nama referensi: ${m.refName}</div>\n    `;
    mismatchDiv.appendChild(item);
  });

  displayDuplicateCoa();
  generatePivotTable();
}

function displayDuplicateCoa() {
  const container = document.getElementById("duplicate-list-container");
  const saveBtn = document.getElementById("saveDuplicatesBtn");
  container.innerHTML = "";
  let hasDuplicates = false;

  for (const dept in duplicateCoaByDept) {
    const codes = Object.keys(duplicateCoaByDept[dept]);
    if (codes.length > 0) {
      hasDuplicates = true;
      const deptHeader = document.createElement("h4");
      deptHeader.textContent = `Departemen: ${dept}`;
      container.appendChild(deptHeader);

      const list = document.createElement("ul");
      codes.forEach((code) => {
        const item = document.createElement("li");
        const info = duplicateCoaByDept[dept][code];
        // Tambahkan checkbox
        const checked =
          ignoredDuplicateCoa[dept] && ignoredDuplicateCoa[dept].has(code);
        item.innerHTML = `\n          <label>\n            <input type="checkbox" onchange="toggleIgnoreDuplicateCoa('${dept}','${code}', this.checked)" ${
          checked ? "checked" : ""
        }>\n            Abaikan\n          </label>\n          <b>${code} - ${
          info.name
        }</b> (ganda di baris: ${info.positions.join(", ")})\n        `;
        list.appendChild(item);
      });
      container.appendChild(list);
    }
  }

  if (hasDuplicates) {
    saveBtn.style.display = "block";
  } else {
    saveBtn.style.display = "none";
  }
}

async function saveDuplicatesToServer() {
  const dataToSave = [];
  for (const department in duplicateCoaByDept) {
    const duplicates = Object.entries(duplicateCoaByDept[department]).map(
      ([code, info]) => ({
        coa: code,
        name: info.name,
        positions: info.positions,
      })
    );

    if (duplicates.length > 0) {
      const selectedSBU = getSelectedSBU();
      const sbuName = selectedSBU.name;

      dataToSave.push({
        sbu: sbuName,
        department,
        duplicates,
      });
    }
  }

  if (dataToSave.length === 0) {
    alert("Tidak ada data duplikat untuk disimpan.");
    return;
  }

  try {
    for (const entry of dataToSave) {
      const response = await fetch("http://localhost:3000/duplicates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(entry),
      });

      if (!response.ok) {
        throw new Error(
          `Gagal menyimpan data untuk departemen ${entry.department}. Status: ${response.status}`
        );
      }
    }
    alert("✅ Data COA ganda berhasil disimpan ke server!");
  } catch (error) {
    console.error("Error saving duplicates:", error);
    alert(`❌ Terjadi kesalahan saat menyimpan data: ${error.message}`);
  }
}

function toggleRemove(index, checked) {
  if (filteredLines[index]) {
    filteredLines[index].remove = checked;
  }
}

function toggleNameOverride(index, checked) {
  overrideWithInputName[index] = checked;
}

function toggleIgnoreDuplicateCoa(dept, code, checked) {
  if (!ignoredDuplicateCoa[dept]) ignoredDuplicateCoa[dept] = new Set();
  if (checked) {
    ignoredDuplicateCoa[dept].add(code);
  } else {
    ignoredDuplicateCoa[dept].delete(code);
  }
  generateFiltered();
  generatePivotTable();
}

function generateFiltered() {
  const dept = document.getElementById("dept").value.trim();
  const ignoredSet = ignoredDuplicateCoa[dept] || new Set();
  const filtered = filteredLines
    .filter((item) => {
      const code = item.line.split("\t")[0].trim();
      return !item.remove && !ignoredSet.has(code);
    })
    .map((item) => item.line)
    .join("\n");
  document.getElementById("input").value = filtered;
  document.getElementById("output").textContent = "";
  document.getElementById("table-output").innerHTML = ""; // Clear table too
}

function getSelectedSBU() {
  const selectedCheckbox = document.querySelector(
    '#sbuCheckboxes input[type="checkbox"]:checked'
  );
  return selectedCheckbox ? sbuData[selectedCheckbox.value] : sbuData.kpnj; // Default to KPNJ
}

function generatePivotTable() {
  const refMap = new Map();
  Accounts.forEach((acc) => refMap.set(acc.code, acc.name));

  const dept = document.getElementById("dept").value.trim();
  const ignoredSet = ignoredDuplicateCoa[dept] || new Set();
  const lines = filteredLines
    .filter((item) => {
      const code = item.line.split("\t")[0].trim();
      return !item.remove && !ignoredSet.has(code);
    })
    .map((item) => item.line);

  const selectedSBU = getSelectedSBU();
  console.log(`Selected SBU: ${selectedSBU.name}, Department: ${dept}`);
  const company = selectedSBU.name;

  const budgetName = `Budget ${company} 2025-${dept}`;
  const startDate = "2025-01-01";
  const endDate = "2025-12-31";

  let result = `Budget Name\tStart Date\tEnd Date\tCompany\tBudget Lines/Budgetary Position\tBudget Lines/Analytic Account\tBudget Lines/Start Date\tBudget Lines/End Date\tBudget Lines/Planned Amount\n`;
  let isFirstResultLine = true;

  const pivotData = {};

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^([^\t]+)\t([^\t]+)\t(.+)$/);
    if (!match) continue;

    const kode = match[1].trim();
    let akun = match[2].trim();
    let values = match[3].split("\t").map((v) => v.trim());

    if (kode.endsWith(".00")) continue;

    if (refMap.has(kode) && overrideWithInputName[i] !== true) {
      akun = refMap.get(kode);
    }

    if (!pivotData[kode]) {
      pivotData[kode] = {
        name: akun,
        values: Array(12).fill(0),
        total: 0,
      };
    }

    for (let j = 0; j < 12; j++) {
      const val = values[j] || "";
      const cleaned = val
        .replace(/\./g, "")
        .replace(/,(?=\d{3})/g, "")
        .replace(/,00$/, "")
        .replace(/\s/g, "");
      let number = parseInt(cleaned || "0") || 0;
      number = -number;

      const [tglAwal, tglAkhir] = bulan[j];
      // const analyticAccount = `${company.split(' ')[0]} MILL: ${dept}: GENERAL`;
      const analyticAccount = `${dept}`;

      if (isFirstResultLine) {
        result += `${budgetName}\t${startDate}\t${endDate}\t${company}\t${akun}\t${analyticAccount}\t${tglAwal}\t${tglAkhir}\t${number}\r\n`;
        isFirstResultLine = false;
      } else {
        result += `\t\t\t\t${akun}\t${analyticAccount}\t${tglAwal}\t${tglAkhir}\t${number}\r\n`;
      }

      pivotData[kode].values[j] += number;
      pivotData[kode].total += number;
    }
  }

  const monthFullHeaders = [
    "JANUARI",
    "FEBRUARI",
    "MARET",
    "APRIL",
    "MEI",
    "JUNI",
    "JULI",
    "AGUSTUS",
    "SEPTEMBER",
    "OKTOBER",
    "NOVEMBER",
    "DESEMBER",
  ];

  let tableResult = `\n    <table class="o_account_reports_table">\n      <thead>\n        <tr style="background-color: yellow; font-weight: bold;">\n          <th>ACC. NO</th>\n          <th>ACC. NAME</th>\n          ${monthFullHeaders
    .map((h) => `<th>${h}</th>`)
    .join(
      ""
    )}\n          <th>TOTAL</th>\n        </tr>\n      </thead>\n      <tbody>\n  `;

  const monthlyTotals = Array(12).fill(0);
  let grandTotal = 0;

  const formatNumber = (num) => {
    if (num === 0) return "-";
    return new Intl.NumberFormat("de-DE").format(num);
  };

  const sortedKodes = Object.keys(pivotData).sort();

  for (const kode of sortedKodes) {
    const data = pivotData[kode];
    tableResult += `\n        <tr>\n          <td>${kode}</td>\n          <td>${
      data.name
    }</td>\n          ${data.values
      .map((val, i) => {
        monthlyTotals[i] += val;
        return `<td class="number">${formatNumber(val)}</td>`;
      })
      .join(
        ""
      )}\n          <td class="number" style="font-weight: bold;">${formatNumber(
      data.total
    )}</td>\n        </tr>\n      `;
    grandTotal += data.total;
  }

  tableResult += `\n    <tr style="background-color: yellow; font-weight: bold;">\n      <td colspan="2">TOTAL</td>\n      ${monthlyTotals
    .map((total) => `<td class="number">${formatNumber(total)}</td>`)
    .join("")}\n      <td class="number">${formatNumber(
    grandTotal
  )}</td>\n    </tr>\n  `;

  tableResult += `</tbody></table>`;
  document.getElementById("output").textContent = result.trim();
  document.getElementById("table-output").innerHTML = tableResult;
}

function generateMonthlyReport() {
  const refMap = new Map();
  Accounts.forEach((acc) => refMap.set(acc.code, acc.name));

  const dept = document.getElementById("dept").value.trim();
  const lines = filteredLines
    .filter((item) => !item.remove)
    .map((item) => item.line);

  const selectedSBU = getSelectedSBU();
  const company = selectedSBU.name;
  const budgetName = `Budget ${company.split(" ")[1]} 2025-${
    dept.split(": ")[1]
  }`;
  const startDate = "2025-01-01";
  const endDate = "2025-12-31";

  let result = `Budget Name\tStart Date\tEnd Date\tCompany\tBudget Lines/Budgetary Position\tBudget Lines/Analytic Account\tBudget Lines/Start Date\tBudget Lines/End Date\tBudget Lines/Planned Amount\n`;

  let isFirstLine = true;

  const monthlyRecords = {};

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^([^\t]+)\t([^\t]+)\t(.+)$/);
    if (!match) continue;

    const kode = match[1].trim();
    let akun = match[2].trim();
    let values = match[3].split("\t").map((v) => v.trim());

    if (kode.endsWith(".00")) continue;

    if (refMap.has(kode) && overrideWithInputName[i] !== true) {
      akun = refMap.get(kode);
    }

    for (let j = 0; j < 12; j++) {
      const val = values[j] || "";
      const cleaned = val
        .replace(/\./g, "")
        .replace(/,(?=\d{3})/g, "")
        .replace(/,00$/, "")
        .replace(/\s/g, "");
      let number = parseInt(cleaned || "0") || 0;

      if (number === 0) continue;

      number = -number;

      const [tglAwal, tglAkhir] = bulan[j];
      // const analyticAccount = `${company.split(' ')[0]} MILL: ${dept}: GENERAL`;
      const analyticAccount = `${dept}`;

      if (isFirstLine) {
        result += `${budgetName}\t${startDate}\t${endDate}\t${company}\t${akun}\t${analyticAccount}\t${tglAwal}\t${tglAkhir}\t${number}\n`;
        isFirstLine = false;
      } else {
        result += `\t\t\t\t${akun}\t${analyticAccount}\t${tglAwal}\t${tglAkhir}\t${number}\n`;
      }

      if (!monthlyRecords[j]) {
        monthlyRecords[j] = [];
      }
      monthlyRecords[j].push({
        division: dept,
        accountCode: kode,
        accountName: akun,
        anggaran: 0, // Placeholder data
        saldo: number,
        achievement: "0,00", // Placeholder data
      });
    }
  }

  const monthFullNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const formatNumber = (num) => {
    if (num === 0) return "0";
    return new Intl.NumberFormat("de-DE").format(num);
  };

  let tableResult = `\n    <table class="o_account_reports_table">\n      <thead>\n        <tr>\n          <th>Division</th>\n          <th>Account Code</th>\n          <th>Account Name</th>\n          <th class="number">Anggaran</th>\n          <th class="number">Saldo</th>\n          <th class="number">Achievement (%)</th>\n        </tr>\n      </thead>\n      <tbody>\n  `;

  const sortedMonthIndexes = Object.keys(monthlyRecords)
    .map(Number)
    .sort((a, b) => a - b);

  for (const monthIndex of sortedMonthIndexes) {
    const records = monthlyRecords[monthIndex];
    const monthName = `${monthFullNames[monthIndex]} 2025`;

    const monthTotalSaldo = records.reduce((sum, r) => sum + r.saldo, 0);
    const monthTotalAnggaran = records.reduce((sum, r) => sum + r.anggaran, 0);
    const monthTotalAchievement =
      monthTotalAnggaran !== 0
        ? ((monthTotalSaldo / monthTotalAnggaran) * 100)
            .toFixed(2)
            .replace(".", ",")
        : "0,00";

    tableResult += `\n        <tr class="o_account_reports_header" style="font-weight: bold; background-color: #f2f2f2;">\n          <td colspan="3">${monthName} (${
      records.length
    })</td>\n          <td class="number">${formatNumber(
      monthTotalAnggaran
    )}</td>\n          <td class="number">${formatNumber(
      monthTotalSaldo
    )}</td>\n          <td class="number">${monthTotalAchievement}</td>\n        </tr>\n      `;

    records.sort((a, b) => a.accountCode.localeCompare(b.accountCode));

    for (const record of records) {
      tableResult += `\n            <tr>\n              <td>${
        record.division
      }</td>\n              <td>${record.accountCode}</td>\n              <td>${
        record.accountName
      }</td>\n              <td class="number">${formatNumber(
        record.anggaran
      )}</td>\n              <td class="number">${formatNumber(
        record.saldo
      )}</td>\n              <td class="number">${
        record.achievement
      }</td>\n            </tr>\n          `;
    }
  }

  tableResult += `</tbody></table>`;
  document.getElementById("output").textContent = result.trim();
  document.getElementById("table-output").innerHTML = tableResult;
}

function copyOutput() {
  const output = document.getElementById("output");
  if (!output.textContent.trim()) {
    alert("❌ Tidak ada data yang bisa disalin!");
    return;
  }
  navigator.clipboard
    .writeText(output.textContent)
    .then(() => alert("✅ Hasil berhasil disalin ke clipboard!"))
    .catch((err) => alert("❌ Gagal menyalin: " + err));
}

function getFilename() {
  const dept = document.getElementById("dept").value.trim();
  const coa = getSelectedCOA();
  const budgetName = `${dept}`;
  return `${coa.code}-${budgetName}.xlsx`;
}

function exportToExcel() {
  const outputText = document.getElementById("output").textContent.trim();
  if (!outputText) {
    alert("❌ Tidak ada data untuk diekspor!");
    return;
  }

  const lines = outputText.split("\n");
  const data = lines.map((line) => line.split("\t"));

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(data);

  XLSX.utils.book_append_sheet(wb, ws, "Budget Data");

  const filename = getFilename();
  XLSX.writeFile(wb, filename);

  alert("✅ Data berhasil diekspor ke " + filename + "!");
}

function generateBudgetLines() {
  const refMap = new Map();
  Accounts.forEach((acc) => refMap.set(acc.code, acc.name));

  const dept = document.getElementById("dept").value.trim();
  const lines = filteredLines
    .filter((item) => !item.remove)
    .map((item) => item.line);

  const selectedSBU = getSelectedSBU();
  const company = selectedSBU.name;
  const budgetName = `Budget ${company.split(" ")[1]} 2025-${
    dept.split(": ")[1]
  }`;
  const startDate = "2025-01-01";
  const endDate = "2025-12-31";

  let result = `Budget Name\tStart Date\tEnd Date\tCompany\tBudget Lines/Budgetary Position\tBudget Lines/Analytic Account\tBudget Lines/Start Date\tBudget Lines/End Date\tBudget Lines/Planned Amount\n`;

  let isFirstLine = true;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^([^\t]+)\t([^\t]+)\t(.+)$/);
    if (!match) continue;

    const kode = match[1].trim();
    let akun = match[2].trim();
    let values = match[3].split("\t").map((v) => v.trim());

    if (kode.endsWith(".00")) continue;

    if (refMap.has(kode) && overrideWithInputName[i] !== true) {
      akun = refMap.get(kode);
    }

    for (let j = 0; j < 12; j++) {
      const val = values[j] || "";
      const cleaned = val
        .replace(/\./g, "")
        .replace(/,(?=\d{3})/g, "")
        .replace(/,00$/, "")
        .replace(/\s/g, "");
      let number = parseInt(cleaned || "0") || 0;

      if (number === 0) continue;

      number = -number;

      // const analyticAccount = `${company.split(' ')[0]} MILL: ${dept}: GENERAL`;
      const analyticAccount = `${dept}`;

      if (isFirstLine) {
        result += `${budgetName}\t${startDate}\t${endDate}\t${company}\t${akun}\t${analyticAccount}\t${bulan[j][0]}\t${bulan[j][1]}\t${number}\n`;
        isFirstLine = false;
      } else {
        result += `\t\t\t\t${akun}\t${analyticAccount}\t${bulan[j][0]}\t${bulan[j][1]}\t${number}\n`;
      }
    }
  }

  document.getElementById("output").textContent = result.trim();
  document.getElementById("table-output").innerHTML = "";
}

async function markCurrentTaskAsCompleted() {
  const selectedSBU = getSelectedSBU();
  const companyName = selectedSBU.name;
  const departmentName = document.getElementById("dept").value.trim();

  if (!companyName || !departmentName) {
    alert("Pilih SBU dan Departemen terlebih dahulu.");
    return;
  }

  const filename = getFilename();

  const dataToPost = {
    sbu: companyName,
    department: filename,
    timestamp: new Date().toISOString(),
    import: false,
  };

  try {
    const response = await fetch("http://localhost:3000/completed_tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataToPost),
    });

    if (response.ok) {
      exportToExcel();
      alert(
        `✅ Tugas untuk SBU: ${companyName}, Departemen: ${departmentName} berhasil ditandai sebagai selesai!`
      );
    } else {
      throw new Error(
        `Gagal menandai tugas selesai. Status: ${response.status}`
      );
    }
  } catch (error) {
    console.error("Error marking task as completed:", error);
    alert(`❌ Terjadi kesalahan saat menandai tugas selesai: ${error.message}`);
  }
}

// Initial population
async function saveUnknownCoaToServer() {
  const unknownCoaText = document
    .getElementById("fullMismatch")
    .textContent.trim();
  // if (!unknownCoaText) {
  //   alert("Tidak ada data COA tidak dikenal untuk disimpan.");
  //   return;
  // }

  const selectedSBU = getSelectedSBU();
  const companyName = selectedSBU.name;
  const departmentName = document.getElementById("dept").value.trim();

  const dataToSave = {
    sbu: companyName,
    department: departmentName,
    timestamp: new Date().toISOString(),
    unknown_coa_list: unknownCoaText
      .split("\n")
      .filter((line) => line.trim() !== ""),
  };

  try {
    const response = await fetch("http://localhost:3000/unknown_coa", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataToSave),
    });

    if (response.ok) {
      alert("✅ Data COA tidak dikenal berhasil disimpan!");
    } else {
      throw new Error(`Gagal menyimpan data. Status: ${response.status}`);
    }
  } catch (error) {
    console.error("Error saving unknown COA:", error);
    alert(`❌ Terjadi kesalahan saat menyimpan data: ${error.message}`);
  }
}

document.addEventListener("DOMContentLoaded", (event) => {
  loadSBUData();
  checkMismatch();
  generateFiltered();
  generatePivotTable();
  document
    .getElementById("saveDuplicatesBtn")
    .addEventListener("click", saveDuplicatesToServer);
  document
    .getElementById("saveUnknownCoaBtn")
    .addEventListener("click", saveUnknownCoaToServer);
});
