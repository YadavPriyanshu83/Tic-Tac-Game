let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#resetbutton");
let newGame = document.querySelector("#newbutton");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true;

const winPatterns =[
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], 
    [0, 4, 8],
    [2, 4, 6],
];

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if(box.innerText !== "") return; // Prevent overwriting
        
        if(turn0){
            box.innerText = "X";
            box.style.color = "#e74c3c";
            turn0 = false;
        }
        else{
            box.innerText = "O";
            box.style.color = "#3498db";
            turn0 = true;
        }
        box.disabled = true;

        cheakwinner();
    });
});

const disableBoxes = () => {
    for( let box of boxes){
        box.disabled = true;
    }
};
const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
}

const showwinner = (winner) => {
    msg.innerText = `Congratulations, winner is ${winner}` ;
    msgcontainer.classList.remove("hide");
    disableBoxes();
}

const cheakwinner =  () => {
      for (let pattern of winPatterns) {
        
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        
     if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
        if (pos1Val ===  pos2Val  && pos2Val ===  pos3Val) {
            console.log("winner", pos1Val );
            showwinner(pos1Val);
            return;
        }
    }
     }
     
     // Check for draw
     let allFilled = true;
     for(let box of boxes) {
         if(box.innerText === "") {
             allFilled = false;
             break;
         }
     }
     if(allFilled) {
         msg.innerText = "It's a Draw!";
         msgcontainer.classList.remove("hide");
         disableBoxes();
     }
    };

      const resetGame = () => {
        turn0 = true;
        enableBoxes();
        msgcontainer.classList.add("hide");

      }

      newGame.addEventListener("click", resetGame);
      reset.addEventListener("click", resetGame);
     
      




