
let parentDiv = document.querySelector('.parentDiv')
let allproduct = JSON.parse(localStorage.getItem("product"))
let cart = JSON.parse(localStorage.getItem("cartData")) || [] ;
let cartData = localStorage.setItem('cartData',JSON.stringify(cart))
let myCart = document.querySelector('.myCart')
const shoppingDiv = document.querySelector('.shoppingDiv')
const search = document.querySelector('.search')


function showProudcts(productsArray){
parentDiv.innerHTML = productsArray.map(( {id,image ,title ,price ,discount})=>{
const discountPrice = discount ?(price-price*(discount/100)).toFixed(2)
:price;

return `
<div class="cart">
${
   discount>0 ?`<span class="discount">${discount}% OFF</span>`
   :`<span></span>`
}
<div class="image">
<img class="img" src=${image}></img>
</div>
<div class="info">
<p>${title}</p>


<div class="linePrice">
${
discount ? `<span>$${discountPrice}</span> <del> $${price.toFixed(2)}</del>`
:`<span>$${price.toFixed(2)}</span>`
}
</div>
<button class="addCart" onclick='addProduct(${id})'>Add to cart </button>
</div>
</div>


`
}).join("")
}
showProudcts(products)


const addProduct = (id) => {
  
   cart.push({ ...allproduct[id] });
   localStorage.setItem("cartData", JSON.stringify(cart));
   displayCart();
 };


const openCart=()=>{
   
   myCart.style.display ="block"
   shoppingDiv.style.display = "block"
}



const closeCart=()=>{
  myCart.style.display="none"
  shoppingDiv.style.display="none"
  
}

search.addEventListener("keyup",()=>{
   const filterPro = products.filter((element)=>
      element.title.toLowerCase().includes(search.value.toLowerCase())
   )
   showProudcts(filterPro);
})


const displayCart = ()=>{
   let total = 0 , 
   j = 0 ;


   document.querySelector("#total span").innerHTML = `$ ${0}.00`

   if(cart.length == 0){
   document.querySelector('.myProduct').innerHTML="Your cart is empty"
}else{
   document.querySelector(".myProduct").innerHTML =JSON.parse(
      localStorage.getItem("cartData")
   ).map(({image , title , price , discount})=>{
      total = discount > 0 ? total + (price - price * (discount/100))
      : total + price
      document.querySelector("#total span").innerHTML = `$ ${total}` ;
      
      return `<div class = "cartItem">
      <div class=""imgCart>
      <img class="img-cart" src=${image}>
      </div>
      <p style= font-size:12px>${title}</p>
      <h2 style= font-size:15px>
      $ ${(price - price * (discount/100)).toFixed(2)}
      </h2>
      <i class="fa-regular fa-trash-can" style='color:red' onclick ='delElement(${j++})'></i>
      </div>
      `
   
   }).join("")
}
}

const delElement = (i)=>{
   cart.splice(i , 1) ;
   localStorage.setItem("cartData" , JSON.stringify(cart)) ;
   displayCart() ;
}
displayCart()

