# Chess bot and reviewer 

A light wieght browser  based chess game that you can play vs a bot with 10 levels difficulties and get a review after your match

## AI use declaration 
Ai was used to know what software is good to design pieces, to know how to start with the engine, know bugs and solve them, project  and idea are mine 

## SOUNDS AND ASSETS USED


sounds were downloaded from open source [website](https://www.myinstants.com/) and without authors like [ryan](https://www.myinstants.com/en/profile/dongchan_ryan/uploaded/) and much more this project would have been incomplete or in a worse state

assets like pieces were created by me as a screen shot and a short lapse video of each piece is listed down below



## Features
1- 10 levels bot difficulty 


2- free post game reviews to learn from your mistakes


3- you can  play the game locally  using a browser


4- completely free!!


5- levy rozman screams when you sacrifice a piece :sob: 



## post-game Review System

The built-in analyzer reviews your moves once the match ends


1- **brilliant:** !! this can lead to a forced win

  
2- **great moves:** ! this increase your position advantage


3- **best Moves:** Star the engine's top choice in  this position

  
4- **mistakes:** X this decreases your   position advantage

  
5- **inaccuracy:** !? you might lose pieces

  
6- **Blunders:** ?? critical mistakes that can lead to a  forced checkmate

  

## Installation

You can play here through this link "will be provided soon"


##  how to Play

1- select difficulty: Level 1 (easy) Level 10 (hard)


2- input Moves: Legal moves only lol


3- get reviewed: yes it supports brilliant moves, great,  mistakes, inaccuracy and blunders !!

## Problems i faced

until now everything  is good and yeah :)


## Creation process

Pawn lapse: [pawn](https://lapse.hackclub.com/timelapse/4odOFy3fC_dd)

<img width="95" height="140" alt="wp" src="https://github.com/user-attachments/assets/a488712e-8498-4cc0-879a-a37835d1ef9a" />


Rook lapse: [rook](https://lapse.hackclub.com/timelapse/c6uJ98ARlYvq)

<img width="130" height="165" alt="wr" src="https://github.com/user-attachments/assets/1158ab96-57ec-47b7-be4a-a895b4c5570b" />


Knight lapse: [knight](https://lapse.hackclub.com/timelapse/dop1w6ucbFBx)

<img width="152" height="216" alt="wk" src="https://github.com/user-attachments/assets/c8783050-2ab2-4ee1-9028-9ce8de0fcfa7" />


Bishop lapse: [bishop](https://lapse.hackclub.com/timelapse/5KPB7eyJJKWq)

<img width="154" height="204" alt="wb" src="https://github.com/user-attachments/assets/68f7e9a5-85b3-4404-ae7d-bc7d3a999856" />


Queen lapse: [queen](https://lapse.hackclub.com/timelapse/xchnnTpfMVzo)

<img width="115" height="230" alt="wq (1)" src="https://github.com/user-attachments/assets/413234e4-9685-417d-998d-acc3fd11a782" />


King lapse: [king](https://lapse.hackclub.com/timelapse/xRji9aRiJ1w4)

<img width="201" height="404" alt="wkg" src="https://github.com/user-attachments/assets/571c7607-721f-4579-93db-978e24102a76" />






# How it works

### Index.html

1- the entire UI and HUD, for example the title and intro

2- you always start as white  " const me = white; "  

3- implemented the buttons and then the functionality of each

4- the overlay of the chess board control and borders with the css 

5- shows the availble moves of your position

### Style.css

1-

2-

### Engine.js

1- assigned the score of each piece and how it should be treated


2- the time of each level has been increased and the mistake percentage has been reduced to make it harder


3- assigned the position of each piece and to be aware of the rules


4- it can calculate up to 8 moves scenario 

### Sounds.js

1- define each term with the sound file

2- make the funciotnality of when to play each move as sacrificing  and illegal moves


### Moves.js

1- the rules of each piece and how it should work for both the human and the pc and illegal moves will siren a warning 


2-

### Reviews.js

1-

2-

### Pieces.js

1- first shows all the pieces in the start  of a new game 

2- defined castling

3- defined knight and king jumps and strafing and the straights 

4- defined each piece with its initial value

5- determined  the value of each piece in every position like a knight in the middle will be more valuable than a trapped bishop 

6- added the assets for every piece

