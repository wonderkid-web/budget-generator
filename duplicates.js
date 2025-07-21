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

        // Group by SBU (assuming department name contains SBU info)
        const groupedBySBU = {};
        filteredDuplicates.forEach(entry => {
            const departmentName = entry.department;
            const sbuMatch = departmentName.match(/PT [^\s]+/);
            const sbu = sbuMatch ? sbuMatch[0] : 'Lain-lain'; 

            if (!groupedBySBU[sbu]) {
                groupedBySBU[sbu] = {};
            }
            if (!groupedBySBU[sbu][departmentName]) {
                groupedBySBU[sbu][departmentName] = { id: entry.id, duplicates: [] }; // Store the entry ID here
            }
            groupedBySBU[sbu][departmentName].duplicates.push(...entry.duplicates);
        });

        for (const sbu in groupedBySBU) {
            const sbuSection = document.createElement('div');
            sbuSection.className = 'sbu-section';
            sbuSection.innerHTML = `<h3>SBU: ${sbu}</h3>`;
            
            for (const department in groupedBySBU[sbu]) {
                const deptEntry = groupedBySBU[sbu][department]; // Get the department entry including its ID
                const deptSection = document.createElement('div');
                deptSection.className = 'department-section';
                deptSection.innerHTML = `<h4>Departemen: ${department}</h4>`;
                
                const table = document.createElement('table');
                table.className = 'coa-table'; // Add a class for styling
                table.innerHTML = `
                    <thead>
                        <tr>
                            <th>COA</th>
                            <th>Nama COA</th>
                            <th>Baris Excel</th>
                        </tr>
                    </thead>
                    <tbody>
                    </tbody>
                `;
                const tbody = table.querySelector('tbody');

                deptEntry.duplicates.forEach(duplicate => {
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

                const completeButton = document.createElement('button');
                completeButton.textContent = 'Tandai sebagai selesai';
                completeButton.className = 'complete-button';
                completeButton.onclick = () => markAsCompleted(sbu, department);
                buttonContainer.appendChild(completeButton);

                const deleteButton = document.createElement('button');
                deleteButton.textContent = 'Hapus Entri Ini';
                deleteButton.className = 'delete-button';
                deleteButton.onclick = () => deleteDuplicateEntry(deptEntry.id); // Pass the entry ID
                buttonContainer.appendChild(deleteButton);

                deptSection.appendChild(buttonContainer);

                sbuSection.appendChild(deptSection);
            }
            displayDiv.appendChild(sbuSection);
        }

    } catch (error) {
        console.error('Error fetching duplicate data:', error);
        displayDiv.innerHTML = '<p style="color: red;">Gagal memuat data COA ganda. Pastikan json-server berjalan.</p>';
    }
});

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

async function markAsCompleted(sbu, department) {
    const dataToPost = {
        sbu: sbu,
        department: department,
        timestamp: new Date().toISOString()
    };

    try {
        const response = await fetch('http://localhost:3000/completed_duplicates', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dataToPost),
        });

        if (response.ok) {
            alert(`✅ Departemen ${department} dari SBU ${sbu} berhasil ditandai sebagai selesai!`);
            // Optionally, remove the section from display or refresh the page
            location.reload(); 
        } else {
            throw new Error(`Gagal menandai selesai. Status: ${response.status}`);
        }
    } catch (error) {
        console.error('Error marking as completed:', error);
        alert(`❌ Terjadi kesalahan saat menandai selesai: ${error.message}`);
    }
}