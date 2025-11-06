const input= document.querySelector('.Number')
const submit=document.querySelector('.submit')
const start=document.querySelector('.start')
const highlow=document.querySelector('.highlow')
const array=document.querySelector('.array')
let arr=[];
let secretNumber=Math.floor(Math.random()*100)+1;
submit.addEventListener('click',()=>{
    const current=parseInt(input.value);
    if(secretNumber<current){
        highlow.innerText="too high hai bother";
    }
    else if(secretNumber==current){
       highlow.innerText="are moj aagi bhai";
       start.disabled=false;
       submit.disabled=true;
    }
    else{
         highlow.innerText="are jor laga bada number de khana nahi khaya kya";
    }
    arr.push(current);
    array.innerText="your guess are: "+arr.join(', ')
    input.value="";

});
start.addEventListener('click',()=>{
array.innerText="";
highlow.innerText="";
start.disabled=true;
submit.disabled=false;
});