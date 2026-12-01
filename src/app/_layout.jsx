import { Stack } from "expo-router";
import { useState } from "react";
import { ShoppingContext } from "../context/ShoppingContext";
import { products } from "../data/shoppingData";
import { users } from "../data/userData";

export default function RootLayout() {
  const [activeUserId, setActiveUserId] = useState(1);
  const [userList, setUserList] = useState(users);
  const [productsList, setProductsList] = useState(products);
  return (
    <ShoppingContext.Provider
      value={{
        activeUserId,
        setActiveUserId,
        userList,
        setUserList,
        productsList,
        setProductsList,
      }}
    >
      <Stack />
    </ShoppingContext.Provider>
  );
}
