console.log("Hello World");
console.log("I Like pizza");


// for the window allet on the top
  /* window.alert("this is an alert")
window.alert("I Like Pizza");*/
              
document.getElementById("myH1").textContent = `Hellow`;

       

  let age =  25;
  let word = "word";

  console.log(age);

  console.log("You are" + age + "Me");
  
   
           

  console.log(typeof age );
    
    document.getElementById("wwe").textContent = word;

       ///////////////////////////////////
 
       let username;

        document.getElementById("submit").onclick = function() {
            username = document.getElementById("MyText").value;
          document.getElementById("myWelcome").textContent = `hello ${username}`
            
                           
                ///////////////////////
              
                 
        }
let Raduis ; 
let circumference ;
const PI = 3.14159;

  

                  document.getElementById("mySubmit").onclick = function () {
                 Raduis = document.getElementById("myText").value;
              Raduis = Number(Raduis);
                  
circumference = 2 *  PI *  Raduis;
    
 
  


   document.getElementById("final").textContent = circumference + "cm";
        
                  }



                  // Number Count // 

                const decrease =  document.getElementById("decreaseBtn");
  const increase = document.getElementById("increaseBtn");
  const reset = document.getElementById("resetBtn");
 const countLabel = document.getElementById("countLabel");
  
  
  

  let point = 0; 

  
   increase.onclick = function () {
       point++;
 
      countLabel.textContent =  point;

       
         
        
   }


     decrease.onclick = function () {
       point--;
        countLabel.textContent = point;

         
     } 

      reset.onclick = function() {
        
          point = 0;

        countLabel.textContent = point;


                  

      }
       




      
                  
                  
              
                

              
            

      

