let cart = [];

function addToCart() {
    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;

    let product = {
        name,
        price
    };

    cart = [...cart, product];

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";

    alert("Product Added!");
}

function showCart() {
    let output = "";

    cart.forEach(item => {

        const { name, price } = item;

        output += `
            <p>
                Product: ${name}<br>
                Price: Rs ${price}
            </p>
            <hr>
        `;
    });

    document.getElementById("result").innerHTML = output;
}