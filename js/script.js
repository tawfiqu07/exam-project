// Add Student Logic
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('addStudentForm');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Collect input values
            const storageKey = document.getElementById('storageKey').value.trim();
            const studentId = document.getElementById('studentId').value.trim();
            const studentName = document.getElementById('studentName').value.trim();
            const studentEmail = document.getElementById('studentEmail').value.trim();
            const studentPhone = document.getElementById('studentPhone').value.trim();
            const studentCourse = document.getElementById('studentCourse').value.trim();

            if (!storageKey || !studentId || !studentName || !studentEmail || !studentPhone || !studentCourse) {
                alert("Please fill in all fields.");
                return;
            }

            // Create student record object
            const newStudent = {
                id: studentId,
                name: studentName,
                email: studentEmail,
                phone: studentPhone,
                course: studentCourse
            };

            // Retrieve existing data or initialize empty array
            let existingData = localStorage.getItem(storageKey);
            let studentsArray = [];

            if (existingData) {
                try {
                    studentsArray = JSON.parse(existingData);
                    if (!Array.isArray(studentsArray)) {
                        studentsArray = []; // Fallback if data is corrupted
                    }
                } catch (e) {
                    studentsArray = [];
                }
            }

            // Append new student
            studentsArray.push(newStudent);

            // Save back to Local Storage
            localStorage.setItem(storageKey, JSON.stringify(studentsArray));

            // Log the saved data to console
            console.log("New Student Added:", newStudent);
            console.log(`Current Data for Key [${storageKey}]:`, studentsArray);

            // Hide the Modal
            const modalEl = document.getElementById('addStudentModal');
            if (modalEl) {
                const modalInstance = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
                modalInstance.hide();
            }

            // Show success notification
            const toastEl = document.getElementById('successToast');
            if (toastEl) {
                const toast = new bootstrap.Toast(toastEl);
                toast.show();
            } else {
                alert("Student added successfully!");
            }

            // Clear input fields
            form.reset();

            // If we're on the view page and the key matches the currently searched key, auto refresh
            const searchKeyInput = document.getElementById('searchKey');
            const loadDataBtn = document.getElementById('loadDataBtn');
            if (searchKeyInput && searchKeyInput.value.trim() === storageKey && loadDataBtn) {
                loadDataBtn.click(); // Trigger a reload naturally
            }
        });
    }
});
