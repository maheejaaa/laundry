// Animasi toggle Login ↔ Register
const container = document.querySelector('.container');
const SignUpLink = document.querySelector('.SignUpLink');
const SignInLink = document.querySelector('.SignInLink');

SignUpLink.addEventListener("click", () => {
    container.classList.add("active");
});

SignInLink.addEventListener("click", () => {
    container.classList.remove("active");
});


// LOGIN → MASUK KE index.html
document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "123") {
        window.location.href = "index.html"; // halaman tujuan
    } else {
        alert("Username atau password salah!");
    }
});
