document.addEventListener("DOMContent", function () {

    const latestJobsTable = document.querySelectorAll("table")[3];

    createAddJobButton();

    initializeApplyButtons();

    function initializeApplyButtons() {
        const applyButtons = document.querySelectorAll("input[value='Apply Now']");

        applyButtons.forEach(function (button) {
            button.removeEventListener("click", handleApply);
            button.addEventListener("click", handleApply);
        });
    }

    function handleApply(event) {
        const button = event.target;
        showApplicationForm(button);
    }

    function showApplicationForm(button) {

        const existingForm = button.parentElement.querySelector(".applicationForm");
        if (existingForm) return;

        const formDiv = document.createElement("div");
        formDiv.className = "applicationForm";
        formDiv.style.marginTop = "10px";
        formDiv.style.padding = "10px";
        formDiv.style.border = "1px solid #ccc";
        formDiv.style.backgroundColor = "#f9f9f9";

        formDiv.innerHTML = `
            <input type="text" placeholder="Full Name" class="name" style="width:100%; margin-bottom:5px;"><br>
            <input type="email" placeholder="Email" class="email" style="width:100%; margin-bottom:5px;"><br>
            <input type="tel" placeholder="Phone" class="phone" style="width:100%; margin-bottom:5px;"><br>
            <button class="submitBtn">Submit</button>
        `;

        button.parentElement.appendChild(formDiv);

        formDiv.querySelector(".submitBtn").addEventListener("click", function () {

            const name = formDiv.querySelector(".name").value.trim();
            const email = formDiv.querySelector(".email").value.trim();
            const phone = formDiv.querySelector(".phone").value.trim();

            if (name === "" || email === "" || phone === "") {
                alert("Please fill all details!");
                return;
            }

            const savedCard = document.createElement("div");
            savedCard.style.marginTop = "10px";
            savedCard.style.padding = "10px";
            savedCard.style.border = "1px solid green";
            savedCard.style.backgroundColor = "white";

            savedCard.innerHTML = `
                <b>Application Saved</b><br>
                Name: ${name}<br>
                Email: ${email}<br>
                Phone: ${phone}
            `;

            formDiv.remove();
            button.parentElement.appendChild(savedCard);

            button.disabled = true;
            button.value = "Applied";
        });
    }

    function createAddJobButton() {

        const addRow = document.createElement("tr");
        const addCell = document.createElement("td");

        const addButton = document.createElement("button");
        addButton.innerText = "Add New Job";
        addButton.style.marginBottom = "15px";

        addCell.appendChild(addButton);
        addRow.appendChild(addCell);

        latestJobsTable.prepend(addRow);

        addButton.addEventListener("click", function () {
            showAddJobForm(addRow);
        });
    }

    function showAddJobForm(referenceRow) {

        if (document.querySelector(".addJobForm")) return;

        const formRow = document.createElement("tr");
        const formCell = document.createElement("td");

        const formDiv = document.createElement("div");
        formDiv.className = "addJobForm";
        formDiv.style.padding = "10px";
        formDiv.style.border = "1px solid yellow";
        formDiv.style.backgroundColor = "white";

        formDiv.innerHTML = `
            <input type="text" placeholder="Job Title" class="jobTitle" style="width:100%; margin-bottom:5px;"><br>
            <input type="text" placeholder="Company Name" class="company" style="width:100%; margin-bottom:5px;"><br>
            <input type="text" placeholder="Salary" class="salary" style="width:100%; margin-bottom:5px;"><br>
            <button class="saveJobBtn">Save Job</button>
        `;

        formCell.appendChild(formDiv);
        formRow.appendChild(formCell);

        referenceRow.after(formRow);

        formDiv.querySelector(".saveJobBtn").addEventListener("click", function () {

            const title = formDiv.querySelector(".jobTitle").value.trim();
            const company = formDiv.querySelector(".company").value.trim();
            const salary = formDiv.querySelector(".salary").value.trim();

            if (title === "" || company === "" || salary === "") {
                alert("Please fill all job details!");
                return;
            }

            const newRow = document.createElement("tr");
            const newCell = document.createElement("td");

            newCell.innerHTML = `
                <font size="4"><b>${title}</b></font><br>
                ${company}<br>
                Salary: ${salary}<br><br>
                <input type="button" value="Apply Now">
            `;

            newRow.appendChild(newCell);
            latestJobsTable.appendChild(newRow);

            formRow.remove();

            initializeApplyButtons();
        });
    }

    const searchForm = document.querySelector("form");

searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const keyword = document.querySelector("input[type='text']").value.toLowerCase().trim();
    const location = document.querySelector("select").value.toLowerCase();

    const allRows = document.querySelectorAll("table tr");

    allRows.forEach(function (row) {

        const applyBtn = row.querySelector("input[value='Apply Now']");
        if (!applyBtn) return;   // Skip non-job rows

        const text = row.innerText.toLowerCase();

        const matchesKeyword = keyword === "" || text.includes(keyword);
        const matchesLocation = location === "select location" || text.includes(location);

        row.style.display = (matchesKeyword && matchesLocation) ? "" : "none";
    });
});

});

