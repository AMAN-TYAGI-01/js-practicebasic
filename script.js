console.log('hello world')

var name='rahul'
console.log(name)
document.getElementById('demo').innerHTML=name;

for(let i=1; i<=100; i++){
    document.getElementById('demo1').innerHTML+=i + `<br>` ;
}

for (let i=100; i>=1; i--){
    document.getElementById('demo2').innerHTML +=i +`<br>`;
}

for (let i=1;i<=5; i++){
    document.getElementById('demo3').innerHTML+=i+`<br>`+'aman'
 
}

let fruits=['mango','apple','banana']
for (let i=1; i<=5 ;i++){
    document.getElementById('demo4').innerHTML+=fruits+`<br>`
}
for(let fruit of fruits){
    document.getElementById('demo5').innerHTML+=fruit
}

let student={
    name:'aman',
    age:24,
    city:'sehore'
}
document.getElementById('demo6').innerHTML+=student.age;


let student1={
    name:'aman',
    age:24,
    city:'sehore'
}
for (let key in student1){
    document.getElementById('demo7').innerHTML+=key+":"+student1[key]+`<br>`
}