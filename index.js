let product = [];
let cart = [];

function fetchData() {
    fetch("https://fakestoreapi.com/products")
        .then((e) => e.json())
        .then((a) => {
            product = a;
            displayProducts(product);
        })
        .catch((err) => {
            console.log(err);
        });
}

function displayProducts(data) {
    let cnt = document.querySelector(".cnt");
    let input = "";

    data.map((val) => {
        input += `
      <div class="card" onclick="">
            <img src="${val.image}" alt="">
        <h3 class="title">${val.title}</h3>
        <p class="price">$${val.price}</p>
        <p class="rating">${val.rating.rate}</p>
        <div class="btns">
            <button class="Add-to-Cart">Add to Cart</button>
            <button class="buy-now">Buy now</button>
        </div>
      </div>
    `;
    });

    cnt.innerHTML = input;
}

fetchData();

let search = document.querySelector("#searchBar");
search.addEventListener("input",()=>{
    let value = search.value.toLowerCase();
    let filter = product.filter((product)=>{
        return product.title.toLowerCase().includes(value);        
    })
    displayProducts(filter);
})
