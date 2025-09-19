let boxes = document.querySelectorAll(".box");
let newgamebtn  = document.querySelector(".new-btn");
let resetnewGame = document.querySelector(".reset-game");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");


let turn0= true;
const winpattern= [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]


boxes.forEach((box) => {
    box.addEventListener("click" , () =>{
        console.log("box was clicked !");
        if(turn0){
            box.innerText= "0";
            turn0= false;
        }else{
            box.innerText= "X";
            turn0= true;
        }
        box.disabled = true;
        checkwinner ();
    });
    
});

    const showwinner = (winner)=>{
            msg.innerText = `congratulations the winner is = ${winner}`;
            msgcontainer.classList.remove("hide");
    }

    const checkwinner =()=>{
        for(pattern of winpattern){
        console.log(pattern[0],pattern[1],pattern[2]);
         console.log(boxes[pattern[0]].innerText,
                    boxes[pattern[1]].innerText,
                    boxes[pattern[2]].innerText
                );

                let pos0val = boxes[pattern[0]].innerText;
                let pos1val = boxes[pattern[1]].innerText;
                let pos2val = boxes[pattern[2]].innerText;


                if(pos0val!==""&&pos1val!==""&&pos2val!==""){
                if(pos0val==pos1val&&pos1val==pos2val){
                    console.log("Winner= ", pos0val);
                    showwinner(pos0val);

                }
            }
    }
}

const resetGame = () => {
    boxes.forEach(box => {
        box.innerText = "";
        box.disabled = false;
    });
    turn0= true;
    console.log("Game reset!");
};
// Attach reset button (assumes <button id="reset"> in HTML)
const resetButton = document.querySelector(".reset-game");
if (resetButton) {
    resetButton.addEventListener("click", resetGame);
}

const newGame = () => {
    resetGame();
    console.log("New game started!");
};

if (newgamebtn) {
    newgamebtn.addEventListener("click", newGame);
}