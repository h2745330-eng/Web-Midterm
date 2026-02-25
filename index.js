function password_check(password){
    if(password.length < 8){
        alert("Password must be at least 8 characters long.");
        return false;
    }
    if(!/[0-9]/.test(password)){
        alert("Password must contain at least one number.");
        return false;
    }
    if(!/[!@#$%^&*(),.?":{}|<>]/.test(password)){
        alert("Password must contain at least one special character.");
        return false;
    }
    return true;
}
function role_check(event){
    event.preventDefault();
    var id = document.getElementById("id").value;
    var role = document.getElementById("role").value;
    var password = document.getElementById("password").value;
    if(!password_check(password)){
        return; 
    }
    if(role === "admin"){
        if(id === "admin123" && password === "@dmin123"){
            alert("Login successful as admin!");
            window.location.href = "admin.html";
        } else {
            alert("Invalid ID for admin.");
        }
    } 
    else if(role === "nurse"){
        if(id === "nurse123" && password === "@nurse123"){
            alert("Login successful as nurse!");
            window.location.href = "nurse.html";
        } else {
            alert("Invalid ID for nurse.");
        }
    } 
    else{
        alert("Login successful as anonymous!");
        window.location.href = "landing.html";
    }
}

function show_pw(){
    var pw_field = document.getElementById("password");
    pw_field.type = (pw_field.type === "password") ? "text" : "password";
}