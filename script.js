
// Generate skill rating dots automatically

document.querySelectorAll(".dots").forEach(function (skill) {

    const level = Number(skill.getAttribute("data-level"));

    for (let i = 1; i <= 5; i++) {

        const dot = document.createElement("span");

        if (i <= level) {
            dot.classList.add("active");
        }

        skill.appendChild(dot);
    }

});


// Print or save resume as PDF

function downloadResume() {
    window.print();
}
