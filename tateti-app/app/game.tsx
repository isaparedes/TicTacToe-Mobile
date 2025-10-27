import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTicTacToe } from "./useTicTacToe";

export default function Game() {
  const { board, activePlayer, isFinished, move, restart, winner } = useTicTacToe();

  const handlePress = (i: number) => {
    if (!isFinished && activePlayer) {
      move(activePlayer, i);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.text, styles.title]}>Tic Tac Toe Mobile</Text>

      <View style={styles.board}>
        {board.split("").map((value, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => handlePress(i)}
            style={styles.square}
          >
            <Text
              style={[
                styles.squareText,
                value === "X" && styles.cross,
                value === "O" && styles.circle,
              ]}
            >
              {value === "_" ? "" : value}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.info}>
        {!isFinished && <Text style={styles.text}>Turno actual: {activePlayer}</Text>}
        {isFinished && (
          <>
            {winner ? (
              <Text style={styles.text}>Ganó el jugador "{winner}"</Text>
            ) : (
              <Text style={styles.text}>Empate</Text>
            )}
            <TouchableOpacity style={styles.button} onPress={() => restart()}>
              <Text style={[styles.text, styles.buttonText]}>Reiniciar</Text>
            </TouchableOpacity>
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
  }
});