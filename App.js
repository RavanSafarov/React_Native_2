import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import LikeCounter from './companents/LikeCounter';
import TeamScreen from './companents/TeamScreen';
import ShowHide from './companents/ShowHide';
export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>Task 1:</Text>
      <LikeCounter/>
      <Text>Task 2:</Text>
      <TeamScreen />
      <Text>Task 3:</Text>
      <ShowHide />
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60
  },
});
