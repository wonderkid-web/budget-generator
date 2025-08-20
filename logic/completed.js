document.addEventListener("DOMContentLoaded", async () => {
  const displayDiv = document.getElementById("completed-tasks-display");
  displayDiv.innerHTML = ""; // Clear loading message

  let trulyCompletedTasks = [];

  async function fetchAndRender() {
    displayDiv.innerHTML = "<p>Loading data...</p>";
    try {
      const [completedResponse, duplicatesResponse] = await Promise.all([
        fetch("http://localhost:3000/completed_tasks"),
        fetch("http://localhost:3000/duplicates"),
      ]);

      const completedTasks = await completedResponse.json();
      const duplicatesData = await duplicatesResponse.json();

      // hapus dept yg ada di duplikat
      const duplicateDepartments = new Set(
        duplicatesData.map((dup) => dup.department)
      );
      trulyCompletedTasks = completedTasks.filter(
        (task) => !duplicateDepartments.has(task.department)
      );

      renderTasks();
    } catch (error) {
      console.error("Error fetching completed tasks:", error);
      displayDiv.innerHTML =
        '<p style="color: red;">Gagal memuat data tugas selesai. Pastikan json-server berjalan.</p>';
    }
  }

  function renderTasks() {
    displayDiv.innerHTML = "";

    // group by SBU
    const groupedBySBU = {};
    trulyCompletedTasks.forEach((task) => {
      if (!groupedBySBU[task.sbu]) {
        groupedBySBU[task.sbu] = [];
      }
      groupedBySBU[task.sbu].push(task);
    });

    for (const sbu in groupedBySBU) {
      const sbuSection = document.createElement("div");
      sbuSection.className = "sbu-section";

      // header + filter
      sbuSection.innerHTML = `
        <h3>SBU: ${sbu}</h3>
        <label><input type="checkbox" class="filter-true"> Tampilkan import = true</label>
        <label><input type="checkbox" class="filter-false"> Tampilkan import = false</label>
        <div class="table-wrapper"></div>
      `;

      const tableWrapper = sbuSection.querySelector(".table-wrapper");

      function renderTable() {
        // ambil filter
        const showTrue = sbuSection.querySelector(".filter-true").checked;
        const showFalse = sbuSection.querySelector(".filter-false").checked;

        let tasks = [...groupedBySBU[sbu]];

        if (showTrue && !showFalse) {
          tasks = tasks.filter((t) => t.import === true);
        } else if (!showTrue && showFalse) {
          tasks = tasks.filter((t) => t.import === false);
        } else if (!showTrue && !showFalse) {
          // kalau dua2nya off → tampilkan semua
        } // kalau dua2nya on → tampilkan semua juga

        if (tasks.length === 0) {
          tableWrapper.innerHTML = "<p>Tidak ada data sesuai filter.</p>";
          return;
        }

        const table = document.createElement("table");
        table.className = "completed-tasks-table";
        table.innerHTML = `
          <thead>
            <tr>
              <th>No.</th>
              <th>Selesai pada</th>
              <th>Departemen</th>
              <th>Sudah di import</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody></tbody>
        `;
        const tbody = table.querySelector("tbody");

        tasks.forEach((task, i) => {
          const tr = document.createElement("tr");
          tr.innerHTML = `
            <td>${i + 1}</td>
            <td>${new Date(task.timestamp).toLocaleString()}</td>
            <td>${task.department}</td>
            <td>${task.import}</td>
            <td>
              <button class="delete-button" onclick="deleteCompletedTask('${task.id}')">
                Tandai Import
              </button>
            </td>
          `;
          tbody.appendChild(tr);
        });

        tableWrapper.innerHTML = "";
        tableWrapper.appendChild(table);
      }

      // attach event untuk checkbox filter
      sbuSection.querySelector(".filter-true").addEventListener("change", renderTable);
      sbuSection.querySelector(".filter-false").addEventListener("change", renderTable);

      // pertama kali render
      renderTable();

      displayDiv.appendChild(sbuSection);
    }
  }

  fetchAndRender();
});

async function deleteCompletedTask(taskId) {
  if (!confirm("Apakah Anda yakin ingin mengupdate tugas ini?")) return;

  try {
    const response = await fetch(
      `http://localhost:3000/completed_tasks/${taskId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ import: true }),
      }
    );

    if (response.ok) {
      alert("✅ Status import berhasil diupdate!");
      location.reload();
    } else {
      throw new Error(`Gagal update. Status: ${response.status}`);
    }
  } catch (error) {
    console.error(error);
    alert("❌ Error update data");
  }
}
