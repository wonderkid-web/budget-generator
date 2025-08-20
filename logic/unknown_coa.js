let allUnknownCoaData = [];

document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("unknown-coa-list-container");
  container.innerHTML = ""; // Clear loading message

  try {
    const response = await fetch("http://localhost:3000/unknown_coa");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    allUnknownCoaData = await response.json();

    populateSBUFilter();
    filterUnknownCoa(); // Initial display

  } catch (error) {
    console.error("Error fetching unknown COA data:", error);
    container.innerHTML = `<p>Gagal memuat data COA tidak dikenal: ${error.message}</p>`;
  }
});

function populateSBUFilter() {
  const sbuFilter = document.getElementById("sbuFilter");
  sbuFilter.innerHTML = "<option value=\"all\">Semua SBU</option>"; // Add 'All' option

  const uniqueSBUs = [...new Set(allUnknownCoaData.map(entry => entry.sbu))];
  uniqueSBUs.sort().forEach(sbu => {
    const option = document.createElement("option");
    option.value = sbu;
    option.textContent = sbu;
    sbuFilter.appendChild(option);
  });
}

function filterUnknownCoa() {
  const selectedSBU = document.getElementById("sbuFilter").value;
  const container = document.getElementById("unknown-coa-list-container");
  container.innerHTML = "";

  const filteredData = allUnknownCoaData.filter(entry => {
    return selectedSBU === "all" || entry.sbu === selectedSBU;
  });

  if (filteredData.length === 0) {
    container.innerHTML = "<p>Tidak ada data COA tidak dikenal untuk SBU yang dipilih.</p>";
    return;
  }

  filteredData.forEach(entry => {
    const entryDiv = document.createElement("div");
    entryDiv.className = "unknown-coa-entry card";
    entryDiv.innerHTML = `
      <h4>SBU: ${entry.sbu}</h4>
      <p>Departemen: ${entry.department}</p>
      <p>Disimpan pada: ${new Date(entry.timestamp).toLocaleString()}</p>
      <h5>List COA Tidak Dikenal:</h5>
      <pre>${entry.unknown_coa_list.join('\n')}</pre>
    `;
    container.appendChild(entryDiv);
  });
}