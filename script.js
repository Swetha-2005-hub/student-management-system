// Data storage
let students = JSON.parse(localStorage.getItem('students')) || [
    { name: 'Swetha', regNo: '12345', dept: 'CSE', phone: '9876543210' },
    { name: 'Arun', regNo: '12346', dept: 'ECE', phone: '9123456780' },
    { name: 'Karthik', regNo: '12347', dept: 'MECH', phone: '9887766554' },
    { name: 'Divya', regNo: '12348', dept: 'IT', phone: '9112233445' }
];

// Navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    document.getElementById(screenId).classList.remove('hidden');

    if (screenId === 'view-students-screen') {
        renderStudentList('student-list', false);
    } else if (screenId === 'update-student-screen-initial') {
        renderStudentList('update-student-list', true, 'update');
    } else if (screenId === 'delete-student-screen-initial') {
        renderStudentList('delete-student-list', true, 'delete');
    }
}

// Login logic
document.getElementById('login-btn').addEventListener('click', () => {
    // Basic login simulation
    showScreen('dashboard-screen');
});

// Password visibility toggle
document.getElementById('togglePassword').addEventListener('click', function() {
    const passwordInput = document.getElementById('password');
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        this.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        this.classList.replace('fa-eye-slash', 'fa-eye');
    }
});

// Add Student
function addStudent() {
    const name = document.getElementById('add-name').value;
    const regNo = document.getElementById('add-reg-no').value;
    const dept = document.getElementById('add-dept').value;
    const phone = document.getElementById('add-phone').value;

    if (name && regNo && phone) {
        students.push({ name, regNo, dept, phone });
        saveData();
        clearAddForm();
        alert('Student added successfully!');
        showScreen('dashboard-screen');
    } else {
        alert('Please fill all fields');
    }
}

function clearAddForm() {
    document.getElementById('add-name').value = '';
    document.getElementById('add-reg-no').value = '';
    document.getElementById('add-phone').value = '';
}

// Render Student List
function renderStudentList(containerId, isActionable, actionType) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    students.forEach((student, index) => {
        const item = document.createElement('div');
        item.className = 'student-item';
        item.innerHTML = `
            <div class="student-avatar"><i class="fas fa-user"></i></div>
            <div class="student-info">
                <h4>${student.name}</h4>
                <p>${student.regNo}</p>
                <p>${student.dept}</p>
            </div>
            <i class="fas fa-chevron-right"></i>
        `;

        if (isActionable) {
            item.onclick = () => {
                if (actionType === 'update') {
                    openUpdateForm(index);
                } else if (actionType === 'delete') {
                    openDeleteModal(index);
                }
            };
        }
        container.appendChild(item);
    });
}

// Update Student
function openUpdateForm(index) {
    const student = students[index];
    document.getElementById('update-index').value = index;
    document.getElementById('update-name').value = student.name;
    document.getElementById('update-reg-no').value = student.regNo;
    document.getElementById('update-dept').value = student.dept;
    document.getElementById('update-phone').value = student.phone;
    showScreen('update-student-form-screen');
}

function saveUpdate() {
    const index = document.getElementById('update-index').value;
    const name = document.getElementById('update-name').value;
    const regNo = document.getElementById('update-reg-no').value;
    const dept = document.getElementById('update-dept').value;
    const phone = document.getElementById('update-phone').value;

    if (name && regNo && phone) {
        students[index] = { name, regNo, dept, phone };
        saveData();
        alert('Student updated successfully!');
        showScreen('dashboard-screen');
    } else {
        alert('Please fill all fields');
    }
}

// Delete Student
let indexToDelete = -1;

function openDeleteModal(index) {
    indexToDelete = index;
    const student = students[index];
    document.getElementById('delete-confirm-text').innerText = `Are you sure you want to delete ${student.name}?`;
    document.getElementById('delete-modal').classList.remove('hidden');
}

function closeDeleteModal() {
    document.getElementById('delete-modal').classList.add('hidden');
    indexToDelete = -1;
}

document.getElementById('confirm-delete-btn').onclick = () => {
    if (indexToDelete !== -1) {
        students.splice(indexToDelete, 1);
        saveData();
        closeDeleteModal();
        renderStudentList('delete-student-list', true, 'delete');
    }
};

// Data persistence
function saveData() {
    localStorage.setItem('students', JSON.stringify(students));
}

// Global scope functions for HTML onclick
window.showScreen = showScreen;
window.addStudent = addStudent;
window.saveUpdate = saveUpdate;
window.closeDeleteModal = closeDeleteModal;
