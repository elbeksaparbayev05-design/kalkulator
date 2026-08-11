

let raqamlar = document.querySelectorAll(".raqam")


let plus = document.getElementById("plus")
let minus = document.getElementById("minus")
let kopaytirish = document.getElementById("kopaytirish")
let bolish = document.getElementById("boluv")


// amallar
let tepadagiYozuv = document.getElementById("javob")
let tozalagich = document.getElementById("c")
let tarixTozalagich = document.getElementById("ce")
let foizAmali = document.getElementById("foiz")
let ildizAmali = document.getElementById("ildiz")

let input = document.getElementById("num2")
input.addEventListener("input", () => {
    let ruxsatEtilgan = /^[0-9+\-*/.%✓]*$/;
    
    if (!ruxsatEtilgan.test(input.value)) {
        input.value = ""
        alert("faqat son yozish mumkin!!!")
        
    }
})



let tenglik = document.getElementById("equality")
tenglik.addEventListener("click",()=>{


    let input = document.getElementById("num2")
    let xisobkitob = input.value

    // console.log(xisobkitob);
    
    if (xisobkitob.includes("+")) {
        
        let ifoda = xisobkitob
        let qism = ifoda.split("+")
        let son1 = Number(qism[0])   // tuzatildi
        let son2 = Number(qism[1])   // tuzatildi
        let natija = son1+son2
        input.value = natija
        // console.log(son1+son2);
        // let input = document.getElementById("num2")
        // input.textContent=son1+son2
        // xisobkitob = son1+son2
    }

    if (xisobkitob.includes("-")) {
        let ifoda = xisobkitob
        let qism = ifoda.split("-")
        let son1 = Number(qism[0])   // tuzatildi
        let son2 = Number(qism[1])   // tuzatildi
        console.log(son1-son2);
        let natija = son1-son2
        input.value = natija
    }
    
    if (xisobkitob.includes("*")) {
        let ifoda = xisobkitob
        let qism = ifoda.split("*")
        let son1 = Number(qism[0])   // tuzatildi
        let son2 = Number(qism[1])   // tuzatildi
        console.log(son1*son2);
        let natija = son1*son2
        input.value = natija
    }
    
    if (xisobkitob.includes("/")) {
        let ifoda = xisobkitob
        let qism = ifoda.split("/")
        let son1 = Number(qism[0])   // tuzatildi
        let son2 = Number(qism[1])   // tuzatildi
        console.log(son1/son2);
        let natija = son1/son2
        input.value = natija
    }

    if (xisobkitob.includes("%")) {
        let ifoda = xisobkitob
        let qism = ifoda.split("%")
        let son1 = Number(qism[0])   // tuzatildi
        // let son2 = Number(qism[1])   // tuzatildi
        // console.log(son1/son2);
        let natija = son1/100
        input.value = natija
    }

    if (xisobkitob.includes("✓")) {
        let ifoda = xisobkitob
        let qism = ifoda.split("✓")
        let son1 = Number(qism[0])   // tuzatildi
        let son2 = Number(qism[1])   // tuzatildi
        console.log(son1/son2);
        if (son2 < 0) {
            input.value = "Bu Manfi son"
            setTimeout(() => {
                input.value = ""
            }, 2000);
        }
        else{
            let natija = Math.sqrt(son2)
            input.value = natija*son1
        }
    }
})

tozalagich.addEventListener("click",()=>{
  let input = document.getElementById("num2")
  input.value = ""  
})
tarixTozalagich.addEventListener("click",()=>{
  let input = document.getElementById("num2")
  input.value = input.value.slice(0,-1)
})


// sonlar eventlari

raqamlar.forEach((son)=>{
    son.addEventListener("click",()=>{
        let input = document.getElementById("num2")  
        input.value += son.value
        // input.value =""
        // input.value +=son.value
    })
})
//  + - * / amallari 


plus.addEventListener("click",()=>{
    let input = document.getElementById("num2")
    input.value += plus.value
})


minus.addEventListener("click",()=>{
    let input = document.getElementById("num2")
    input.value += minus.value
})

kopaytirish.addEventListener("click",()=>{
    let input = document.getElementById("num2")
    input.value += kopaytirish.value
})

bolish.addEventListener("click",()=>{
    let input = document.getElementById("num2")
    input.value += bolish.value
})
foizAmali.addEventListener("click",()=>{
    let input = document.getElementById("num2")
    input.value += foizAmali.value
})
ildizAmali.addEventListener("click",()=>{
    let input = document.getElementById("num2")
    input.value += ildizAmali.value
})