const productList = document.getElementById('product-list');
const pagination = document.getElementById('pagination');
const perpageproduct=5;
let allproduct=[]



const productlist =async ()=>{
    const res = await fetch('https://fakestoreapi.com/products')
    const data = await res.json()
    allproduct =data
    showproduct(1)
    setupproduct ()
}

const showproduct =(product)=>{
       productList.innerHTML = ""
      const start = (product-1)*perpageproduct
      const end = start + perpageproduct
      const perpageitem = allproduct.slice(start,end)
      perpageitem.forEach(item=>{
            const div = document.createElement('div')
            div.innerHTML =`
              <h2>${item.title}</h2>
              <p>${item.price}</p>
              <p>${item.description}</p>
           
            `
          productList.appendChild(div)  
      })
}


const setupproduct = ()=>{
     pagination.innerHTML = ""
     const perpageitems = Math.ceil(allproduct.length/perpageproduct)
     for (let i = 1; i <=perpageitems; i++) {
          const btn = document.createElement('button')
          btn.innerText = i;
          btn.addEventListener('click',()=>showproduct(i))
          pagination.appendChild(btn);
     }
}

productlist()