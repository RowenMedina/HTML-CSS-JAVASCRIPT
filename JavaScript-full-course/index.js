  const roll = document.getElementById("roll");

  const label = document.getElementById("myLabel");

  const min = 1;

  const max = 6;

  let randomnumbers;

  roll.onclick = function() {
   label.textContent   = Math.floor(Math.random() * max) + min;
 
    
    
                                    
  

   }


    /////// if else statement or Check property

    const myInput = document.getElementById("myInput");

    const myButton = document.getElementById("myButton");

    const result = document.getElementById("result");



     let number; 

                   

      
     myButton.onclick = function () {
            number = myInput.value;
     number = Number(number);
         if (number >= 100) {
         result.textContent = "Matanda kana";
       
          }  else if (number >= 18) {
         result.textContent = "Pwede ka Dito";
       
        }
          else  {
       
           result.textContent = "Dapat 18 pataas ka";
               
                                
              
               }   

          }
     

      const subscribe  = document.getElementById("checkbox");
       const visa  = document.getElementById("VisaBtn");
        const MasterPaypal  = document.getElementById("MasterBtn");
         const PayPal  = document.getElementById("PayPalBtn");
          const Mysubmit  = document.getElementById("Mysubmit");
           const  subresult   = document.getElementById("subresult");
                const  paymentresult  = document.getElementById("paymentresult");
               
                    
               
             
             Mysubmit.onclick = function () {
                  if (subscribe.checked) {
                    subresult.textContent = "You Are Subscribe";
                  } 
             else {
                  subresult.textContent = "You Are Not Subscribe";
             }
               
             if (visa.checked) {
                  paymentresult.textContent = "You Are Paying With Visa";
             }
              
             else if(MasterPaypal.checked) {
                   paymentresult.textContent = "You Are Paying With MasterPaypal ";
             }
               else if (PayPal.checked) {
       paymentresult.textContent = "You Are Paying With PayPal "; 
               }
           else {
               paymentresult.textContent = "You Must Click a payment type "; 
           }
              }
              
              ///// ternary operator 



              let time = 12;

              let now = time >=1 ? "Matulog kana" : "1 Hour pa sigeh";

              console.log(now);

       
                
      





   
 

                  

      
       




      
                  
                  
              
                

              
            

      

