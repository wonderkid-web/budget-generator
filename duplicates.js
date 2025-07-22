
document.addEventListener('DOMContentLoaded', async () => {
    const displayDiv = document.getElementById('duplicate-data-display');
    displayDiv.innerHTML = ''; // Clear loading message

    try {
        const [duplicatesResponse, completedResponse] = await Promise.all([
            fetch('http://localhost:3000/duplicates'),
            fetch('http://localhost:3000/completed_tasks')
        ]);

        if (!duplicatesResponse.ok) {
            throw new Error(`HTTP error! status: ${duplicatesResponse.status} from duplicates`);
        }
        if (!completedResponse.ok) {
            throw new Error(`HTTP error! status: ${completedResponse.status} from completed_tasks`);
        }

        const allDuplicates = await duplicatesResponse.json();
        const completedTasksData = await completedResponse.json();

        // Create a set of department names from completed_tasks for efficient lookup
        const completedDepartments = new Set(completedTasksData.map(task => task.department));

        // Filter duplicates: only include those whose department is NOT in completed_tasks
        const filteredDuplicates = allDuplicates.filter(dup => !completedDepartments.has(dup.department));

        if (filteredDuplicates.length === 0) {
            displayDiv.innerHTML = '<p>Tidak ada data COA ganda yang belum selesai.</p>';
            return;
        }

        // Group by SBU and then by Department
        const groupedBySBUAndDept = {};
        filteredDuplicates.forEach(entry => {
            const sbu = entry.sbu || "Unknown SBU";
            const departmentName = entry.department;

            if (!groupedBySBUAndDept[sbu]) {
                groupedBySBUAndDept[sbu] = {};
            }
            if (!groupedBySBUAndDept[sbu][departmentName]) {
                groupedBySBUAndDept[sbu][departmentName] = {
                    entries: [], // Store original entries to get their IDs for deletion
                    allDuplicates: [] // Consolidate all COA duplicates for this dept
                };
            }
            groupedBySBUAndDept[sbu][departmentName].entries.push(entry);
            // Ensure duplicates is an array before pushing
            if (Array.isArray(entry.duplicates)) {
                groupedBySBUAndDept[sbu][departmentName].allDuplicates.push(...entry.duplicates);
            }
        });

        for (const sbu in groupedBySBUAndDept) {
            const sbuSection = document.createElement('div');
            sbuSection.className = 'sbu-section';
            sbuSection.innerHTML = `<h3>SBU: ${sbu}</h3>`;

            for (const departmentName in groupedBySBUAndDept[sbu]) {
                const deptData = groupedBySBUAndDept[sbu][departmentName];
                const deptSection = document.createElement('div');
                deptSection.className = 'department-section';
                deptSection.innerHTML = `<h4>Departemen: ${departmentName}</h4>`;

                const table = document.createElement('table');
                table.className = 'duplicate-table';
                table.innerHTML = `
                    <thead>
                        <tr>
                            <th>COA</th>
                            <th>COA Name</th>
                            <th>Excel Rows</th>
                        </tr>
                    </thead>
                    <tbody>
                    </tbody>
                `;
                const tbody = table.querySelector('tbody');

                deptData.allDuplicates.forEach(duplicate => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${duplicate.coa}</td>
                        <td>${duplicate.name}</td>
                        <td>${duplicate.positions.join(', ')}</td>
                    `;
                    tbody.appendChild(tr);
                });
                deptSection.appendChild(table);

                const buttonContainer = document.createElement('div');
                buttonContainer.className = 'button-group';

                const deleteButton = document.createElement('button');
                deleteButton.textContent = 'Hapus Semua Duplikat Dept Ini';
                deleteButton.className = 'delete-button';
                deleteButton.onclick = () => deleteAllDuplicatesForDepartment(sbu, departmentName);
                buttonContainer.appendChild(deleteButton);

                deptSection.appendChild(buttonContainer);

                sbuSection.appendChild(deptSection);
            }
            displayDiv.appendChild(sbuSection);
        }

    } catch (error) {
        console.error('Error fetching duplicate data:', error);
        displayDiv.innerHTML = '<p style="color: red;">Gagal memuat data COA ganda. Pastikan json-server berjalan dan file SBU dapat diakses.</p>';
    }
});

async function deleteAllDuplicatesForDepartment(sbu, department) {
    if (!confirm(`Apakah Anda yakin ingin menghapus semua entri duplikat untuk departemen ${department} di SBU ${sbu} ini?`)) {
        return;
    }
    try {
        const response = await fetch('http://localhost:3000/duplicates');
        if (!response.ok) {
            throw new Error(`Gagal mengambil data duplikat. Status: ${response.status}`);
        }
        const allDuplicates = await response.json();

        const entriesToDelete = allDuplicates.filter(entry => entry.sbu === sbu && entry.department === department);

        for (const entry of entriesToDelete) {
            const deleteResponse = await fetch(`http://localhost:3000/duplicates/${entry.id}`, {
                method: 'DELETE',
            });
            if (!deleteResponse.ok) {
                throw new Error(`Gagal menghapus entri ${entry.id}. Status: ${deleteResponse.status}`);
            }
        }

        alert(`✅ Semua entri duplikat untuk departemen ${department} di SBU ${sbu} berhasil dihapus!`);
        location.reload(); // Reload to update the list
    } catch (error) {
        console.error('Error deleting duplicates for department:', error);
        alert(`❌ Terjadi kesalahan saat menghapus entri duplikat: ${error.message}`);
    }
}

async function deleteDuplicateEntry(entryId) {
    if (!confirm('Apakah Anda yakin ingin menghapus entri duplikat ini?')) {
        return;
    }
    try {
        const response = await fetch(`http://localhost:3000/duplicates/${entryId}`, {
            method: 'DELETE',
        });

        if (response.ok) {
            alert('✅ Entri duplikat berhasil dihapus!');
            location.reload(); // Reload to update the list
        } else {
            throw new Error(`Gagal menghapus entri. Status: ${response.status}`);
        }
    } catch (error) {
        console.error('Error deleting duplicate entry:', error);
        alert(`❌ Terjadi kesalahan saat menghapus entri: ${error.message}`);
    }
}


