function getbmivalue() {
    let weight = parseFloat(document.getElementById("Weight").value);
    let height = parseFloat(document.getElementById("Height").value);
    let recommendationsDiv = document.getElementById("recommendations");

    recommendationsDiv.style.display = "none";
    recommendationsDiv.innerHTML = "";

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        alert("Please enter valid weight and height values.");
        return;
    }

    let heightInMeters = height * 0.3048;
    let bmi = weight / (heightInMeters * heightInMeters);
    document.getElementById("answer").value = bmi.toFixed(2);

    recommendationsDiv.style.display = "block";

    if (bmi > 25) {
        recommendationsDiv.className = "alert alert-warning";
        recommendationsDiv.innerHTML = `
            <strong>Your BMI is above 25 (Overweight).</strong><br>
            <b>Healthy Foods to Reduce Weight:</b><br>
            - Leafy greens (spinach, kale)<br>
            - Lean proteins (chicken breast, tofu)<br>
            - Whole grains (quinoa, brown rice)<br>
            - Berries and citrus fruits<br>
            - Avoid processed foods and sugary drinks<br>
            <b>Exercise Recommendations:</b><br>
            - Cardio (30 min/day, e.g., running, cycling)<br>
            - Strength training (2–3 times/week)<br>
            - High-Intensity Interval Training (HIIT)<br>
            Consult a nutritionist or doctor for a personalized plan.
        `;
    } else if (bmi < 19) {
        recommendationsDiv.className = "alert alert-info";
        recommendationsDiv.innerHTML = `
            <strong>Your BMI is below 19 (Underweight).</strong><br>
            <b>Healthy Foods to Gain Weight:</b><br>
            - Nuts and nut butters (almonds, peanut butter)<br>
            - Whole grains (oats, whole wheat bread)<br>
            - Healthy fats (avocado, olive oil)<br>
            - Protein-rich foods (eggs, salmon, lentils)<br>
            - Dairy (Greek yogurt, cheese)<br>
            <b>Exercise Recommendations:</b><br>
            - Strength training (3–4 times/week, e.g., weightlifting)<br>
            - Yoga or Pilates for muscle tone<br>
            - Avoid excessive cardio<br>
            Consult a nutritionist or doctor for a personalized plan.
        `;
    } else {
        recommendationsDiv.className = "alert alert-success";
        recommendationsDiv.innerHTML = `
            <strong>Your BMI is in the healthy range (19–25).</strong><br>
            Continue maintaining a balanced diet and regular exercise to stay healthy.
        `;
    }
}
