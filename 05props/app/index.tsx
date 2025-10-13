import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, View, Text } from "react-native";


const EditPressable = ({ text }: { text: string }) => {
  const [count, setCount] = useState(0);
  const handlePress = () => {
    setCount((c) => c + 1);
  };

  return (
    <View>
      <Pressable onPress={handlePress} >
          <Text>{text}</Text>  
          <Ionicons name="add-circle" size={24} color="white" />
      </Pressable>  
    </View>
  );
  
}

const Index = () => {
  return (
    <View>
      <EditPressable text="hola"/>
     
    </View>
  );
}

export default Index;
