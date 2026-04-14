function enterLedger(){
    window.location.href = "main.html";
}

function showSection(id){
    let sections = document.querySelectorAll(".section");

    sections.forEach(sec => {
        sec.classList.remove("active-section");
    });

    document.getElementById(id).classList.add("active-section");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
