const API = "/api/users"; // same server

async function register() {
  const data = {
    username: username.value,
    firstname: firstname.value,
    lastname: lastname.value,
    dob: dob.value,
    age: Number(age.value),
    email: email.value,
    phoneno: phoneno.value,
    gender: gender.value,
    address: address.value,
    password: password.value
  };

  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  msg.innerText = result.message || result.error;
}

async function login() {
  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  });

  const result = await res.json();
  if (result.token) {
    localStorage.setItem("token", result.token);
    window.location = "/dashboard.html";
  } else {
    msg.innerText = result.error;
  }
}

async function getUsers() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/`, {
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  const result = await res.json();
  users.innerText = JSON.stringify(result, null, 2);
}

function logout() {
  localStorage.removeItem("token");
  window.location = "/";
}
