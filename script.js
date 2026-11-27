const cells =document.querySelectorAll(".cell");
const status=document.querySelector(".status");
const restart=document.querySelector(".restart");
const winnerModal=document.querySelector(".modal");
const closeModal=winnerModal.querySelector(".close-modal");

let board =["","","","","","","","",""];
let currentPlayer ="x";
let gameOver =false ;
let winner = null;
const winningCombination=[[0,1,2],[3,4,5],[6,7,8],
                          [0,3,6],[1,4,7],[2,5,8],
                          [0,4,8],[2,4,6]];

function checkWinner (){
    winningCombination.forEach(function (combination){
        if(board[combination[0]] !=="" && board[combination[0]] ===board[combination[1]] && board[combination[1]] === board[combination[2]]){
            winner =board[combination[0]];
            showWinner();
        }
   });
   return winner ;
}

cells.forEach(function (cell, index){
    cell.addEventListener("click", function(){
        if(board[index] ==="" && !gameOver){
            board[index] = currentPlayer ;
            cell.textContent=currentPlayer ;
            winner =checkWinner();
if(winner !==null){
    status.textContent=winner+ " wins";
    gameOver =true;
    
 }
 else if(board.every(function(square){
     return square !=="";
 }))
 {
     status.textContent="It's a draw";
     gameOver =true;
 }
 else {
     currentPlayer = currentPlayer ==="x"?"o":"x";
     status.textContent=currentPlayer+ "'s turn";
        }
       }
    });
});

function showWinner(){
    winnerModal.innerHTML = `
        <div class="modal-content">
            <h2>${winner} Wins! 🎉</h2>
            <p>Congratulations! ${winner} is the winner.</p>
            <button class="close-modal">OK</button>
        </div>
    `;

    winnerModal.style.display = "flex";

    const closeModal = winnerModal.querySelector(".close-modal");

    closeModal.addEventListener("click", function(){
        winnerModal.style.display = "none";
    });
}

restart.addEventListener("click", function(){
     board =["","","","","","","","",""];
     currentPlayer ="x";
     gameOver =false;
     winner =null;
  cells.forEach(function(cell){
      cell.textContent= "";
      
  });
   status.textContent=currentPlayer+ "'s turn";
 });
 
 

 







