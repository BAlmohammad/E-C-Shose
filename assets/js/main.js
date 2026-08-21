/*

let allBox = document.querySelector('div div.allBox');
let bought = document.querySelector('.bought');
let divCart = document.querySelector('.divCart');
let search = document.querySelector('input.input');
let dataList = document.getElementById('datalist')
let price = document.querySelector('div.buy span');

let totalPrice = 0 ;
let d = 0 ;
price.innerText = ` ${Number(totalPrice.toFixed(2))}$`

bought.addEventListener('click',()=>{
   divCart.classList.add('dis');
})
divCart.onclick = ()=>{
    divCart.classList.remove('dis');
}

for(let i = 0 ;i<products.length; i++){
         d = products[i].price-(products[i].price*(products[i].discount/100))  
    allBox.innerHTML +=`<div class="boxes">
    <div class='note'>${products[i].discount}% OFF</div>
    <img src='./assets/img/p${i+1}.png'></img>
    <p class="title">${products[i].title}</p>
    <div class="price"><span class='span1'>$${d}</span><span class="span2">$${products[i].price.toFixed(2)}</span></div>
<div class ='addCart'> Add To Cart </div>
    </div>`
    
  
}




let count = document.querySelectorAll('div.price .span2');
let note = document.querySelectorAll('div.boxes .note');
let divBoxes = document.querySelectorAll('div.boxes')

for(let i = 0 ; i<count.length ; i++){
    if(products[i].discount !== 0){
        note[i].style.display = 'block' ;
    }else{
    count[i].style.opacity = '0' ;
    }
    dataList.innerHTML += `<option>${products[i].title}<option/>`
    divBoxes[i].onClick = function(){
         console.log(totalPrice)
    }
}
   


search.addEventListener('input',e=>{
    console.log(e.target.value);
    const value = e.target.value ;
    for(let i =0 ; i < products.length ; i++){
      if( products[i].title.includes(value)){
        divBoxes[i].style.display = 'block';
      }else{
        divBoxes[i].style.display = 'none' ;
      }
      
    }
   
})
    



*/
let x = "bashar alm";
let y = x.split("") ;
console.log(x) ;
console.log(y) ;

console.log(y.join("")) ;

console.log(x.startsWith("b"))
console.log(x.endsWith("m"))
console.log(x.includes(y[2]))





let z = "bashar" ;
let f = z.includes("a") ;
console.log(f) 
console.log(f) 
console.log(z)