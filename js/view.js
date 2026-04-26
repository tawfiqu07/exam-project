// View Students Logic
document.addEventListener('DOMContentLoaded', () => {
    const loadDataBtn = document.getElementById('loadDataBtn');
    const searchKeyInput = document.getElementById('searchKey');
    const tableBody = document.getElementById('studentTableBody');

    if (loadDataBtn && searchKeyInput && tableBody) {

        const loadRecords = () => {
            const storageKey = searchKeyInput.value.trim();

            if (!storageKey) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="6" class="text-center py-5 text-muted">
                            <div class="d-flex flex-column align-items-center">
                                <i class="opacity-50 mb-3 fs-3 text-warning">⚠️</i>
                                <p class="mb-0 fs-5">Please enter a Storage Key.</p>
                            </div>
                        </td>
                    </tr>
                `;
                return;
            }

            const rawData = localStorage.getItem(storageKey);

            if (!rawData) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="6" class="text-center py-5 text-muted">
                            <div class="d-flex flex-column align-items-center">
                                <i class="opacity-50 mb-3 fs-3 text-danger">🏷️</i>
                                <p class="mb-0 fs-5">No records found for key: <strong>${escapeHTML(storageKey)}</strong></p>
                            </div>
                        </td>
                    </tr>
                `;
                return;
            }

            try {
                const studentsArray = JSON.parse(rawData);

                if (!Array.isArray(studentsArray) || studentsArray.length === 0) {
                    tableBody.innerHTML = `
                        <tr>
                            <td colspan="6" class="text-center py-5 text-muted">
                                <div class="d-flex flex-column align-items-center">
                                    <i class="opacity-50 mb-3 fs-3 text-info">ℹ️</i>
                                    <p class="mb-0 fs-5">No students found in this key.</p>
                                </div>
                            </td>
                        </tr>
                    `;
                    return;
                }

                // Render table rows
                tableBody.innerHTML = ''; // Clear current rows

                studentsArray.forEach((student, index) => {
                    const row = document.createElement('tr');
                    // Add a staggered slight fade-in animation for rows
                    row.style.animation = `fadeIn 0.5s ease-in-out ${index * 0.1}s backwards`;

                    row.innerHTML = `
                        <td class="fw-medium">#${escapeHTML(student.id)}</td>
                        <td class="fw-semibold text-dark">${escapeHTML(student.name)}</td>
                        <td><a href="mailto:${escapeHTML(student.email)}" class="text-decoration-none">${escapeHTML(student.email)}</a></td>
                        <td>${escapeHTML(student.phone)}</td>
                        <td><span class="badge bg-primary bg-opacity-10 text-primary border border-primary-subtle px-3 py-2 rounded-pill">${escapeHTML(student.course)}</span></td>
                        <td class="text-center">
                            <button class="btn btn-sm btn-outline-danger shadow-sm hover-effect" onclick="deleteStudent('${escapeHTML(storageKey)}', ${index})">
                                🗑️ Delete
                            </button>
                        </td>
                    `;
                    tableBody.appendChild(row);
                });

            } catch (e) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="6" class="text-center py-5 text-muted">
                            <div class="d-flex flex-column align-items-center">
                                <i class="opacity-50 mb-3 fs-3 text-danger">❌</i>
                                <p class="mb-0 fs-5">Data format error for key: <strong>${escapeHTML(storageKey)}</strong>.</p>
                            </div>
                        </td>
                    </tr>
                `;
            }
        };

        loadDataBtn.addEventListener('click', loadRecords);

        // Also trigger on Enter key press in the input field
        searchKeyInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                loadRecords();
            }
        });
    }

    // Basic HTML escaping to prevent XSS if used in real environment
    function escapeHTML(str) {
        if (!str) return '';
        return str.replace(/[&<>'"]/g,
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
});

// Global function to delete student
window.deleteStudent = function (storageKey, index) {
    if (confirm('Are you sure you want to delete this student record?')) {
        let rawData = localStorage.getItem(storageKey);
        if (rawData) {
            try {
                let students = JSON.parse(rawData);
                students.splice(index, 1);
                localStorage.setItem(storageKey, JSON.stringify(students));

                // Refresh table
                const btn = document.getElementById('loadDataBtn');
                if (btn) btn.click();
            } catch (e) {
                console.error("Failed to delete", e);
            }
        }
    }
};
