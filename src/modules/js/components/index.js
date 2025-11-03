/**
 * The main script file of the application.
 *
 * @author Johan Leitet <johan.leitet@lnu.se>
 * @author Mats Loock <mats.loock@lnu.se>
 * @author Malin Westring <mawe1337@protonmail.com>
 * @version 2.1.2
 */

import "./bart-board/index.js";

// TODO: Use this file to experiment with the bart-board.

// Clear the first board when it is filled.
document.querySelector("#bb1").addEventListener("filled", (event) => {
  event.target.clear();
});

// You can add a bart board using JS if you want to.
const bb2 = document.createElement("bart-board");
document.body.append(bb2);
