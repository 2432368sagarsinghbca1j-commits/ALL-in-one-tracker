let isLogin = true;
function toggle() {
    isLogin = !isLogin;
    document.getElementById('title').innerText = isLogin ? "Login" : "Sign Up";
    document.getElementById('btnTxt').innerText = isLogin ? "Login" : "Sign Up";
}

function auth() {
    const u = document.getElementById('user').value;
    const p = document.getElementById('pass').value;
    let users = JSON.parse(localStorage.getItem('users')) || [];

    if(isLogin) {
        if(users.find(x => x.u === u && x.p === p)) {
            localStorage.setItem('currentUser', u);
            window.location.href = "ss.html";
        } else { alert("Invalid Credentials"); }
    } else {
        if(users.find(x => x.u === u)) { alert("User exists!"); }
        else {
            users.push({u, p});
            localStorage.setItem('users', JSON.stringify(users));
            alert("Success! Now Login.");
            toggle();
        }
    }
}