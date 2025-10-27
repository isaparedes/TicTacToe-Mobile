import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTicTacToe } from "./useTicTacToe";

export default function Game() {
  const { board, activePlayer, isFinished, move, restart, winner } = useTicTacToe();

  const handlePress = (index: number) => {
    if (!isFinished && board[index] === "_") {
      move(activePlayer, index);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tic Tac Toe Mobile</Text>

      <View style={styles.board}>
        {board.split("").map((value, i) => (
          <TouchableOpacity
            key={i}
            style={styles.cell}
            onPress={() => handlePress(i)}
          >
            <Text style={styles.cellText}>{value !== "_" ? value : ""}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.info}>
        {!isFinished && <Text style={styles.text}>Turno actual: {activePlayer}</Text>}
        {isFinished && (
          <>
            {winner ? (
              <Text style={styles.text}>Ganó {winner}</Text>
            ) : (
              <Text style={styles.text}>Empate</Text>
            )}
            <TouchableOpacity style={styles.button} onPress={() => restart()}>
              <Text style={styles.buttonText}>Reiniciar</Text>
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
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#000000ff',
  },

  text: {
    fontSize: 22,
    textAlign: 'center',
    color: '#000000ff',
  },

  board: {
    width: 300,
    height: 300,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignContent: 'center',
    backgroundColor: '#000000ff',  
    borderRadius: 8,
    overflow: 'hidden',
  },

  cell: {
    width: 100,
    height: 100,
    borderWidth: 4,           
    borderColor: '#ffffffff',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  cellText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#000',
  },

  info: {
    marginTop: 40,
    height: 120,
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  button: {
    marginTop: 10,
    backgroundColor: '#000',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
