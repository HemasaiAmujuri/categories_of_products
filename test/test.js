async function fetching(){
   const response = await fetch("https://dummyjson.com/products?limit=194");
   const data = await response.json();
   const categories = new Set()

   data.products.forEach((product) => {
      categories.add(product.category)
   });

   console.log(categories)
}


fetching();