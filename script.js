function checkHealth() {
    let height = document.getElementById('height').value;
    let weight = document.getElementById('weight').value;
    let result = document.getElementById('result');

    if (!height || !weight) {
        result.textContent = "Please fill both fields.";
        return;
    }

    // Fake loading animation
    result.textContent = "Calculating...";
    setTimeout(() => {
        result.textContent = "Yeah, go to the gym buddy!";
    }, 1500);
}
