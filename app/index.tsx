import Calculator from '@/components/Calculator';
import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';


export default function index() {
  return (
    <>
    <Stack.Screen options={{title: 'Calculator',
      headerStyle: {
      backgroundColor: "#7F67F0",
    },
    headerTitleStyle: {
      color: "white",
      fontSize: 22,
      fontWeight: "bold",
    },
    }} />
    <Calculator/>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
