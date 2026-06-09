const openModal =
    document.getElementById("openModal");

const closeModal =
    document.getElementById("closeModal");

const modal =
    document.getElementById("modal");

/* Open Modal */

openModal.addEventListener("click", () => {

    modal.classList.add("show");
});

/* Close Modal */

closeModal.addEventListener("click", () => {

    modal.classList.remove("show");
});

/* Close When Clicking Outside */

window.addEventListener("click", (e) => {

    if(e.target === modal){

        modal.classList.remove("show");
    }
});