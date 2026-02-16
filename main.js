let title=document.getElementById('title');
let price=document.getElementById('price');
let taxes=document.getElementById('taxes');
let ads=document.getElementById('ads');
let discount=document.getElementById('discount');
let total=document.getElementById('total');
let count=document.getElementById('count');
let category=document.getElementById('category');
let submit=document.getElementById('submit');
let totalPrice=[price,taxes,ads,discount];
let deleteAlll=document.getElementById('delete')
//console.log(title,price,taxes,ads,discount,total,count,category,submit)
let mood='create';
let temp;



//get total
function getTotal(){
   if(price.value!=''){
    let result=(+price.value + +taxes.value + +ads.value)- +discount.value;
    total.innerHTML=result;
    total.style.background='#040'
   }
   else{
    total.innerHTML='';
    total.style.background='#fd3838'
   }
}

for(let i=0;i<totalPrice.length;i++){
    totalPrice[i].addEventListener('keyup',()=>{
        getTotal();
    })
}

//create product
let dataproduct;
if(localStorage.product!=null){
    dataproduct=JSON.parse(localStorage.product)
}
else{
    dataproduct=[];
}
submit.addEventListener('click',()=>{
    let newProduct={
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value

    }
//count
    
    if(mood==='create'){
        if(newProduct.count>1){
            for(let i=0;i<newProduct.count;i++){
                dataproduct.push(newProduct);
            }
        }
        else{
            dataproduct.push(newProduct);
        }
    }else{
        dataproduct[temp]=newProduct;
        mood='create';
        count.style.display='block';
        submit.innerHTML='Create';
        
    }
    
//save localStorage
    localStorage.setItem('product',JSON.stringify(dataproduct));
    clearData();
    showData();

    //console.log(dataproduct);
    //console.log(newProduct)
})
//clear input
function clearData(){
     title.value='';
     price.value='';
     taxes.value='';
     ads.value='';
     discount.value='';
     total.innerHTML='';
     count.value='';
     category.value='';
}



//read
function showData(){
    let table='';
    for(let i=0;i<dataproduct.length;i++){
        table+=`
        <tr>
        <td>${i}</td>
        <td>${dataproduct[i].title}</td>
        <td>${dataproduct[i].price}</td>
        <td>${dataproduct[i].taxes}</td>
        <td>${dataproduct[i].ads}</td>
        <td>${dataproduct[i].discount}</td>
        <td>${dataproduct[i].total}</td>
        <td>${dataproduct[i].category}</td>
        <td><button onclick='updateData(${i})' id="update">update</button></td>
        <td><button onclick='deleteProduct(${i})' id="delete">delete</button></td>

    </tr> 
        
        `;
       
    }
   document.getElementById('tbody').innerHTML=table;
   if(dataproduct.length>0){
    deleteAlll.innerHTML=`Delete All (${dataproduct.length})`
    deleteAlll.classList.remove('hidden');
    deleteAlll.addEventListener('click',()=>{
        deleteAll();
        localStorage.clear();
        showData();

    })

    
}
else{
    deleteAlll.classList.add('hidden');
}

     

}



//delete one product

function deleteProduct(i){
    dataproduct.splice(i,1);
    localStorage.product=JSON.stringify(dataproduct);

    //console.log(i);
}
//delete all
   function deleteAll(){
    dataproduct.splice(0,dataproduct.length);

   }

    
    showData();

//update

function updateData(i){
    //console.log(i);
    title.value=dataproduct[i].title;
    price.value=dataproduct[i].price;
    taxes.value=dataproduct[i].taxes;
    ads.value=dataproduct[i].ads;
    discount.value=dataproduct[i].discount;
    getTotal();
    category.value=dataproduct[i].category;
    count.style.display='none';
    submit.innerHTML='Update';
    mood='update';
    temp=i;
    scrollTo(0,0);
    

}
//search
let searchMood='title';
function getSearchMood(){
    
}
//clean data