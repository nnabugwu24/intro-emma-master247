import { Text, styleSheet } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-Safe-area-context"

const sections = () => {
  return (
    <SafeAreaView style={{ backgroundColor: "red", flex: 1 }}>
      <Text style={styles.title}> Sections </Text>
      <Link style={{
        color: "yellow"
      }} href={"/Projects"}>Projects page</Link>
    </SafeAreaView>
  );
};



export default sections;

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: 900,
    color: "blue"
  }
})