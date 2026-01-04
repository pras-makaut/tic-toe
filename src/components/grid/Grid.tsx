import React, { useState } from 'react'
import Board from '../board/Board';
import isWinner from '../../helper/checkWinner';
import "./Grid.css"

interface CardProps {
  noOfCards: number; // Or whatever the correct type is
  // ... other props
}

const Grid = ({noOfCards} : CardProps) => {

    const [player,setPlayer] = useState(false); // false --> 0 /// true --> X
    const [board,setBoard] = useState(Array(noOfCards).fill(""));

    const [winner,setWinner] = useState('');


    function play(index : number){

        console.log("move played" , index);

        if(player){
            board[index] = "X";
        }else{
            board[index] = "O";
        }
        const win = isWinner(board,player ? "X" : "O");
        if(win) { 
            setWinner(win);
        }
        setBoard([...board]);
        setPlayer(!player);
    }

    function reset() {
        setBoard(Array(noOfCards).fill(""));
        setWinner('');
        setPlayer(true);
    }

    return (
        <div className="grid-wrapper">
            {
                winner && <>
                    <h1>Winner is player = {winner}</h1>
                    <button className="reset" onClick={reset}>Reset game</button>

                </>
            }

            <h1>Current turn: {player ?  "X" : "O"}</h1>

            <div className='grid'>
                {
                    board.map((value : string,idx : number) => {
                        return <Board gameEnd = {winner ? true : false} onPlay = {play} player={value} key={idx} index={idx}  />;
                    })
                }

            </div>
        </div>
    )
}

export default Grid