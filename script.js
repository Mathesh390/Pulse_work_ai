// let a=10;
// let b=20;
// console.log(a+b);
// let sum=(a,b)=>{
//     return a+b;
// }
// console.log(sum(a,b));
// //ananomous  function
// let multiple=function(a,b){
//     console.log(a*b);
// }
// multiple(10,20);

// let array = ["prem","kanish","siva"];
// console.log(array);

// const mypromise = new Promise((resolve,reject)=>{
//     let orderPlaced=false
//     if(orderPlaced){
//         resolve("Order placed successfully");
//     } else {
//         reject("Failed to place order");
//     }
// });
// mypromise.then((message)=>{
//     console.log(message);
// }).catch((error)=>{
//     console.log(error);
// }).finally(()=>{
//     console.log("no orders");
// });



// async function getdata()
// {
//     return "hello world"
// }
// getdata().then((res)=>{
//     console.log(res)
// })

async function getdatas()
{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("delayed time")
        resolve() },2000)
        })
   
}
// getdatas().then((res)=>{
//     console.log(res);
// })

async function display()
{
    console.log("start")
    let a=await getdatas();
    console.log(a);
    console.log("end")
    
}
display()