import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { shopItems } from "../data/shoppingData";

export default function Index() {
  const [text, setText] = useState("Add");
  const [items, setItems] = useState(shopItems);
  const [addedVarient, setAddedVarient] = useState(null);

  const func = (varient) => (
    <View>
      <Text>
        Item: {varient.specs} Quantity: {varient.quantity} Price:{varient.price}
      </Text>
      <Pressable
        style={styles.button}
        onPress={() => setAddedVarient(varient.id)}
      >
        <Text>{addedVarient === varient.id ? "Added" : "Add"}</Text>
      </Pressable>
    </View>
  );

  const renderItem = ({ item: category }) => (
    <View>
      <Text>{category.category}</Text>
      {category.varients.map(func)}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={shopItems}
        renderItem={renderItem}
        keyExtractor={(shopItems) => shopItems.id}
      ></FlatList>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    backgroundColor: "orange",
    borderRadius: 10,
    padding: 15,
  },
});
