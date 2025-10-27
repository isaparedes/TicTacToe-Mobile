import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Button } from "react-native";
export default function Game() {
  const EMPTY_BOARD = Array(9).fill(null);
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState("");
  const [end, setEnd] = useState(false);

  const handleTurn = (index: number) => {
    if (board[index] != null || end) return;

    const newBoard = [...board];
    newBoard[index] = turn;

    if (checkAnswer(newBoard)) {
      setWinner(turn);
      setEnd(true);
    }
    else {
      let full = true; 
      for (let i = 0; i < newBoard.length; i++) {
        if (newBoard[i] === null) {
          full = false; 
          break;               
        }
      }
      if (full) {
        setEnd(true);
      }
    }
    
    setBoard(newBoard);
    setTurn(turn === "X" ? "○" : "X");
  };

  const checkAnswer = (curBoard: Array<string>) => {
    const options = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];

    for (let option of options) {
      const a = option[0];
      const b = option[1];
      const c = option[2];

      if (curBoard[a] && curBoard[a] === curBoard[b] && curBoard[b] === curBoard[c]) {
        return true;
      }
    }
    return false;
  };

  const handleRestart = () => {
    setBoard(EMPTY_BOARD);
    setTurn("X");
    setWinner("");
    setEnd(false);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.text, styles.title]}>Tic Tac Toe Mobile</Text>
      <View style={styles.board}>
        {board.map((value, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => handleTurn(i)}
            style={styles.square}
          >
            <Text 
              style={
                [styles.squareText, value === "X" && styles.cross, value === "○" && styles.circle]
              }>
              {value}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.info}>
        {!end && <Text style={styles.text}>Turno actual: {turn}</Text>}
        {end && (
          <>
            {winner ? (
              <Text style={styles.text}>Ganó el jugador "{winner}"</Text>
            ) : (
              <Text style={styles.text}>Empate</Text>
            )}
            <View>
              <TouchableOpacity style={styles.button} 
                onPress={handleRestart}>
                <Text style={[styles.text, styles.buttonText]}>Reiniciar</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fefefe",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 40,
    color: "#000000ff",
  },
  text: {
    fontSize: 22,
    textAlign: "center",
    color: "#000000ff",
  },
  board: {
    width: 300,
    height: 300,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignContent: "center",
    backgroundColor: "#000000ff"
  },
  square: {
    width: 100,
    height: 100,
    borderWidth: 3,           
    borderColor: "#000000ff",
    backgroundColor: "#ffffffff",
    justifyContent: "center",
    alignItems: "center",
  },
  cross: {
    color: "#ff0000ff"
  },
  circle: {
    color: "#0037dcff"
  },
  squareText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#000000ff",
  },
  info: {
    marginTop: 40,
    height: 120,
    alignItems: "center",
    justifyContent: "space-between",
  },
  button: {
    marginTop: 10,
    backgroundColor: "#000000ff",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: "#ffffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});