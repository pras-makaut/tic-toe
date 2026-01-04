import React from 'react';
import Icon from '../icon/Icon';
import './Board.css';

interface BoardProps {
  gameEnd: boolean;
  onPlay: (index : number) => void;
  player : string;
  index: number;
}

const Board = ({gameEnd,onPlay,player,index} : BoardProps) => {
  let icon = <Icon name='xxx' />
    if(player == "X") {
        icon = <Icon name={"cross"} />
    } else if(player == "O") {
        icon = <Icon name={"circle"} />
    } 
    return (
        <div className="card" onClick={() => !gameEnd && player=="" && onPlay(index)}>  
            {icon}
        </div>
    )
}

export default Board;