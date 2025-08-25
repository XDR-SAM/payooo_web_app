console.log("Hello World");

//login button event listener
document.getElementById("LoginButton").addEventListener("click", function() {
   console.log("Login button clicked");
   
   // Make 2 variables as presaved data
   const mobile = 12345;
   const pin = 123;
   
   // Get input values and convert to number using parseInt
   const enteredMobile = parseInt(document.getElementById("mobileNumber").value);
   const enteredPin = parseInt(document.getElementById("pinNumber").value);
   
   // Compare them
   if (enteredMobile === mobile && enteredPin === pin) {
       console.log("value matched");
       window.location.href = "home.html"; // Redirect to home.html
   } else {
       console.log("not matched");
       alert("Invalid mobile number or pin. Please try again.");
   }
});