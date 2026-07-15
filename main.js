// fetch('https://jsonplaceholder.typicode.com/users')
// .then(Response => Response.json())
// .then(data => data.map(item => console.log(item.name)))


// fetch("https://jsonplaceholder.typicode.com/users/5")
//   .then(response => response.json())
//   .then(user => {
//     document.getElementById("name").textContent = user.name;
//     document.getElementById("email").textContent = user.email;
//     document.getElementById("phone").textContent = user.phone;
//   });

// get data
let a = document.getElementById("Blog");

fetch("https://jsonplaceholder.typicode.com/users")
 .then(response => response.json())
.then (data=>{
  a.innerHTML = data.map(item=>`
    <div class="col-lg-4 col-md-6  col-sm-12 mb-4 my-5 ">
      <div class="card p-3 h-100 shadow">
        <h4>${item.name}</h4>
      <p>${item.id}</p>
      <p>${item.username}</p>
      <p>${item.email}</p>
      <p>${item.address.street},${item.address.city}</p>
      </div>
    </div>
    `).join("");
});