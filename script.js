function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}
let sciDisplay = document.getElementById("sciDisplay");




function calculateAge() {
    let dob = new Date(document.getElementById("dob").value);
    let today = new Date();

    let age = today.getFullYear() - dob.getFullYear();
    let monthDiff = today.getMonth() - dob.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    document.getElementById("ageResult").innerText =
        "Your Age is: " + age + " years";
}
function playFlames() {
    let name1 = document.getElementById("name1").value.toLowerCase();
    let name2 = document.getElementById("name2").value.toLowerCase();

    let arr1 = name1.split('');
    let arr2 = name2.split('');

    for (let i = 0; i < arr1.length; i++) {
        let index = arr2.indexOf(arr1[i]);
        if (index !== -1) {
            arr1.splice(i, 1);
            arr2.splice(index, 1);
            i--;
        }
    }

    let count = arr1.length + arr2.length;
    let flames = ["Friends", "Love", "Affection", "Marriage", "Enemy", "Siblings"];

    let result = flames[(count - 1) % flames.length];
    document.getElementById("flamesResult").innerText = "Relationship: " + result;
}
