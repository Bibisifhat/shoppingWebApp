import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { users } from "../data/userData";

export default function Test() {
  const [activeUserId, setActiveUserId] = useState(1);
  const [userList, setUserList] = useState(users);
  const activeUser = userList.find((user) => user.id === activeUserId);
  return (
    <View>
      <Pressable onPress={() => setActiveUserId(2)}>
        <Text>Selects Bob</Text>
      </Pressable>
      <Pressable onPress={() => setActiveUserId(1)}>
        <Text>Selects Alice</Text>
      </Pressable>
      <Text> {activeUser.name}</Text>
    </View>
  );
}
