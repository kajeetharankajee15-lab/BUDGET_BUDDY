//GLOBAL VARIABLES
//GET SAVED FROM LOCALSTORAGE
let transactions=JSON.parse(localStorage.getItem("data"))||[];

//UPDATE UI FUNCTION
function updateUI(){
    // SELECT THE (<ul id="list") ELEMENT FROM HTML 
    let list=document.getElementById("list");
    
    list.innerHTML="";
    //CREATE CALCUTATION VARIABLE 
    let balance=0;
    let totalIncome=0;
    let totalExpense=0;
    

    //LOOP THROUGHT TRANSACTION
    transactions.forEach((t, index) =>{
      //ADD AMOUNT TO BALANCE
        balance+=t.amount;
        //CHECK IF AMOUNT IS INCOME OR EXPENSE
        if(t.amount>=0){
          //POSITIVE NUMBER=INCOME
          totalIncome+=t.amount;
        }else{
          //NEGATIVE NUMBER=EXPENSE
          //MATH.ABS CONVERT NEGATIVE TO PODITIVE
          totalExpense+=Math.abs(t.amount);
                }
        
       //CREATE LIST ITEMS
       let li=document.createElement("li");
       //ADD HTML INSIDE THE LI ELEMENT
       //IF AMOUNT>0USE INCOME CLASS ELSE EXPENSE CLASS
       li.innerHTML =` 
         <span class="${t.amount>0? 'income': 'expense'}"> 
         ${t.desc}- ${t.amount}
         </span>
                                                     
         <button class="delete" onclick= "deleteTransaction(${index})">&#10060;</button>`; //DELETE BUTTON
      //APPEND THE LI ELEMENT TO THE <ul id="list">
      list.appendChild(li);
});

    //UPDATE TOOLS IN HTML
    //DISPLAY TOTAL income  INELEMENT WITH ID="income"
    document.getElementById("income").innerHTML= totalIncome;
     //DISPLAY TOTAL expense  INELEMENT WITH ID="expense"
    document.getElementById("expense").innerHTML=  totalExpense;
     //DISPLAY TOTAL balance  INELEMENT WITH ID="balance"

   document.getElementById("balance").innerHTML=balance;
   //SAVE TO LOCAL STORAGE
   localStorage.setItem("data",JSON.stringify(transactions));

    //balance alert check
    if(totalExpense>balance){
      alert("warning! balance exceeded ! your rxpense:"+ totalExpense+ "balance:" + balance);
    }
}
  //ADD transaction FUNCTION
  function AddTransaction(){
       let desc=document.getElementById("desc").value;
       let amount= parseInt(document.getElementById("amount").value);


      //CHECK IF DISCRIPTION OR AMOUNT IS EMPTY
      if(!desc||!(amount)){
       return;}
       // ADD NEW OBJECT TO TRANSACTION ARRAY
       transactions.push({desc,amount});
        //CLEAR THE DECSRIPTION BOX
       document.getElementById("desc").value="";
       // CLEAR THE AMOUNT BOX
       document.getElementById("amount").value="";
       


       
   // UPDATE THE UI TO SHOW NEW ITEM AND UPDATE TOTALS     
       updateUI();
  }

  

  
 //DELETE TRANSACTION FUNCTION

  function deleteTransaction(index){
    //REMOVE A ITEM FROM TRANSACTIONARRAY AT THE GIVIN INDEX
    transactions.splice(index,1);
    // UPDATE UI AFTER DELETING
    updateUI();

  }


  updateUI();