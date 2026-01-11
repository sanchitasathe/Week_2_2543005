const axios = require('axios');

const product = { id: 1, name: 'ABC', quantity: 5, price: 5000 };
axios.post("https://jsonplaceholder.typicode.com/posts", product)
.then(response => {
    console.log("Inserted:", response.data);
})
.catch(error => {
    console.log("Insert Error:", error.message);
});

const updatedProduct = { id: 2, name: 'PQR', quantity: 10, price: 9000 };
axios.put("https://jsonplaceholder.typicode.com/posts/101", updatedProduct)
.then(response => {
    console.log("Updated:", response.data);
})
.catch(error => {
    console.log("Update Error:", error.message);
});

axios.delete("https://jsonplaceholder.typicode.com/posts/101")
.then(response => {
    console.log("Deleted:", response.status);
})
.catch(error => {
    console.log("Delete Error:", error.message);
});