let accounts = JSON.parse(localStorage.getItem("accounts")) || [

{
card:"1111",
name:"Rahul Sharma",
pin:"1234",
balance:50000,
history:[]
},

{
card:"2222",
name:"Ananya Verma",
pin:"4321",
balance:75000,
history:[]
},

{
card:"3333",
name:"Arjun Reddy",
pin:"5678",
balance:120000,
history:[]
}

];

let currentUser = null;

const screen = document.getElementById("screen");


function saveAccounts(){

localStorage.setItem("accounts", JSON.stringify(accounts));

}


/* INSERT CARD */

function insertCard(){

let card = prompt("Enter Card Number (1111 / 2222 / 3333)");

let user = accounts.find(acc => acc.card === card);

if(!user){

alert("Invalid Card");

return;

}

currentUser = user;

cardScreen.style.display="none";

pinScreen.style.display="block";

}


/* KEYPAD */

function press(num){

let input=document.getElementById("pinInput");

if(input.value.length < 4){

input.value += num;

}

}

function clearPin(){

document.getElementById("pinInput").value="";

}


/* LOGIN */

function login(){

let entered=document.getElementById("pinInput").value;

if(entered === currentUser.pin){

pinScreen.style.display="none";

dashboard.style.display="block";

showBalance();

}else{

error.innerText="Incorrect PIN";

}

}


/* LOGOUT */

function logout(){

dashboard.style.display="none";

cardScreen.style.display="block";

currentUser = null;

}


/* BALANCE */

function showBalance(){

screen.innerHTML =

`
<h3>${currentUser.name}</h3>

<h3>Current Balance</h3>

<h2>₹ ${currentUser.balance.toLocaleString('en-IN')}</h2>
`;

}


/* WITHDRAW */

function withdrawUI(){

screen.innerHTML =

`
<h3>Withdraw Money</h3>

<input type="number" id="amount">

<button onclick="withdraw()">Withdraw</button>
`;

}

function withdraw(){

let amt = Number(document.getElementById("amount").value);

if(amt > currentUser.balance){

alert("Insufficient Balance");

return;

}

if(amt > 10000){

alert("⚠ Fraud Detection Warning");

}

currentUser.balance -= amt;

currentUser.history.push({

type:"Withdraw",

amount:amt,

date:new Date().toLocaleString()

});

saveAccounts();

showBalance();

}


/* DEPOSIT */

function depositUI(){

screen.innerHTML =

`
<h3>Deposit Money</h3>

<input type="number" id="amount">

<button onclick="deposit()">Deposit</button>
`;

}

function deposit(){

let amt = Number(document.getElementById("amount").value);

currentUser.balance += amt;

currentUser.history.push({

type:"Deposit",

amount:amt,

date:new Date().toLocaleString()

});

saveAccounts();

showBalance();

}


/* HISTORY */

function showHistory(){

let html="<h3>Transaction History</h3>";

if(currentUser.history.length === 0){

html += "<p>No Transactions</p>";

}else{

html += `
<table>

<tr>
<th>Date</th>
<th>Type</th>
<th>Amount</th>
</tr>
`;

currentUser.history.slice().reverse().forEach(t=>{

html += `
<tr>
<td>${t.date}</td>
<td>${t.type}</td>
<td>₹ ${t.amount.toLocaleString('en-IN')}</td>
</tr>
`;

});

html += "</table>";

}

screen.innerHTML = html;

}


/* GRAPH */

function showGraph(){

screen.innerHTML = `<canvas id="chart"></canvas>`;

let deposits = currentUser.history.filter(t=>t.type==="Deposit").length;

let withdraws = currentUser.history.filter(t=>t.type==="Withdraw").length;

new Chart(document.getElementById("chart"),{

type:"pie",

data:{

labels:["Deposits","Withdrawals"],

datasets:[{

data:[deposits, withdraws]

}]

}

});

}