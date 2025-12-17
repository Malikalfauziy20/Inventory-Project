document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("messageText").value.trim();
    
    
    if (name === "" || email === "" || phone === "" || message === "") {
    alert("All fields are required!");
    return;
    }
    
    
    if (isNaN(phone)) {
    alert("Phone number must be numeric");
    return;
    }
    
    
    document.getElementById("welcome").innerText = "Hi, " + name;
    
    
    document.getElementById("result").innerHTML = `
    <h3>Submitted Data</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Message:</strong> ${message}</p>
    `;
    
    
    document.getElementById("contactForm").reset();
    });