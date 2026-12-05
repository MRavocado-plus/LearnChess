const promo_pieces = [5, 4, 3, 2];

function all_moves(state, color) {
  const board = state.board;
  const moves = [];

  for (let square = 0; square < 64; square++) {
    const piece = board[square];
    if (piece === 0 || Math.sign(piece) !== color) continue;

    const kind = Math.abs(piece);
    const col = get_col(square);
    const row = get_row(square); 

    if (kind === 1) {
      const forward = color;
      const start_row = color === 1 ? 1 : 6;
      const last_row = color === 1 ? 7 : 0;
      const next_row = row + forward;

      if (in_board(col, next_row) && board[next_row * 8 + col] === 0) {
        const to = next_row * 8 + col;
        if (next_row === last_row) { 
          for (const promo of promo_pieces) {
            moves.push({ from: square, to, piece, captured: 0, promo, flag: '' });
          }
        } else {
          moves.push({ from: square, to, piece, captured: 0, promo: 0, flag: '' });
        } 
        const two_steps_row = row + 2 * forward;
        if (row === start_row && board[two_steps_row * 8 + col] === 0) {
          moves.push({ from: square, to: two_steps_row * 8 + col, piece, captured: 0, promo: 0, flag: 'double' });
        }
      } 

      for (const d_col of [-1, 1]) {
        const col2 = col + d_col;
        if (!in_board(col2, next_row)) continue;
        const to = next_row * 8 + col2;
        const target = board[to];
        if (target !== 0 && Math.sign(target) === -color) {
          if (next_row === last_row) {
            for (const promo of promo_pieces) {
              moves.push({ from: square, to, piece, captured: target, promo, flag: '' });
            }  
          } else {
            moves.push({ from: square, to, piece, captured: target, promo: 0, flag: '' });
          }
        }
        if (to === state.ep) {
          moves.push({ from: square, to, piece, captured: -color, promo: 0, flag: 'ep' });
        }
      }

    } else if (kind === 2) { 
      for (const [d_col, d_row] of knight_jumps) {
        const col2 = col + d_col;
        const row2 = row + d_row;
        if (!in_board(col2, row2)) continue;
        const target = board[row2 * 8 + col2];
        if (target === 0 || Math.sign(target) === -color) {
          moves.push({ from: square, to: row2 * 8 + col2, piece, captured: target, promo: 0, flag: '' });
        }
      }

    } else if (kind === 3 || kind === 4 || kind === 5) {
      const dirs =
        kind === 3 ? diagonals :
        kind === 4 ? straights :
        diagonals.concat(straights);

      for (const [d_col, d_row] of dirs) {
        let col2 = col + d_col;
        let row2 = row + d_row;
        while (in_board(col2, row2)) {
          const target = board[row2 * 8 + col2];
          if (target === 0) {
            moves.push({ from: square, to: row2 * 8 + col2, piece, captured: 0, promo: 0, flag: '' });
          } else {
            if (Math.sign(target) === -color) {
              moves.push({ from: square, to: row2 * 8 + col2, piece, captured: target, promo: 0, flag: '' });
            }
            break;
          }
          col2 += d_col;
          row2 += d_row;
        }
      }

    } else if (kind === 6) {
      for (const [d_col, d_row] of king_jumps) {
        const col2 = col + d_col;
        const row2 = row + d_row;
        if (!in_board(col2, row2)) continue;
        const target = board[row2 * 8 + col2];
        if (target === 0 || Math.sign(target) === -color) {
          moves.push({ from: square, to: row2 * 8 + col2, piece, captured: target, promo: 0, flag: '' });
        }
      }

      const home_row = color === 1 ? 0 : 7;
      const enemy = -color;
      if (square === home_row * 8 + 4 && !is_attacked(board, square, enemy)) {
        const can_short_castle = color === 1 ? state.castle.white_short : state.castle.black_short;
        const can_long_castle = color === 1 ? state.castle.white_long : state.castle.black_long;

        if (can_short_castle) {
          if (board[home_row * 8 + 5] === 0 && board[home_row * 8 + 6] === 0 &&
              board[home_row * 8 + 7] === color * 4 &&
              !is_attacked(board, home_row * 8 + 5, enemy) &&
              !is_attacked(board, home_row * 8 + 6, enemy)) {
            moves.push({ from: square, to: home_row * 8 + 6, piece, captured: 0, promo: 0, flag: 'castle_short' });
          }
        }
        if (can_long_castle) {   
          if (board[home_row * 8 + 3] === 0 && board[home_row * 8 + 2] === 0 &&
              board[home_row * 8 + 1] === 0 && board[home_row * 8 + 0] === color * 4 &&
              !is_attacked(board, home_row * 8 + 3, enemy) &&
              !is_attacked(board, home_row * 8 + 2, enemy)) {
            moves.push({ from: square, to: home_row * 8 + 2, piece, captured: 0, promo: 0, flag: 'castle_long' });
          }
        }
      }
    }
  }

  return moves;
}
