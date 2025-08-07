/*Activity

let btn =  document.querySelector("button");

btn.addEventListener("click",function(){
    let h3 = document.querySelector('h3');
    let randomcolor = getRandomColor();
    h3.innerText = randomcolor;

    let div = document.querySelector("div");
    div.style.backgroundColor = randomcolor;

    console.log("Color Updated");
});

function getRandomColor(){
let red = Math.floor(Math.random()*255);
let green = Math.floor(Math.random()*255);
let blue = Math.floor(Math.random()*255);

let color = `rgb(${red}, ${green}, ${blue})`;
return color;

}*/


/*let btn = document.querySelector('button');
let ip = document.querySelector('input');
let ul = document.querySelector('ul');

btn.addEventListener("click",function(){
     //new elemet that we are type in the input are added in the list//
      let item = document.createElement("li");
      item.innerText = ip.value;


      //whem new element in list is create delete button in front of it is created//
      let delBtn = document.createElement('button');
      delBtn.innerText = "delete";
      delBtn.classList.add("delete");
      item.appendChild(delBtn);

      ul.appendChild(item);
      console.log(ip.value);
      //When we again trying to type new element that time input element is empty//
      ip.value = "";
});

//When we try to use delete btn for new added elements its not work for that we using event delegation property We can used that property to its parent element instead of child element//
ul.addEventListener("click",function(event){
    //event target tell us which element is clicked or targeted and nodeName tell us which element is targeted here following logic is written for when we clicked on button only that time item is deleted when we are clicked on item text its not deleted//
    if(event.target.nodeName =="BUTTON"){
        let listItem = event.target.parentElement;
        //element deleted
        listItem.remove();
        console.log("delted");

    }
   
});



//When clicked on delete button item is deleted//

//let delBtns = document.querySelectorAll(".delete");
//for(delBtn of delBtns){
   // delBtn.addEventListener("click",function(){
     //   When delete btn is clicked its parent element is deleted//
      //  let par = this.parentElement;
       // console.log(par);
       // par.remove();
        

   // });
//}*/



/*function getNum(){
    return new Promise ((resolve, reject)=>{
        setTimeout(()=>{
            let num = Math.floor(Math.random()*10)+1;
         console.log(num);
         resolve();
        },1000);
    });
}

async function demo(){
     await getNum();
      await getNum();
      getNum();



}*/

/*h1 = document.querySelector('h1');
function changeColor(color,delay){
    return new Promise ((resolve, reject)=>{
        setTimeout(()=>{
            let num = Math.floor(Math.random()*10)+1;
            if(num > 3){
                reject("Promise rejected");
            }
            h1.style.color = color;
            console.log(`Color changed to ${color}`);
            resolve("Color changed");

        },delay);
    })
}

async function demo() {
    try{
        await changeColor("red",1000);
        await changeColor("orange",1000);
        await changeColor("green",1000);
        await changeColor("blue",1000);
    }

    catch(err){
        console.log("Error caught");
        console.log(err);
    }

    let a=5;
    console.log(a);
    console.log("new no = ",a+3);
    
}*/


/*let url = "https://catfact.ninja/fact";
async function getFact() {
    

    try{
        let res = await fetch(url);
        let data = await res.json();
        console.log(data.fact);

        let res2 = await fetch(url);
        let data2 = await res2.json();
        console.log(data2.fact);


    }
    catch(e){
        console.log("error -",e);
    }
    
}*/

let btn = document.querySelector('button');
let url2 = "https://dog.ceo/api/breeds/image/random";
btn.addEventListener("click",async()=>{
    let link =  await getImage();
   let img = document.querySelector("#result");
   img.setAttribute("src",link);
})




async function getImage(){
    try{
        let res = await axios.get(url2);
        return res.data.message;
    }catch(e){
        console.log("error -",e);
       return "NO Image found";
    }
}





/*btn.addEventListener("click",async()=>{
    let fact = await getFacts();
    console.log(fact);
    let p = document.querySelector("#result");
    p.innerText = fact;
})


let url = "https://catfact.ninja/fact";

async function getFacts(){
    try{
        let res = await axios.get(url);
        return res.data.fact;

    }catch(e){
       return "NO fact found";
    }
}*/


