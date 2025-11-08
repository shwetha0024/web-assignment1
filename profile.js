

//  Button to display an alert
document.addEventListener('DOMContentLoaded', () => {
    const alertButton = document.getElementById('alertButton');

    alertButton.addEventListener('click', () => {
        // Display an alert with a custom message
        alert("Hello, welcome to my personal web page! Glad you stopped by!");
    });

    //  Change background color on photograph hover
    const profilePic = document.getElementById('profile-pic');
    const originalBackgroundColor = document.body.style.backgroundColor; // Store original color

    // Function to run when the mouse hovers over the image
    profilePic.addEventListener('mouseenter', () => {
        document.body.style.backgroundColor = '#fffacd'; // Light yellow/lemon chiffon
    });

    // Function to run when the mouse leaves the image
    profilePic.addEventListener('mouseleave', () => {
        document.body.style.backgroundColor = '#f4f4f9'; // Revert to the default light grey
    });
});