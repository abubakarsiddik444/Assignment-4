// Dashboard numbers
const totalEl = document.querySelectorAll(".card-body p")[0];
const interviewEl = document.querySelectorAll(".card-body p")[1];
const rejectedEl = document.querySelectorAll(".card-body p")[2];

// Tabs
const tabAll = document.getElementById("tab-all");
const tabInterview = document.getElementById("tab-interview");
const tabRejected = document.getElementById("tab-rejected");

// Other elements
const jobCountText = document.getElementById("job-count");
const noJobsBox = document.getElementById("no-jobs-available");

// সব job card select
const jobCards = document.querySelectorAll(".card.bg-base-100.shadow-lg");

// Job data array
let jobs = [];
let activeTab = "all";


// Initialize jobs

jobCards.forEach((card, index) => {

    const statusBtn = card.querySelector(".btn-base-300");

    jobs.push({
        id: index,
        status: "not-applied",
        element: card,
        statusElement: statusBtn
    });

    const interviewBtn = card.querySelector(".text-green-500")?.parentElement;
    const rejectedBtn = card.querySelector(".text-red-500")?.parentElement;
    const deleteBtn = card.querySelector(".fa-trash-can");

    if (interviewBtn) {
        interviewBtn.addEventListener("click", function () {
            changeStatus(index, "interview");
        });
    }

    if (rejectedBtn) {
        rejectedBtn.addEventListener("click", function () {
            changeStatus(index, "rejected");
        });
    }

    if (deleteBtn) {
        deleteBtn.addEventListener("click", function () {
            deleteJob(index);
        });
    }

});


// Change Status

function changeStatus(id, newStatus) {

    const job = jobs.find(j => j.id === id);
    if (!job) return;

    // toggle support
    if (job.status === newStatus) {
        job.status = "not-applied";
    } else {
        job.status = newStatus;
    }

    // ===== Update Status Button Text + Color =====
    if (job.status === "interview") {
        job.statusElement.innerText = "Interview";
        job.statusElement.classList.remove("btn-base-300");
        job.statusElement.classList.remove("bg-red-100", "text-red-600");
        job.statusElement.classList.add("bg-green-100", "text-green-600");
    }
    else if (job.status === "rejected") {
        job.statusElement.innerText = "Rejected";
        job.statusElement.classList.remove("btn-base-300");
        job.statusElement.classList.remove("bg-green-100", "text-green-600");
        job.statusElement.classList.add("bg-red-100", "text-red-600");
    }
    else {
        job.statusElement.innerText = "Not Applied";
        job.statusElement.classList.remove("bg-green-100", "text-green-600", "bg-red-100", "text-red-600");
        job.statusElement.classList.add("btn-base-300");
    }

    updateUI();
}


// Delete Job


function deleteJob(id) {

    const index = jobs.findIndex(j => j.id === id);
    if (index === -1) return;

    jobs[index].element.remove();
    jobs.splice(index, 1);

    updateUI();
}


// Update UI

function updateUI() {

    let total = jobs.length;
    let interview = 0;
    let rejected = 0;
    let visible = 0;

    jobs.forEach(job => {

        if (job.status === "interview") interview++;
        if (job.status === "rejected") rejected++;

        if (activeTab === "all") {
            job.element.style.display = "block";
            visible++;
        }
        else if (activeTab === job.status) {
            job.element.style.display = "block";
            visible++;
        }
        else {
            job.element.style.display = "none";
        }

    });

    totalEl.innerText = total;
    interviewEl.innerText = interview;
    rejectedEl.innerText = rejected;

    jobCountText.innerText = visible + " jobs";

    if (visible === 0) {
        noJobsBox.style.display = "block";
    } else {
        noJobsBox.style.display = "none";
    }

}

// Tab Click Events

tabAll.addEventListener("click", function () {
    activeTab = "all";
    setActive(tabAll);
    updateUI();
});

tabInterview.addEventListener("click", function () {
    activeTab = "interview";
    setActive(tabInterview);
    updateUI();
});

tabRejected.addEventListener("click", function () {
    activeTab = "rejected";
    setActive(tabRejected);
    updateUI();
});


// Active Tab Style

function setActive(activeBtn) {

    [tabAll, tabInterview, tabRejected].forEach(btn => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-base-100");
    });

    activeBtn.classList.remove("btn-base-100");
    activeBtn.classList.add("btn-primary");
}


// first load
updateUI();