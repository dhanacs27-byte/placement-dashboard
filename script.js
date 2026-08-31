// Initial Data as shown in the image
let students = [
    { regNo: '101', name: 'Arun', dept: 'CSE', cgpa: 8.5, status: 'Placed' },
    { regNo: '102', name: 'Priya', dept: 'ECE', cgpa: 9.0, status: 'Not Placed' }
];

// DOM Elements
const tableBody = document.getElementById('table-body');
const form = document.getElementById('student-form');
const totalCountEl = document.getElementById('total-count');
const placedCountEl = document.getElementById('placed-count');
const notPlacedCountEl = document.getElementById('not-placed-count');

// Function to render the table and update stats
function renderDashboard() {
    // 1. Clear existing table rows
    tableBody.innerHTML = '';

    // 2. Variables for statistics
    let placedCount = 0;
    let notPlacedCount = 0;

    // 3. Loop through students array to build rows
    students.forEach((student, index) => {
        // Update stats counters
        if (student.status === 'Placed') {
            placedCount++;
        } else {
            notPlacedCount++;
        }

        // Determine CSS class for status
        const statusClass = student.status === 'Placed' ? 'status-placed' : 'status-not-placed';

        // Create table row
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.regNo}</td>
            <td>${student.name}</td>
            <td>${student.dept}</td>
            <td>${student.cgpa}</td>
            <td><span class="status-badge ${statusClass}">${student.status}</span></td>
            <td><button class="btn-delete" onclick="deleteStudent(${index})">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });

    // 4. Update the statistics on the DOM
    totalCountEl.textContent = students.length;
    placedCountEl.textContent = placedCount;
    notPlacedCountEl.textContent = notPlacedCount;
}

// Function to handle form submission
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page reload

    // Get input values
    const regNo = document.getElementById('reg-no').value.trim();
    const name = document.getElementById('name').value.trim();
    const dept = document.getElementById('dept').value;
    const cgpa = parseFloat(document.getElementById('cgpa').value);
    const status = document.getElementById('status').value;

    // Validation 1: Check if all fields are filled
    if (!regNo || !name || !dept || isNaN(cgpa) || !status) {
        alert("Please fill in all fields.");
        return;
    }

    // Validation 2: Check if CGPA is between 0 and 10
    if (cgpa < 0 || cgpa > 10) {
        alert("CGPA must be between 0 and 10.");
        return;
    }

    // Validation 3: Check if Register No already exists (optional but good practice)
    const exists = students.some(s => s.regNo === regNo);
    if (exists) {
        alert("A student with this Register Number already exists!");
        return;
    }

    // Add new student to array
    const newStudent = { regNo, name, dept, cgpa, status };
    students.push(newStudent);

    // Re-render table and stats
    renderDashboard();

    // Reset form
    form.reset();
});

// Function to delete a student
function deleteStudent(index) {
    if(confirm("Are you sure you want to delete this student?")) {
        // Remove student from array by index
        students.splice(index, 1);
        // Re-render table and stats
        renderDashboard();
    }
}

// Initial render when page loads
renderDashboard();