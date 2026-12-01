import { useContext, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ShoppingContext } from "../context/ShoppingContext";

import { Link } from "expo-router";

export default function Index() {
  // const [activeUserId, setActiveUserId] = useState(1);
  // const [userList, setUserList] = useState(users);
  const { activeUserId, setActiveUserId, userList, setUserList, productsList } =
    useContext(ShoppingContext);

  const [quantity, setQuantity] = useState({});
  const activeUser = userList.find((user) => user.id === activeUserId);

  const addToCart = (varientId) => {
    const selectedQuantity = quantity[varientId] ?? 1;

    setUserList((prev) =>
      prev.map((user) => {
        if (user.id !== activeUserId) {
          return user;
        }

        const updatedCart = [...user.cart];

        const index = updatedCart.findIndex(
          (item) => item.varientId === varientId,
        );

        const existingQuantity = index !== -1 ? updatedCart[index].quantity : 0;
        const sumTotal = existingQuantity + selectedQuantity;

        const product = productsList.find((product) =>
          product.varients.some((varient) => varient.id === varientId),
        );
        const varient = product.varients.find(
          (varient) => varient.id === varientId,
        );

        if (sumTotal > varient.stock) {
          return user;
        }

        if (index !== -1) {
          updatedCart[index] = {
            ...updatedCart[index],
            quantity: sumTotal,
          };
        } else {
          updatedCart.push({
            varientId,
            quantity: selectedQuantity,
          });
        }

        return {
          ...user,
          cart: updatedCart,
        };
      }),
    );
  };

  const func = (product) => (
    <View key={product.id}>
      <Text style={styles.productName}>{product.name}</Text>
      <ScrollView
        horizontal
        style={{
          flexDirection: "row",
          gap: 16,
          marginBottom: 16,
        }}
      >
        {product.varients.map((varient) => (
          <View key={varient.id} style={{ alignItems: "center" }}>
            <Image source={varient.image} style={styles.productImage} />
            <Text style={styles.varientName}>{varient.name}</Text>
            <Text style={styles.varientPrice}>₹{varient.price}</Text>

            <View style={styles.quantityButton}>
              <Text>Select Quantity: </Text>
              <Pressable
                onPress={() =>
                  setQuantity((prev) => ({
                    ...prev,
                    [varient.id]: Math.max(1, (prev[varient.id] ?? 1) - 1),
                  }))
                }
              >
                <Text style={styles.quantityButtonText}> - </Text>
              </Pressable>
              <Text> {quantity[varient.id] ?? 1} </Text>
              <Pressable
                onPress={() =>
                  setQuantity((prev) => ({
                    ...prev,
                    [varient.id]: Math.min(
                      varient.stock,
                      (prev[varient.id] ?? 1) + 1,
                    ),
                  }))
                }
              >
                <Text style={styles.quantityButtonText}> + </Text>
              </Pressable>
            </View>

            <Pressable
              onPress={() => addToCart(varient.id)}
              style={styles.addToCartButton}
            >
              <Text style={{ color: "#f9f4ec" }}>Add to Cart</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <ScrollView style={{ backgroundColor: "#f9f4ec" }}>
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Pressable
            onPress={() =>
              activeUserId === 1 ? setActiveUserId(2) : setActiveUserId(1)
            }
          >
            <Text style={styles.userButton}>
              Active User: {activeUser.name}
            </Text>
          </Pressable>
          <Text
            style={{
              fontStyle: "italic",
              fontWeight: "thin",
              color: "#f9f4ec",
            }}
          >
            ← click to switch users
          </Text>
        </View>

        <Link href="/cart" style={styles.cartButton}>
          {/* <Pressable>
            <Text>Go To Cart</Text>
          </Pressable> */}
          Go To Cart
        </Link>
        {/* Check if we can add styles to the link.  */}
      </View>
      <ScrollView>{productsList.map(func)}</ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 16,
    backgroundColor: "#d5b392",
    padding: 8,
  },

  cartButton: {
    fontSize: 16,
    fontWeight: "bold",
    padding: 4,
    marginRight: 8,
    backgroundColor: "#f9f4ec",
    borderRadius: 8,
  },

  userButton: {
    fontSize: 16,
    fontWeight: "bold",
    padding: 4,
    marginLeft: 8,
    backgroundColor: "#f9f4ec",
    borderRadius: 8,
  },

  productName: {
    justifyContent: "center",
    alignItems: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 8,
    marginBottom: 8,
    flexDirection: "row",
  },

  productImage: {
    width: 200,
    height: 200,
    marginLeft: 8,
    marginRight: 8,
  },
  varientName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  varientPrice: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "bold",
  },
  quantityButton: {
    flexDirection: "row",
  },
  quantityButtonText: {
    backgroundColor: "lightgray",
  },
  addToCartButton: {
    backgroundColor: "#8c6343",
    padding: 8,
    marginTop: 8,
    marginBottom: 16,
    width: 100,
    alignItems: "center",
    borderRadius: 8,
  },
});
