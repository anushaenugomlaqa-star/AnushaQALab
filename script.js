let pendingDeleteBugId = null;
// 1. LOGIN FUNCTION
// 1. LOGIN FUNCTION

function login() {
    const username = document.getElementById("username");
    const password = document.getElementById("password");

    const message = validateLogin(
        username.value.trim(),
        password.value
    );

    if (message === "Login Successful!") {
        localStorage.setItem("isLoggedIn", "true");

        username.value = "";
        password.value = "";

        showPopup(message, "success");
    } else {
  
        localStorage.removeItem("isLoggedIn");
        showPopup(message);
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

// CLOSE CUSTOM POPUP


function closePopup() {
    document.getElementById("customPopup").style.display = "none";

    if (localStorage.getItem("isLoggedIn") === "true") {
        document.querySelector(".container").style.display = "none";

        const dashboard = document.getElementById("dashboard");
        const testCaseModule = document.getElementById("testCaseModule");
        const bugReportModule = document.getElementById("bugReportModule");
        const testExecutionModule = document.getElementById("testExecutionModule");

        if (
            dashboard.style.display === "none" &&
            testCaseModule.style.display === "none" &&
            bugReportModule.style.display === "none" &&
            testExecutionModule.style.display === "none"
        ) {
            dashboard.style.display = "block";
        }
    }
}

// 7. LOGOUT FUNCTION

function logout() {
    localStorage.removeItem("isLoggedIn");

    document.getElementById("dashboard").style.display = "none";
    document.querySelector(".container").style.display = "block";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}


// 8. OPEN TEST CASE MANAGEMENT

function openTestCaseModule() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("bugReportModule").style.display = "none";
    document.getElementById("testExecutionModule").style.display = "none";
    document.getElementById("reportsModule").style.display = "none";
    document.getElementById("testCaseModule").style.display = "block";

    displayTestCases();
}
// OPEN BUG REPORT MODULE
function openBugReportModule() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("testCaseModule").style.display = "none";
    document.getElementById("testExecutionModule").style.display = "none";
    document.getElementById("reportsModule").style.display = "none";
    document.getElementById("bugReportModule").style.display = "block";

    displayBugReports();
}
// OPEN TEST EXECUTION MODULE
function openTestExecutionModule() {

    document.getElementById("dashboard").style.display = "none";
    document.getElementById("testCaseModule").style.display = "none";
    document.getElementById("bugReportModule").style.display = "none";
    document.getElementById("testExecutionModule").style.display = "block";

    displayTestExecution();
}
// DISPLAY TEST EXECUTION




  
function displayTestExecution() {

    const list = document.getElementById("testExecutionList");

    const testCases = JSON.parse(
        localStorage.getItem("anushaTestCases") || "[]"
    );

    list.replaceChildren();

    if (testCases.length === 0) {
        list.textContent = "No test cases available for execution.";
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
        status.textContent = "Current Status: " + testCase.status;

        // Execution dropdown
        const statusSelect = document.createElement("select");

        // Default option
        const defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = "Not Executed";
        defaultOption.disabled = true;

        statusSelect.appendChild(defaultOption);

        // Pass and Fail options
        ["Pass", "Fail"].forEach(value => {

            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;

            statusSelect.appendChild(option);
        });

        // Display saved execution result
        if (testCase.status === "Pass" || testCase.status === "Fail") {
            statusSelect.value = testCase.status;
        } else {
            statusSelect.value = "";
        }

        // Update button
        const updateButton = document.createElement("button");
        updateButton.textContent = "Update Execution Result";

        updateButton.onclick = function () {
            updateTestExecution(testCase.id, statusSelect.value);
        };

        card.append(
            heading,
            description,
            status,
            statusSelect,
            updateButton
        );

        list.appendChild(card);
    });
}


// UPDATE TEST EXECUTION

function updateTestExecution(testCaseId, newStatus) {

    let testCases = JSON.parse(
        localStorage.getItem("anushaTestCases") || "[]"
    );

    const testCase = testCases.find(
        item => item.id === testCaseId
    );

    if (!testCase) {
        showPopup("Test Case not found.", "validation");
        return;
    }

    // Validate selection
    if (newStatus !== "Pass" && newStatus !== "Fail") {
        showPopup(
            "Please select Pass or Fail before updating.",
            "validation"
        );
        return;
    }

    // Check whether the result has changed
    if (testCase.status === newStatus) {
        showPopup(
            "No changes detected. Execution result is already " + newStatus + ".",
            "validation"
        );
        return;
    }

    // Update execution result
    testCase.status = newStatus;

    localStorage.setItem(
        "anushaTestCases",
        JSON.stringify(testCases)
    );

    displayTestExecution();

    if (typeof displayReports === "function") {
        displayReports();
    }

    showPopup(
        "Test Execution result updated successfully!",
        "success"
    );
}

function openReportsModule() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("testCaseModule").style.display = "none";
    document.getElementById("bugReportModule").style.display = "none";
    document.getElementById("testExecutionModule").style.display = "none";
    document.getElementById("reportsModule").style.display = "block";

    displayReports();
}



function displayReports() {

    const testCases = JSON.parse(
        localStorage.getItem("anushaTestCases") || "[]"
    );

    const bugs = JSON.parse(
        localStorage.getItem("anushaBugReports") || "[]"
    );


    // TEST CASE METRICS

    const total = testCases.length;

    const passed = testCases.filter(
        tc => tc.status === "Pass"
    ).length;

    const failed = testCases.filter(
        tc => tc.status === "Fail"
    ).length;

    const notExecuted = testCases.filter(
        tc => tc.status === "Not Executed"
    ).length;

    const passRate = total > 0
        ? ((passed / total) * 100).toFixed(1)
        : "0.0";


    // TESTING SUMMARY

    document.getElementById("reportsSummary").innerHTML = `
        <div class="report-metrics">

            <div class="report-card">
                <h4>Total Test Cases</h4>
                <h2>${total}</h2>
            </div>

            <div class="report-card">
                <h4>Passed</h4>
                <h2>${passed}</h2>
            </div>

            <div class="report-card">
                <h4>Failed</h4>
                <h2>${failed}</h2>
            </div>

            <div class="report-card">
                <h4>Not Executed</h4>
                <h2>${notExecuted}</h2>
            </div>

            <div class="report-card">
                <h4>Pass Rate</h4>
                <h2>${passRate}%</h2>
            </div>

        </div>
    `;


    // EXECUTION RESULTS

    
    // EXECUTION RESULTS

    const passedWidth = total > 0
        ? (passed / total) * 100 : 0;

    const failedWidth = total > 0
        ? (failed / total) * 100 : 0;

    const pendingWidth = total > 0
        ? (notExecuted / total) * 100 : 0;

    document.getElementById("reportsExecution").innerHTML = `

        <div class="execution-chart">

            <div class="execution-item">
                <div class="execution-label">
                    <span>Passed</span>
                    <strong>${passed} (${passedWidth.toFixed(1)}%)</strong>
                </div>
                <div class="execution-track">
                    <div class="execution-bar"
                         style="width: ${passedWidth}% !important; background: #00b894;"></div>
                </div>
            </div>

            <div class="execution-item">
                <div class="execution-label">
                    <span>Failed</span>
                    <strong>${failed} (${failedWidth.toFixed(1)}%)</strong>
                </div>
                <div class="execution-track">
                    <div class="execution-bar"
                         style="width: ${failedWidth}% !important; background: #e74c3c;"></div>
                </div>
            </div>

            <div class="execution-item">
                <div class="execution-label">
                    <span>Pending</span>
                    <strong>${notExecuted} (${pendingWidth.toFixed(1)}%)</strong>
                </div>
                <div class="execution-track">
                    <div class="execution-bar"
                         style="width: ${pendingWidth}% !important; background: #f39c12;"></div>
                </div>
            </div>

        </div>
    `;


    


    // BUG REPORT METRICS

    const openBugs = bugs.filter(
        bug => bug.status === "Open"
    ).length;

    const inProgressBugs = bugs.filter(
        bug => bug.status === "In Progress"
    ).length;

    const closedBugs = bugs.filter(
        bug => bug.status === "Closed"
    ).length;

    const criticalBugs = bugs.filter(
        bug => bug.severity === "Critical"
    ).length;

    const highBugs = bugs.filter(
        bug => bug.severity === "High"
    ).length;

    const mediumBugs = bugs.filter(
        bug => bug.severity === "Medium"
    ).length;

    const lowBugs = bugs.filter(
        bug => bug.severity === "Low"
    ).length;


    // BUG REPORTS SUMMARY

    document.getElementById("reportsBugs").innerHTML = `

        <div class="report-metrics">

            <div class="report-card">
                <h4>Total Bug Reports</h4>
                <h2>${bugs.length}</h2>
            </div>

            <div class="report-card">
                <h4>Open Bugs</h4>
                <h2>${openBugs}</h2>
            </div>

            <div class="report-card">
                <h4>In Progress</h4>
                <h2>${inProgressBugs}</h2>
            </div>

            <div class="report-card">
                <h4>Closed Bugs</h4>
                <h2>${closedBugs}</h2>
            </div>

            <div class="report-card">
                <h4>Critical</h4>
                <h2>${criticalBugs}</h2>
            </div>

            <div class="report-card">
                <h4>High</h4>
                <h2>${highBugs}</h2>
            </div>

            <div class="report-card">
                <h4>Medium</h4>
                <h2>${mediumBugs}</h2>
            </div>

            <div class="report-card">
                <h4>Low</h4>
                <h2>${lowBugs}</h2>
            </div>

        </div>

        <h4 class="severity-chart-title">
            Bug Severity Distribution
        </h4>

        <div id="severityChart"></div>

    `;


    // BUG SEVERITY CHART

  
const severityTotal = bugs.length;

const criticalWidth = severityTotal > 0
    ? (criticalBugs / severityTotal) * 100 : 0;

const highWidth = severityTotal > 0
    ? (highBugs / severityTotal) * 100 : 0;

const mediumWidth = severityTotal > 0
    ? (mediumBugs / severityTotal) * 100 : 0;

const lowWidth = severityTotal > 0
    ? (lowBugs / severityTotal) * 100 : 0;

document.getElementById("severityChart").innerHTML = `

    <div class="severity-item">
        <div class="execution-label">
            <span>Critical</span>
            <strong>${criticalBugs} (${criticalWidth.toFixed(1)}%)</strong>
        </div>
        <div class="execution-track">
            <div class="execution-bar"
                 style="width: ${criticalWidth}% !important; background: #e74c3c;"></div>
        </div>
    </div>

    <div class="severity-item">
        <div class="execution-label">
            <span>High</span>
            <strong>${highBugs} (${highWidth.toFixed(1)}%)</strong>
        </div>
        <div class="execution-track">
            <div class="execution-bar"
                 style="width: ${highWidth}% !important; background: #f39c12;"></div>
        </div>
    </div>

    <div class="severity-item">
        <div class="execution-label">
            <span>Medium</span>
            <strong>${mediumBugs} (${mediumWidth.toFixed(1)}%)</strong>
        </div>
        <div class="execution-track">
            <div class="execution-bar"
                 style="width: ${mediumWidth}% !important; background: #e5a52b;"></div>
        </div>
    </div>

    <div class="severity-item">
        <div class="execution-label">
            <span>Low</span>
            <strong>${lowBugs} (${lowWidth.toFixed(1)}%)</strong>
        </div>
        <div class="execution-track">
            <div class="execution-bar"
                 style="width: ${lowWidth}% !important; background: #00b894;"></div>
        </div>
    </div>

`;



    // UPDATE DASHBOARD BUG SUMMARY

    document.getElementById("dashTotalBugs").textContent = bugs.length;

    document.getElementById("dashCritical").textContent = criticalBugs;

    document.getElementById("dashHigh").textContent = highBugs;

    document.getElementById("dashMedium").textContent = mediumBugs;

    document.getElementById("dashLow").textContent = lowBugs;

    document.getElementById("dashOpenBugs").textContent = openBugs;

    document.getElementById("dashClosedBugs").textContent = closedBugs;

    document.getElementById("dashBugNote").textContent =
        bugs.length === 0
            ? "No defects recorded in this sample project."
            : "Bug reports are available for review.";


    // UPDATE DASHBOARD SUMMARY

    document.getElementById("dashTotalCases").textContent = total;

    document.getElementById("dashPassed").textContent = passed;

    document.getElementById("dashFailed").textContent = failed;

    document.getElementById("dashPassRate").textContent =
        passRate + "%";


    // UPDATE QA QUALITY RADAR

    document.getElementById("radarScore").textContent =
        passRate + "%";

    document.getElementById("radarPassRate").textContent =
        passRate + "%";

    document.getElementById("radarFailed").textContent = failed;

    document.getElementById("radarStatus").textContent =
        total === 0
            ? "Not Started"
            : notExecuted === 0
                ? "Completed"
                : "In Progress";


    // UPDATE TEST EXECUTION SUMMARY

    document.getElementById("execTotal").textContent = total;

    document.getElementById("execPassed").textContent = passed;

    document.getElementById("execFailed").textContent = failed;

    document.getElementById("execPending").textContent = notExecuted;

    const progress = total > 0
        ? (((passed + failed) / total) * 100).toFixed(1)
        : 0;

    const progressBar = document.getElementById("execProgress");

    progressBar.textContent = progress + "%";

    progressBar.style.width = progress + "%";

  
// TESTING HEALTH STATUS


// TESTING HEALTH STATUS

const healthElement = document.getElementById("testingHealthStatus");

if (passed + failed === 0) {

    healthElement.className = "health-pending";

    healthElement.innerHTML = `
        <h4>Not Started</h4>
        <p>No test cases have been executed yet.</p>
    `;

} else if (failed > 0) {

    healthElement.className = "health-warning";

    healthElement.innerHTML = `
        <h4>Needs Attention</h4>
        <p>${failed} failed test case(s) require review.</p>
    `;

} else if (notExecuted > 0) {

    healthElement.className = "health-pending";

    healthElement.innerHTML = `
        <h4>In Progress</h4>
        <p>Some test cases are still pending execution.</p>
    `;

} else {

    healthElement.className = "health-healthy";

    healthElement.innerHTML = `
        <h4>Healthy</h4>
        <p>All executed test cases passed successfully.</p>
    `;

}



// QA RECOMMENDATIONS

const recommendationElement = document.getElementById("qaRecommendations");

let recommendations = [];

if (total === 0) {

    recommendations.push(
        "Add test cases to begin testing."
    );

} else {

    if (failed > 0) {
        recommendations.push(
            `${failed} failed test case(s) require investigation and retesting.`
        );
    }

    if (notExecuted > 0) {
        recommendations.push(
            `${notExecuted} pending test case(s) require execution.`
        );
    }

    if (passed > 0) {
        recommendations.push(
            `${passed} test case(s) passed successfully.`
        );
    }

    if (failed === 0 && notExecuted === 0) {
        recommendations.push(
            "All test cases passed. Continue regression testing."
        );
    }
}

recommendationElement.innerHTML = `
    <ul class="qa-recommendation-list">
        ${recommendations.map(item => `<li>${item}</li>`).join("")}
    </ul>
`;


}



// ADD NEW BUG REPORT
function addBugReport() {

    const id = document.getElementById("bugId").value.trim();
    const title = document.getElementById("bugTitle").value.trim();
    const description = document.getElementById("bugDescription").value.trim();
    const steps = document.getElementById("bugSteps").value.trim();
    const severity = document.getElementById("bugSeverity").value;
    const status = document.getElementById("bugStatus").value;

    if (!id || !title || !description || !steps || !severity) {
        showPopup("Please fill all bug report details.", "validation");
        return;
    }

    let bugs = JSON.parse(
        localStorage.getItem("anushaBugReports") || "[]"
    );

    const duplicate = bugs.some(
        bug => bug.id.toLowerCase() === id.toLowerCase()
    );

    if (duplicate) {
        showPopup("This Bug ID already exists.", "validation");
        return;
    }

    const newBug = {
        id: id,
        title: title,
        description: description,
        steps: steps,
        severity: severity,
        status: status
    };

    bugs.push(newBug);

    localStorage.setItem(
        "anushaBugReports",
        JSON.stringify(bugs)
    );

    document.getElementById("bugId").value = "";
    document.getElementById("bugTitle").value = "";
    document.getElementById("bugDescription").value = "";
    document.getElementById("bugSteps").value = "";
    document.getElementById("bugSeverity").value = "";
    document.getElementById("bugStatus").value = "Open";

    displayBugReports();

    showPopup("Bug Report saved successfully!", "success");
}
// DISPLAY BUG REPORTS
function displayBugReports() {

    const list = document.getElementById("bugReportList");

    const bugs = JSON.parse(
        localStorage.getItem("anushaBugReports") || "[]"
    );

    list.replaceChildren();

    if (bugs.length === 0) {
        list.textContent = "No bug reports added yet.";
        return;
    }

    bugs.forEach(bug => {

        const card = document.createElement("div");
        card.className = "dashboard-section";

        const heading = document.createElement("h4");
        heading.textContent = bug.id + " - " + bug.title;

        const description = document.createElement("p");
        description.textContent = "Description: " + bug.description;

        const steps = document.createElement("p");
        steps.textContent = "Steps to Reproduce: " + bug.steps;

        const severity = document.createElement("p");
        severity.textContent = "Severity: " + bug.severity;

        const status = document.createElement("p");
        status.textContent = "Status: " + bug.status;

        const deleteButton = document.createElement("button");

deleteButton.textContent = "Delete";
deleteButton.style.background = "#dc3545";
deleteButton.style.marginTop = "12px";

deleteButton.onclick = function () {
    deleteBugReport(bug.id);
};

card.append(
    heading,
    description,
    steps,
    severity,
    status,
    deleteButton
);

list.appendChild(card);

        list.appendChild(card);
    });
}
// 9. BACK TO DASHBOARD
// BACK TO DASHBOARD


function backToDashboard() {
    document.getElementById("testCaseModule").style.display = "none";
    document.getElementById("bugReportModule").style.display = "none";
    document.getElementById("testExecutionModule").style.display = "none";
    document.getElementById("reportsModule").style.display = "none";

    displayReports();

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


if (localStorage.getItem("isLoggedIn") === "true") {
    document.querySelector(".container").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
} else {
    document.querySelector(".container").style.display = "block";
    document.getElementById("dashboard").style.display = "none";
}
//localStorage.removeItem("isLoggedIn");
//displayReports();
// DELETE BUG REPORT - CONFIRMATION
function deleteBugReport(bugId) {

    pendingDeleteBugId = bugId;

    document.getElementById("popupTitle").textContent = "Confirm Delete";
    document.getElementById("popupTitle").style.color = "#E67E22";

    document.getElementById("popupMessage").textContent =
        "Are you sure you want to delete this bug report?";

    document.getElementById("popupActions").innerHTML = `
        <button type="button" onclick="confirmDeleteBugReport()">
            Yes, Delete
        </button>

        <button type="button" onclick="cancelDeleteBugReport()">
            Cancel
        </button>
    `;

    document.getElementById("customPopup").style.display = "flex";
}


// CONFIRM BUG DELETION
function confirmDeleteBugReport() {

    let bugs = JSON.parse(
        localStorage.getItem("anushaBugReports") || "[]"
    );

    bugs = bugs.filter(
        bug => bug.id !== pendingDeleteBugId
    );

    localStorage.setItem(
        "anushaBugReports",
        JSON.stringify(bugs)
    );

    pendingDeleteBugId = null;

    displayBugReports();

    document.getElementById("popupTitle").textContent = "Deleted!";
    document.getElementById("popupTitle").style.color = "#4CAF50";

    document.getElementById("popupMessage").textContent =
        "Bug Report deleted successfully!";

    document.getElementById("popupActions").innerHTML =
        '<button type="button" onclick="closePopup()">OK</button>';
}


// CANCEL BUG DELETION
function cancelDeleteBugReport() {

    pendingDeleteBugId = null;
    closePopup();
}

displayReports();

function downloadPDFReport() {
    const reportsModule = document.getElementById("reportsModule");

    if (!reportsModule) {
        alert("Reports module not found.");
        return;
    }

    window.print();
}