document.addEventListener('DOMContentLoaded', async () => {
    const displayDiv = document.getElementById('blank-nominals-display');
    displayDiv.innerHTML = ''; // Clear loading message

    try {
        const [duplicatesResponse, completedResponse] = await Promise.all([
            fetch('http://localhost:3000/duplicates'),
            fetch('http://localhost:3000/completed_tasks')
        ]);

        if (!duplicatesResponse.ok) throw new Error(`HTTP error! status: ${duplicatesResponse.status} from duplicates`);
        if (!completedResponse.ok) throw new Error(`HTTP error! status: ${completedResponse.status} from completed_tasks`);

        const duplicatesData = await duplicatesResponse.json();
        const completedTasksData = await completedResponse.json();

        if (duplicatesData.length === 0 || completedTasksData.length === 0) {
            displayDiv.innerHTML = '<p>Tidak ada data yang cukup untuk membuat tabel nominal kosong (perlu data duplikat dan tugas selesai).</p>';
            return;
        }

        const completedDepartments = new Set(completedTasksData.map(task => task.department));
        const relevantDuplicates = duplicatesData.filter(dup => completedDepartments.has(dup.department));

        if (relevantDuplicates.length === 0) {
            displayDiv.innerHTML = '<p>Tidak ada departemen yang cocok antara data duplikat dan tugas selesai.</p>';
            return;
        }

        // Group relevant duplicates by SBU and Department
        const groupedData = {};
        relevantDuplicates.forEach(entry => {
            const departmentName = entry.department;
            const sbuMatch = departmentName.match(/PT [^\s]+/);
            const sbu = sbuMatch ? sbuMatch[0] : 'Lain-lain'; 

            if (!groupedData[sbu]) {
                groupedData[sbu] = {};
            }
            if (!groupedData[sbu][departmentName]) {
                groupedData[sbu][departmentName] = [];
            }
            groupedData[sbu][departmentName].push(...entry.duplicates);
        });

        for (const sbu in groupedData) {
            const sbuSection = document.createElement('div');
            sbuSection.className = 'sbu-section';
            sbuSection.innerHTML = `<h3>SBU: ${sbu}</h3>`;

            for (const department in groupedData[sbu]) {
                const deptSection = document.createElement('div');
                deptSection.className = 'department-section';
                deptSection.innerHTML = `<h4>Departemen: ${department}</h4>`;

                const table = document.createElement('table');
                table.className = 'coa-table'; // Re-use existing table style
                table.innerHTML = `
                    <thead>
                        <tr>
                            <th>COA</th>
                            <th>Nama COA</th>
                            
                        </tr>
                    </thead>
                    <tbody>
                    </tbody>
                `;
                const tbody = table.querySelector('tbody');

                groupedData[sbu][department].forEach(coa => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${coa.coa}</td>
                        <td>${coa.name}</td>
                    `;
                    tbody.appendChild(tr);
                });
                deptSection.appendChild(table);
                sbuSection.appendChild(deptSection);
            }
            displayDiv.appendChild(sbuSection);
        }

    } catch (error) {
        console.error('Error loading blank nominals:', error);
        displayDiv.innerHTML = '<p style="color: red;">Gagal memuat data. Pastikan json-server berjalan dan data tersedia.</p>';
    }
});