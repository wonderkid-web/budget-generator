document.addEventListener('DOMContentLoaded', async () => {
    const displayDiv = document.getElementById('completed-tasks-display');
    displayDiv.innerHTML = ''; // Clear loading message

    try {
        const [completedResponse, duplicatesResponse] = await Promise.all([
            fetch('http://localhost:3000/completed_tasks'),
            fetch('http://localhost:3000/duplicates')
        ]);

        if (!completedResponse.ok) {
            throw new Error(`HTTP error! status: ${completedResponse.status} from completed_tasks`);
        }
        if (!duplicatesResponse.ok) {
            throw new Error(`HTTP error! status: ${duplicatesResponse.status} from duplicates`);
        }

        const completedTasks = await completedResponse.json();
        const duplicatesData = await duplicatesResponse.json();

        // Create a set of department names from duplicates for efficient lookup
        const duplicateDepartments = new Set(duplicatesData.map(dup => dup.department));

        // Filter completed tasks: only include those whose department is NOT in duplicates
        const trulyCompletedTasks = completedTasks.filter(task => !duplicateDepartments.has(task.department));

        if (trulyCompletedTasks.length === 0) {
            displayDiv.innerHTML = '<p>Tidak ada tugas yang benar-benar selesai (tidak ada di daftar duplikat).</p>';
            return;
        }

        // Group by SBU
        const groupedBySBU = {};
        trulyCompletedTasks.forEach(task => {
            if (!groupedBySBU[task.sbu]) {
                groupedBySBU[task.sbu] = [];
            }
            groupedBySBU[task.sbu].push(task);
        });

        for (const sbu in groupedBySBU) {
            const sbuSection = document.createElement('div');
            sbuSection.className = 'sbu-section';
            sbuSection.innerHTML = `<h3>SBU: ${sbu}</h3>`;
            
            const table = document.createElement('table');
            table.className = 'completed-tasks-table'; // Add a class for styling
            table.innerHTML = `
                <thead>
                    <tr>
                        <th>No.</th>
                        <th>Departemen</th>
                        <th>Selesai pada</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                </tbody>
            `;
            const tbody = table.querySelector('tbody');

            groupedBySBU[sbu].forEach((task, i) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${i + 1}</td>
                    <td>${task.department}</td>
                    <td>${new Date(task.timestamp).toLocaleString()}</td>
                    <td><button class="delete-button" onclick="deleteCompletedTask('${task.id}')">Hapus</button></td>
                `;
                tbody.appendChild(tr);
            });
            sbuSection.appendChild(table);
            displayDiv.appendChild(sbuSection);
        }

    } catch (error) {
        console.error('Error fetching completed tasks:', error);
        displayDiv.innerHTML = '<p style="color: red;">Gagal memuat data tugas selesai. Pastikan json-server berjalan.</p>';
    }
});

async function deleteCompletedTask(taskId) {
    if (!confirm('Apakah Anda yakin ingin menghapus tugas yang selesai ini?')) {
        return;
    }
    try {
        const response = await fetch(`http://localhost:3000/completed_tasks/${taskId}`, {
            method: 'DELETE',
        });

        if (response.ok) {
            alert('✅ Tugas selesai berhasil dihapus!');
            location.reload(); // Reload to update the list
        } else {
            throw new Error(`Gagal menghapus tugas. Status: ${response.status}`);
        }
    } catch (error) {
        console.error('Error deleting completed task:', error);
        alert(`❌ Terjadi kesalahan saat menghapus tugas: ${error.message}`);
    }
}