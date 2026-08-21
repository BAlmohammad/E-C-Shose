
// let parentDiv = document.querySelector('.parentDiv');
// const selectedProduct = document.querySelector('i')
// const shoppingDiv = document.querySelector(".shoppingDiv")
// const myCart = document.querySelector('div.myCart');
// const totalPrice = [] ;

// let cart = JSON.parse(localStorage.getItem('cartData'))||[] ;

// // let newProduct = JSON.parse( localStorage.getItem('product'));
// // newProduct.map((element)=>{
// // let discount = products[element.id].discount ;
// // let title = products[element.id].title ;
// // let price = products[element.id].price ;
// // let newPrice =price- price*discount/100 ;
// // parentDiv.innerHTML += `<div class="cart"> 
// // <span class="discount">${(discount !=0) ? discount +'% OFF' : ""}</span>
// // <img src='${element.image}'>
// // <h5>${title}</h5>
// // <div class="linePrice"><span>$${newPrice}.00</span><span style="text-decoration: line-through; color:#63717D">${(price==newPrice)?"":'$'+price+'.00'}</span> </div>
// // <button class="addCart" id = ${element.id}  onclick="clicked(${id})">Add To Cart</button>

// // </div>`


// // })

// function showProudcts(arrayProudct){
//    parentDiv.innerHTML = arrayProudct
//    .map((image , title , price , id , discount)=>{
//        discount = discount ? (price-price*(discount/100)).toFixed(2)
//       : price;

//    })
// }
// showProudcts(products)

// let buttonAdd = document.querySelectorAll('.addCart');
// const myProduct= document.querySelector('section.myProduct');
// const total = document.querySelector('.totalNav span#total')


//  const clicked= (id)=>{
//    let newtotal  = newProduct[id].price- newProduct[id].price*newProduct[id].discount/100
//       cart.push({...newProduct[id]})
//       console.log(cart)
//       }
     
      
//    myProduct.innerHTML +=
//   ` <div class=container id="">
//   <img src=${newProduct[id].image} style='width:100%'>
//    <span style = '  color:#7C8D8D;'>${newProduct[id].title} </span>
//    <span >${newProduct[id].price- newProduct[id].price*newProduct[id].discount/100 }</span>

//    <span><i  onclick='delElement(${j++})' class="fa-regular fa-trash-can deleteElement" style="color: #E07064; cursor: pointer;"></i>
//    </span>
//   </div>` 

//     total.innerHTML = `Total: <span style="color:#FF5B52">$${newtotal}</span>`
   



// selectedProduct.addEventListener('click',()=>{
//   shoppingDiv.style.display = "block"
//   myCart.style.display='block'
// })

// shoppingDiv.addEventListener('click',()=>{
//    shoppingDiv.style.display= "none"
//    myCart.style.display='none'
// })

// function delElement(a){
//    for(a=0 ;a<=container.length;a++){

//    let container = document.querySelectorAll('.container')
   
//    console.log(container[a])
//    console.log(a)
//    container[a].remove()
//    }
   
// }
"..................................................."

let parentDiv = document.querySelector('.parentDiv')
let cart = JSON.parse(localStorage.getItem('cartData'))||[]
let cartData = localStorage.setItem('cartData',JSON.stringify(cart))
let allProduct = JSON.parse(localStorage.getItem("products"))
let myCart = document.querySelector('.myCart')
const shoppingDiv = document.querySelector('.shoppingDiv')
const search = document.querySelector('.search')
console.log(search)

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


const addProduct = (id)=>{
   
   cart.push({...allProduct[id] });

localStorage.setItem("cartDB", JSON.stringify(cart));
}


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

