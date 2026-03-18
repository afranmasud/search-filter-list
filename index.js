const searchbox = document.getElementById('search');
const listitems = document.querySelectorAll('#items li');
const noResult  = document.getElementById('no-result');
const count = document.getElementById('count');
 
searchbox.addEventListener('input',()=>{
     const text = searchbox.value.toLowerCase()
     let visiable =0;
     listitems.forEach(item=>{
         if (item.textContent.toLowerCase().includes(text)) {
             item.style .display = ""
             visiable++;
         } else{
            item.style .display = "none" 
         }
     }) 
     count.textContent = `matched: ${visiable}`
     noResult.style.display = visiable===0 ? "block":"none"
     if (text === "") {
        count.textContent = ""
        noResult.style.display = "none"
     }
})