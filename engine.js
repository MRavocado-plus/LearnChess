function board_score(board) {
  let total = 0; 
  for (let square = 0; square < 64; square++) {
    const piece = board[square];
    if (piece === 0) continue;
    const kind = Math.abs(piece);     
    if (piece > 0) {
      total += piece_value[kind] + position_score[kind][square];
    } else {
      total -= piece_value[kind] + position_score[kind][63 - square];
    }
  }
  return total;
}

function count_material(board, color) {
  let total = 0; 
  for (const piece of board) {
    if (piece !== 0 && Math.sign(piece) === color) total += piece_value[Math.abs(piece)];
  }
  return total;
}

const mate_score = 100000; 
let node_count = 0; 
let stop_time = 0;  

function sort_moves(state, moves) { 
  return moves  
    .map(move => {
      let score = 0;
      if (move.captured) {
        score = 10 * piece_value[Math.abs(move.captured)] - piece_value[Math.abs(move.piece)];
      }
      if (move.promo) score += piece_value[move.promo];
      return [score, move];
    })
    .sort((a, b) => b[0] - a[0])
    .map(entry => entry[1]);
  }

function check_time_up() {
  node_count++;
  if (node_count % 2048 === 0 && Date.now() > stop_time) throw 'timeout';
}

function capture_search(state, alpha, beta, color) {
  check_time_up();    

  const am_in_check =in_check(state, color);
  if (!am_in_check) { 
    const standing = color * board_score(state.board);
    if (standing >= beta) return beta;
    if (standing > alpha) alpha = standing;
  }

  const moves = am_in_check
    ? get_moves(state, color)
    : all_moves(state, color).filter(move => move.captured !== 0);

  let has_move = false;
  for (const move of sort_moves(state, moves)) {
    const next = do_move(state, move);
    if (in_check(next, color)) continue;
    has_move = true;
    const score = -capture_search(next, -beta, -alpha, -color);
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }

  if (am_in_check && !has_move) return -mate_score + 1;
  return alpha;
}

function search(state, depth, alpha, beta, color) {
  check_time_up();
  if (depth === 0) return capture_search(state, alpha, beta, color);

  const moves = get_moves(state, color);
  if (moves.length === 0) {
    if (in_check(state, color)) return -mate_score + (6 - depth);
    return 0;
  }

  let best = -Infinity;
  for (const move of sort_moves(state, moves)) {
    const score = -search(do_move(state, move), depth - 1, -beta, -alpha, -color);
    if (score > best) best = score;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

function score_moves(state, color, max_depth, time_ms) {
  node_count = 0;
  stop_time = Date.now() + time_ms;

  const first_moves = sort_moves(state, get_moves(state, color));
  if (first_moves.length === 0) return [];

  let scored = first_moves.map(move => ({ move, score: 0 }));
  let last_good_round = null;

  for (let depth = 1; depth <= max_depth; depth++) {
    const round = [];
    try {
      for (const { move } of scored) {
        const score = -search(do_move(state, move), depth - 1, -Infinity, Infinity, -color);
        round.push({ move, score });
      }
    } catch (error) {
      if (error !== 'timeout') throw error;
      break;
    }
    round.sort((a, b) => b.score - a.score);
    scored = round;
    last_good_round = round;
    if (Date.now() > stop_time) break;
  }

  return last_good_round || scored;
}

const levels = {
  1:  { depth: 1, time: 150,  mistake_chance: 0.45,  top_picks: 8 },
  2:  { depth: 1, time: 200,  mistake_chance: 0.34,  top_picks: 7 },
  3:  { depth: 2, time: 250,  mistake_chance: 0.26,  top_picks: 6 },
  4:  { depth: 2, time: 350,  mistake_chance: 0.19,  top_picks: 5 },
  5:  { depth: 3, time: 500,  mistake_chance: 0.13,  top_picks: 4 },
  6:  { depth: 3, time: 700,  mistake_chance: 0.08,  top_picks: 3 },
  7:  { depth: 4, time: 1000, mistake_chance: 0.045, top_picks: 2 },
  8:  { depth: 4, time: 1400, mistake_chance: 0.02,  top_picks: 2 },
  9:  { depth: 5, time: 2000, mistake_chance: 0,     top_picks: 1 },
  10: { depth: 6, time: 3000, mistake_chance: 0,     top_picks: 1 },
};

function get_level(level) {
  return levels[Math.min(10, Math.max(1, level | 0))];
}

function bot_move(state, color, level, random) {
  random = random || Math.random;
  const settings = get_level(level);

  const ranked = score_moves(state, color, settings.depth, settings.time);
  if (ranked.length === 0) return null;

  const safe = ranked.filter(entry => entry.score > -mate_score + 100);
  const pool = safe.length > 0 ? safe : ranked;

  if (random() < settings.mistake_chance) {
    return pool[(random() * pool.length) | 0].move;
  }

  const how_many = Math.min(settings.top_picks, pool.length);
  return pool[(random() * how_many) | 0].move;
}

function quick_score(state, color) {
  const ranked = score_moves(state, color, 1, 100);
  if (ranked.length === 0) {
    if (in_check(state, color)) return -mate_score;
    return 0;
  }
  return ranked[0].score;
}
function board_score(board) {
  let total = 0; 
  for (let square = 0; square < 64; square++) {
    const piece = board[square];
    if (piece === 0) continue;
    const kind = Math.abs(piece);     
    if (piece > 0) {
      total += piece_value[kind] + position_score[kind][square];
    } else {
      total -= piece_value[kind] + position_score[kind][63 - square];
    }
  }
  return total;
}

function count_material(board, color) {
  let total = 0; 
  for (const piece of board) {
    if (piece !== 0 && Math.sign(piece) === color) total += piece_value[Math.abs(piece)];
  }
  return total;
}

const mate_score = 100000; 
let node_count = 0; 
let stop_time = 0;  

function sort_moves(state, moves) { 
  return moves  
    .map(move => {
      let score = 0;
      if (move.captured) {
        score = 10 * piece_value[Math.abs(move.captured)] - piece_value[Math.abs(move.piece)];
      }
      if (move.promo) score += piece_value[move.promo];
      return [score, move];
    })
    .sort((a, b) => b[0] - a[0])
    .map(entry => entry[1]);
  }

function check_time_up() {
  node_count++;
  if (node_count % 2048 === 0 && Date.now() > stop_time) throw 'timeout';
}

function capture_search(state, alpha, beta, color) {
  check_time_up();    

  const am_in_check =in_check(state, color);
  if (!am_in_check) { 
    const standing = color * board_score(state.board);
    if (standing >= beta) return beta;
    if (standing > alpha) alpha = standing;
  }

  const moves = am_in_check
    ? get_moves(state, color)
    : all_moves(state, color).filter(move => move.captured !== 0);

  let has_move = false;
  for (const move of sort_moves(state, moves)) {
    const next = do_move(state, move);
    if (in_check(next, color)) continue;
    has_move = true;
    const score = -capture_search(next, -beta, -alpha, -color);
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }

  if (am_in_check && !has_move) return -mate_score + 1;
  return alpha;
}

function search(state, depth, alpha, beta, color) {
  check_time_up();
  if (depth === 0) return capture_search(state, alpha, beta, color);

  const moves = get_moves(state, color);
  if (moves.length === 0) {
    if (in_check(state, color)) return -mate_score + (6 - depth);
    return 0;
  }

  let best = -Infinity;
  for (const move of sort_moves(state, moves)) {
    const score = -search(do_move(state, move), depth - 1, -beta, -alpha, -color);
    if (score > best) best = score;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

function score_moves(state, color, max_depth, time_ms) {
  node_count = 0;
  stop_time = Date.now() + time_ms;

  const first_moves = sort_moves(state, get_moves(state, color));
  if (first_moves.length === 0) return [];

  let scored = first_moves.map(move => ({ move, score: 0 }));
  let last_good_round = null;

  for (let depth = 1; depth <= max_depth; depth++) {
    const round = [];
    try {
      for (const { move } of scored) {
        const score = -search(do_move(state, move), depth - 1, -Infinity, Infinity, -color);
        round.push({ move, score });
      }
    } catch (error) {
      if (error !== 'timeout') throw error;
      break;
    }
    round.sort((a, b) => b.score - a.score);
    scored = round;
    last_good_round = round;
    if (Date.now() > stop_time) break;
  }

  return last_good_round || scored;
}

const levels = {
  1:  { depth: 1, time: 150,  mistake_chance: 0.45,  top_picks: 8 },
  2:  { depth: 1, time: 200,  mistake_chance: 0.34,  top_picks: 7 },
  3:  { depth: 2, time: 250,  mistake_chance: 0.26,  top_picks: 6 },
  4:  { depth: 2, time: 350,  mistake_chance: 0.19,  top_picks: 5 },
  5:  { depth: 3, time: 500,  mistake_chance: 0.13,  top_picks: 4 },
  6:  { depth: 3, time: 700,  mistake_chance: 0.08,  top_picks: 3 },
  7:  { depth: 4, time: 1000, mistake_chance: 0.045, top_picks: 2 },
  8:  { depth: 4, time: 1400, mistake_chance: 0.02,  top_picks: 2 },
  9:  { depth: 5, time: 2000, mistake_chance: 0,     top_picks: 1 },
  10: { depth: 6, time: 3000, mistake_chance: 0,     top_picks: 1 },
};

function get_level(level) {
  return levels[Math.min(10, Math.max(1, level | 0))];
}

function bot_move(state, color, level, random) {
  random = random || Math.random;
  const settings = get_level(level);

  const ranked = score_moves(state, color, settings.depth, settings.time);
  if (ranked.length === 0) return null;

  const safe = ranked.filter(entry => entry.score > -mate_score + 100);
  const pool = safe.length > 0 ? safe : ranked;

  if (random() < settings.mistake_chance) {
    return pool[(random() * pool.length) | 0].move;
  }

  const how_many = Math.min(settings.top_picks, pool.length);
  return pool[(random() * how_many) | 0].move;
}

function quick_score(state, color) {
  const ranked = score_moves(state, color, 1, 100);
  if (ranked.length === 0) {
    if (in_check(state, color)) return -mate_score;
    return 0;
  }
  return ranked[0].score;
}
