let userScore=0;
let compScore=0;

const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#computer-score");
const reset=document.querySelector("#reset");

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

reset.addEventListener("click",()=>
{
    userScore=0;
    compScore=0;
    userScorePara.innerText=userScore;
    compScorePara.innerText=compScore;
    msg.innerText="Play your Move !"

})
const getcompchoice=()=>
{
    const options=["rock","paper","scissors"];
   const randomidx= Math.floor(Math.random() * 3);
   return options[randomidx];
};

const drawgame=()=>
{
    console.log("its a draw ");
    msg.innerText="It's a Draw ! Try Again";
    msg.style.backgroundColor="orange";

};

const showWinner=(userWin , compchoice , userChoice)=>
{
    if(userWin)
    {
        userScore++;
        userScorePara.innerText=userScore;
        console.log("YOU WIN!");
        msg.innerText=`YOU WIN! ${userChoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        console.log("YOU LOSE !")
        msg.innerText=`YOU LOSE ! ${compchoice} beats ${userChoice}`;
        msg.style.backgroundColor="red";
    }

};

const playGame=(userChoice)=>
{
    console.log("userChoice =",userChoice);
    const compchoice=getcompchoice();
    console.log("compChoice =",compchoice);

    if(userChoice===compchoice)
    {
       drawgame();

    }
    else 
    {
        let userWin=true;
        if(userChoice==="rock")
        {
            userWin= compchoice==="paper" ? false:true;
        }
        else if(userChoice==="Paper")
        {
            userWin=compchoice==="scissors" ? false : true;
        }
        else{
            userWin=compchoice==="rock" ? false : true;
        }

        showWinner(userWin,compchoice,userChoice);

    }
};
choices.forEach((choice)=>
{
    choice.addEventListener("click",() =>
    {
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});