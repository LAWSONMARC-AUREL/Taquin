import { Text, StyleSheet } from "react-native";
import PropTypes from "prop-types";

export default function Score({ value }) {
  return <Text style={styles.text}>score : {value}</Text>;
}

Score.propTypes = {
  value: PropTypes.number.isRequired,
};

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    marginBottom: 10,
  },
});
