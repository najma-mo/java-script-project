function calculateAge() {
  let birthYear = document.getElementById("birthYear").value;
  let result = document.getElementById("result");
  let currentYear = new Date().getFullYear();

  // Validation
  if (birthYear === "") {
    result.textContent = "Please enter your birth year";
    result.style.color = "red";
    return;
  }

  if (birthYear > currentYear) {
    result.textContent = "Invalid year";
    result.style.color = "red";
    return;
  }

  let age = currentYear - birthYear;
  result.textContent = "Your age is: " + age;
  result.style.color = "green";
}