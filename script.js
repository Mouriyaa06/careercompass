function startTest() {
    alert("Test Submitted Successfully!");
}
function saveSkills() {

    let skills = [];

    document.querySelectorAll('input[type="checkbox"]:checked')
    .forEach(function(skill) {
        skills.push(skill.value);
    });

    localStorage.setItem("skills", JSON.stringify(skills));

    window.location.href = "results.html";
}
document.getElementById("selectedSkills").innerHTML =
skills.map(skill => "✔️ " + skill).join("<br>");

document.getElementById("career").innerText = career;
document.getElementById("description").innerText = description;