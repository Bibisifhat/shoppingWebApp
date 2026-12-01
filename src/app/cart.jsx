import { useContext } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { ShoppingContext } from "../context/ShoppingContext";

export default function cart() {
  const { activeUserId, userList, setUserList, productsList, setProductsList } =
    useContext(ShoppingContext);

  const activeUser = userList.find((user) => user.id === activeUserId);

  const cartItem = activeUser.cart.map((cartItem) => {
    const product = productsList.find((product) =>
      product.varients.some((varient) => varient.id === cartItem.varientId),
    );
    const varient = product.varients.find(
      (varient) => varient.id === cartItem.varientId,
    );

    return {
      varientId: varient.id,
      ProductName: product.name,
      VarientName: varient.name,
      Price: varient.price,
      Quantity: cartItem.quantity,
      totalPrice: varient.price * cartItem.quantity,
      varientstock: varient.stock,
      varientImage: varient.image,
    };
  });
  const cartTotal = cartItem.reduce((sum, item) => {
    return sum + item.totalPrice;
  }, 0);

  console.log(cartItem);

  const checkout = () => {
    if (cartItem.some((item) => item.Quantity > item.varientstock)) {
      alert("Some Items in your cart exceeded the available stock.");
      return;
    }
    setProductsList((currentProducts) =>
      currentProducts.map((product) => ({
        ...product,
        varients: product.varients.map((varient) => {
          const item = cartItem.find(
            (cartItem) => cartItem.varientId === varient.id,
          );

          const setCart = (user) =>
            user.id === activeUserId ? { ...user, cart: [] } : user;

          setUserList((users) => users.map((user) => setCart(user)));

          return item
            ? { ...varient, stock: varient.stock - item.Quantity }
            : varient;
        }),
      })),
    );
  };
  console.log(checkout);
  console.log(productsList);

  return (
    <ScrollView style={{ backgroundColor: "#f9f4ec" }}>
      <Text style={styles.title}> Cart - {activeUser.name}</Text>

      <ScrollView horizontal style={styles.cartContainer}>
        {cartItem.map((item) => (
          <View key={item.varientId} style={styles.ImageContainer}>
            <Image source={item.varientImage} style={styles.image} />
            <Text style={styles.itemText}>{item.ProductName}</Text>
            <Text style={styles.itemText}>{item.VarientName}</Text>
            <Text style={styles.itemText}>Price: {item.Price}</Text>
            <Text style={styles.itemText}>Quantity: {item.Quantity}</Text>
            <Text style={styles.itemText}>Total Price: ₹{item.totalPrice}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.checkoutContainer}>
        <Text style={styles.itemText}>Cart Price: ₹{cartTotal}</Text>
        <Pressable onPress={checkout}>
          <Text style={styles.checkoutButton}>Checkout</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = {
  title: {
    fontSize: 24,
    fontWeight: "medium",
    marginBottom: 16,
    textAlign: "center",
    fontStyle: "italic",
  },
  cartContainer: {},
  image: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },
  ImageContainer: {
    marginRight: 16,
    marginLeft: 16,
    alignItems: "center",
  },
  itemText: {
    fontSize: 16,
    marginTop: 4,
    fontWeight: "bold",
  },
  checkoutContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
    marginTop: 16,
    marginBottom: 16,
  },
  checkoutButton: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#f9f4ec",
    padding: 8,
    marginTop: 8,
    backgroundColor: "#8c6343",
    borderRadius: 8,
  },
};
