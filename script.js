
// 1. LOGIN FUNCTION
// 1. LOGIN FUNCTION
function login() {
    const username = document.getElementById("username");
    const password = document.getElementById("password");

    const message = validateLogin(
        username.value.trim(),
        password.value
    );

    showPopup(message);

    if (message === "Login Successful!") {
        username.value = "";
        password.value = "";

        // Open dashboard after success popup closes
        sessionStorage.setItem("isLoggedIn", "true");
    }
}

// 2. LOGIN VALIDATION FUNCTION
function validateLogin(username, password) {

    if (username === "" && password === "") {
        return "Please enter username and password";
    }
    else if (username === "") {
        return "Please enter username";
    }
    else if (password === "") {
        return "Please enter password";
    }
    else if (
        username === "1" &&
        password === "1"
    ) {
        return "Login Successful!";
    }
    else {
        return "Invalid username or password";
    }
}

// 3. SHOW / HIDE PASSWORD FUNCTION
function togglePassword() {
    const password = document.getElementById("password");
    const button = document.querySelector(".toggle-btn");

    if (password.type === "password") {
        password.type = "text";
        button.textContent = "Hide";
    }
    else {
        password.type = "password";
        button.textContent = "Show";
    }
}

// 4. FORGOT PASSWORD FUNCTION
function forgotPassword(event) {
    event.preventDefault();

    showPopup(
        "Password reset feature is not available.",
        "forgot"
    );
}

// 5. SHOW CUSTOM POPUP

function showPopup(message, type = "error") {

    document.getElementById("popupMessage").textContent = message;

    const title = document.getElementById("popupTitle");

    if (type === "forgot") {
        title.textContent = "Forgot Password";
        title.style.color = "#2196f3";
    }
    else if (type === "success") {
        title.textContent = "Success!";
        title.style.color = "#4CAF50";
    }
      else if (type === "validation") {
    title.textContent = "Validation Error";
    title.style.color = "#E67E22";
      }
    else if (message === "Login Successful!") {
        title.textContent = "Success!";
        title.style.color = "#4CAF50";
    }
    else {
        title.textContent = "Login Error";
        title.style.color = "#f44336";
    }

    document.getElementById("popupActions").innerHTML =
        '<button type="button" onclick="closePopup()">OK</button>';

    document.getElementById("customPopup").style.display = "flex";
}
// 6. CLOSE CUSTOM POPUP
function closePopup() {
    document.getElementById("customPopup").style.display = "none";

    if (sessionStorage.getItem("isLoggedIn") === "true") {
        document.querySelector(".container").style.display = "none";
        document.getElementById("dashboard").style.display = "block";

        sessionStorage.removeItem("isLoggedIn");
    }
}
// 7. LOGOUT FUNCTION
function logout() {
    document.getElementById("dashboard").style.display = "none";
    document.querySelector(".container").style.display = "block";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

// 8. OPEN TEST CASE MANAGEMENT
function openTestCaseModule() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("testCaseModule").style.display = "block";

    displayTestCases();
}

// 9. BACK TO DASHBOARD
function backToDashboard() {
    document.getElementById("testCaseModule").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
}

// 10. ADD NEW TEST CASE
function addTestCase() {

    const id = document.getElementById("testCaseId").value.trim();
    const title = document.getElementById("testCaseTitle").value.trim();
    const description = document.getElementById("testCaseDescription").value.trim();
    const status = document.getElementById("testCaseStatus").value;

    if (id === "" || title === "" || description === "") {
showPopup("Please fill all test case details.", "validation");
      return;
    }

    let testCases = JSON.parse(
        localStorage.getItem("anushaTestCases") || "[]"
    );

    const duplicate = testCases.some(
        testCase => testCase.id.toLowerCase() === id.toLowerCase()
    );
      if (duplicate) {
    showPopup("This Test Case ID already exists.", "validation");
    return;
    }

    const newTestCase = {
        id: id,
        title: title,
        description: description,
        status: status
    };

    testCases.push(newTestCase);

    localStorage.setItem(
        "anushaTestCases",
        JSON.stringify(testCases)
    );

    document.getElementById("testCaseId").value = "";
    document.getElementById("testCaseTitle").value = "";
    document.getElementById("testCaseDescription").value = "";
    document.getElementById("testCaseStatus").value = "Not Executed";

    displayTestCases();

  showPopup("Test Case saved successfully!", "success");
}

// 11. DISPLAY TEST CASES
function displayTestCases() {

    const list = document.getElementById("testCaseList");

    const testCases = JSON.parse(
        localStorage.getItem("anushaTestCases") || "[]"
    );

    list.replaceChildren();

    if (testCases.length === 0) {
        list.textContent = "No test cases added yet.";
        return;
    }

    testCases.forEach(testCase => {

        const card = document.createElement("div");
        card.className = "dashboard-section";

        const heading = document.createElement("h4");
        heading.textContent = testCase.id + " - " + testCase.title;

        const description = document.createElement("p");
        description.textContent = testCase.description;

        const status = document.createElement("p");
        status.textContent = "Status: " + testCase.status;

      const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";
deleteButton.style.background = "#dc3545";

deleteButton.onclick = function () {
    deleteTestCase(testCase.id);
};

card.append(heading, description, status, deleteButton);
        list.appendChild(card);
    });
}
// 12. DELETE TEST CASE - SHOW CONFIRMATION
function deleteTestCase(testCaseId) {

    pendingDeleteTestCaseId = testCaseId;

    document.getElementById("popupTitle").textContent = "Confirm Delete";
    document.getElementById("popupTitle").style.color = "#E67E22";

    document.getElementById("popupMessage").textContent =
        "Are you sure you want to delete this test case?";

    document.getElementById("popupActions").innerHTML = `
    <button type="button" class="delete-confirm-btn"
    onclick="confirmDeleteTestCase()">Delete Test Case</button>

    <button type="button" class="delete-cancel-btn"
    onclick="cancelDeleteTestCase()">Keep Test Case</button>
`;

    document.getElementById("customPopup").style.display = "flex";
}
// CONFIRM DELETE
function confirmDeleteTestCase() {

    let testCases = JSON.parse(
        localStorage.getItem("anushaTestCases") || "[]"
    );

    testCases = testCases.filter(
        testCase => testCase.id !== pendingDeleteTestCaseId
    );

    localStorage.setItem(
        "anushaTestCases",
        JSON.stringify(testCases)
    );

    pendingDeleteTestCaseId = null;

    displayTestCases();

    document.getElementById("popupTitle").textContent = "Deleted!";
    document.getElementById("popupTitle").style.color = "#4CAF50";

    document.getElementById("popupMessage").textContent =
        "Test Case deleted successfully!";

    document.getElementById("popupActions").innerHTML =
        '<button type="button" onclick="closePopup()">OK</button>';
}

// CANCEL DELETE
function cancelDeleteTestCase() {

    pendingDeleteTestCaseId = null;
    closePopup();

    document.getElementById("popupActions").innerHTML =
        '<button type="button" onclick="closePopup()">OK</button>';
}