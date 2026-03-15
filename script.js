//4 pillar of dom=>
// -selection of an elemet
// -changing HTML
// -changing CSS
// -Event Listener
// var h1=document.querySelector('h1')
// console.log(h1)
// var h=document.querySelector('h1')
// h.innerHTML='vartman sahi hai'
// var h1=document.querySelector('h1')
// // h1.innerHTML='kuch bhi'
// // h1.style.color="red"
// h1.style.backgroundColor="yellow"
// h1.addEventListener('click',function(){
// h1.style.backgroundColor="red"
// h1.innerHTML='nice'
// h1.style.fontSize='100px'
// h1.style.backgroundColor='white'
// })
// var h1=document.querySelectorAll('h1');
// console.log(h1)
// h1[0].innerHTML="kuch bhi"
// h1[1].innerHTML="7 rorre"
// var  box=document.querySelector('#box')
// box.innerHTML="wah bhai"
// box.textContent='<h1>hfuiahkj</h1>'
// var button=document.querySelector('button')
// var  box=document.querySelector('#box')
// button.addEventListener('click',function(){
// box.style.backgroundColor="red"
// box.innerHTML='kuch bhi'
// })
// var num=Math.random()*100
// var num2=Math.floor(num)
// console.log(num2)
//random colour generator=>------
// var btn=document.querySelector('button')
// var box=document.querySelector('#box')
// btn.addEventListener('click',function(){
//   var num2=Math.floor(Math.random()*256)
//    var num3=Math.floor(Math.random()*256)
//   var num4=Math.floor(Math.random()*256)

// box.style.backgroundColor=`rgb(${num2},${num3},${num4})`
// })
//  var arr=[{
//   team:'rcb',
//   primary:'red',
//   secondary:'black'
//  },{
//   team:'MI',
//   primary:'blue',
//   secondary:'green',
//  },{
// team:'kkr',
//   primary:'pink',
//   secondary:'white'
//  },{
// team:'srh',
//   primary:'orange',
//   secondary:'gold'
//  }]
// var btn=document.querySelector('button')
// // var box=document.querySelector('box')
// var h4=document.querySelector('h4')
// btn.addEventListener('click',function(){
//   // var arr=['CSK','RCB','GT','LUCKNOW','PUNJAB']
//  var ran=Math.floor(Math.random()*arr.length)
// var winner=(arr[ran])
// h4.innerHTML=winner.team;
// h4.style.backgroundColor=winner.primary;
// h4.style.color=winner.secondary;
// })

//exploring web Api=>
//setTimeout=>delay
// var btn=document.querySelector('button')
// var h5=document.querySelector('h5')
// btn.addEventListener('click',function(){
//   h5.innerHTML='requested....';
//   h5.style.color='red'
// setTimeout(function(){
// h5.innerHTML='friend';
//   h5.style.color='pink'
// },1000)
// })
// setTimeout(function(){
//   console.log('hello 2') 
// },6000)
// setTimeout(function(){
//   console.log('hello 1')
// },5000)

//setinterval=>controlled loop
// setInterval(function(){
// console.log('hellow')
// },1000)
// var a=0;

// setInterval(function(){
// a++;
// console.log(a);
// },2000)

//getAttribute=>for get an attribute
// var h= document.querySelector('h1')
// var att=h.getAttribute('id')
// console.log(att) 
// setAttribute=>for set an attribute.
// h.setAttribute('id','heroine')

//  var image1=document.querySelector('#image1')
//  var image2=document.querySelector('#image2')
//  var btn=document.querySelector('button')
// btn.addEventListener('click',function(){
//  var IMAGE1=image1.getAttribute('src')
//  var IMAGE2=image2.getAttribute('src')
// image1.setAttribute('src',IMAGE2)
// image2.setAttribute('src',IMAGE1)
// })
//creating an element=>
// var h1=document.createElement('h1')
// h1.innerHTML='hellow from js'
// var body=document.querySelector('body')
// document.body.appendChild(h1)

// var img=document.createElement('img')
// img.setAttribute('src',"https://images.unsplash.com/photo-1769751639837-bc9195bf518e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEyfDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D")
// img.style.height='200px';
// var body=document.createElement('body')
// document.body.appendChild(img)

// var btn=document.querySelector('button');
// var body=document.querySelector('body');
// btn.addEventListener('click',function(){
// var img=document.createElement('img');
// img.setAttribute('src',"https://images.unsplash.com/photo-1769751639837-bc9195bf518e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEyfDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D")
// document.body.appendChild(img);
// })

var box1=document.querySelector('#box1');
box1.addEventListener('mousemove',function(){
console.log("moving");
})

