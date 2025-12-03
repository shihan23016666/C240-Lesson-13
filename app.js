document.addEventListener("DOMContentLoaded", () => {
    const yearSpan = document.getElementById("year");
    const clickMeBtn = document.getElementById("clickMeBtn");

    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    if (clickMeBtn) {
        clickMeBtn.addEventListener("click", () => {
            alert("JS is connected and working!");
        });
    }
});
