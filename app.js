document.addEventListener('DOMContentLoaded', () => {

 let products = JSON.parse(localStorage.getItem('products')) || [];

 //function that displays the products
 function renderProducts() {
    const productList = document.getElementById('productList');
    productList.innerHTML='';

    products.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        productCard.innerHTML = `
        <img src="${product.image}" alt="Product Image" width="80px" height="80px">
        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.details}</p>
            <p class="price">ugshs.${product.price}</p>
        </div>
        <button class="delete-btn">Delete</button>
        `;

        // delete functionality
        productCard.querySelector('.delete-btn').addEventListener('click', () =>{
            deleteProduct(index);
        });
        productList.appendChild(productCard);
    });

 }

 //add product function
 function addProduct(){
    const imageInput = document.getElementById('pdtimg');
    const name = document.getElementById('pdtname').value.trim();
    const details = document.getElementById('pdtdetails').value.trim();
    const price = document.getElementById('pdtprice').value.trim();


    if(!name || !details || !price || !imageInput.files[0]){
        alert('please fill in all fields and upload image');
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e){
        const newProduct ={
            image: e.target.result, name, details, price 
        };
        
        products.push(newProduct);
        localStorage.setItem('products', JSON.stringify(products));
        renderProducts();
    };

    reader.readAsDataURL(imageInput.files[0]);

    //clears input after adding
    imageInput.value = '';
    document.getElementById('pdtname').value = '';
    document.getElementById('pdtdetails').value = '';
    document.getElementById('pdtprice').value = '';

 }
 //delete product
 function deleteProduct(index) {
    products.splice(index, 1);
    localStorage.setItem('products', JSON.stringify(products));
    renderProducts();
 }

 document.querySelector('button').addEventListener('click', addProduct);

 renderProducts();
//  window.onload = renderProducts;

 });