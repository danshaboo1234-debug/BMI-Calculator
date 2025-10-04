
// Function to calculate BMI
let CalculateBmi = () => {
  // Get input values from user
  let Height = document.querySelector("#height").value.trim();
  let Weight = document.querySelector("#weigth").value.trim();

  // Check if inputs are empty
  if (Height === "" || Weight === "") {
    alert("Please Enter Your Height And Weight");
    return; // stop function if inputs are empty
  }

  // Convert height from cm to meters
  let HeightInMeters = Height / 100;

  // ✅ Problem in your code:
  // You wrote: (Weight /(HeightInMeters).toFixed);
  // - `toFixed` is a function, not a property
  // - It should be used like: value.toFixed(2)
  // Correct way:
  let BMI = (Weight / (HeightInMeters * HeightInMeters)).toFixed(2);

  // Variable to store BMI category
  let Category = "";

  // Conditions for BMI categories
  if (BMI < 18.5) {
    Category = "Underweight";
  } else if (BMI < 24.9) {
    Category = "Normal Weight";
  } else {
    Category = "Obese";
  }

  // Show result in HTML
  document.querySelector(".result").innerHTML = `Your BMI is ${BMI} (${Category})`;
}
