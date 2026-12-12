
function saveStudentInfo() {

    const studentInfo = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        roll: document.getElementById("roll").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value,
        graduation: document.getElementById("year").value,
        address: document.getElementById("address").value
    };

    localStorage.setItem("studentInfo", JSON.stringify(studentInfo));
}


function displayStudentInfo() {

    const student = JSON.parse(localStorage.getItem("studentInfo"));

    const result = document.getElementById("result");

    if (!student) {
        result.textContent = "No student information found.";
        return;
    }

    result.innerHTML = `
        <h2>Student Details</h2>
        <p>Name: ${escapeHTML(student.name)}</p>
        <p>Age: ${escapeHTML(student.age)}</p>
        <p>Roll Number: ${escapeHTML(student.roll)}</p>
        <p>Phone: ${escapeHTML(student.phone)}</p>
        <p>Email: ${escapeHTML(student.email)}</p>
        <p>Course: ${escapeHTML(student.course)}</p>
        <p>Graduation Year: ${escapeHTML(student.graduation)}</p>
        <p>Address: ${escapeHTML(student.address)}</p>
    `;
}


function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}



const form = document.getElementById("Information-Form");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        saveStudentInfo();

        window.location.href = "./DetailsStored.html";

    });

}


if (document.getElementById("result")) {

    displayStudentInfo();

}
