import { Image } from "expo-image";
import { FC } from "react";
import { Text, View } from "react-native";

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  items: string[];
  total: number;
  status: "In progress" | "Completed";
}

interface Props {}

const OrderItems: FC<Props> = () => {
  return (
    <View className="w-full mt-6">
      {/* Header Row */}
      <View className="flex-row justify-between items-center mb-3.5">
        <View className="flex-row items-center gap-2.5">
          <View className="w-6 h-6 rounded-full bg-[#C45A34] items-center justify-center">
            <Text className="text-white text-xs font-bold">2</Text>
          </View>
          <Text
            style={{ fontFamily: "serif" }}
            className="text-lg font-bold text-[#1E1E1E]"
          >
            Your Order
          </Text>
        </View>

        <Text className="text-xs font-medium text-neutral-500">1 item</Text>
      </View>

      {/* Order Item Card */}
      <View className="w-full bg-white border border-[#EFECE6] rounded-2xl p-3 shadow-xs">
        <View className="flex-row items-center gap-3.5">
          {/* Rounded Image */}
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80",
            }}
            style={{ width: 64, height: 64, borderRadius: 12 }}
            contentFit="cover"
          />

          {/* Product Name & Price Stacked on Y-Axis */}
          <View className="flex-1 justify-center gap-1">
            <Text
              style={{ fontFamily: "serif" }}
              className="text-base font-bold text-[#1E1E1E]"
            >
              Chocolate Fondant
            </Text>
            <Text className="text-sm font-bold text-[#C45A34]">$14.00</Text>
          </View>

          {/* Optional Quantity Badge on the Right */}
          <View className="bg-[#FAF8F5] border border-[#EFECE6] px-2.5 py-1 rounded-lg">
            <Text className="text-xs font-semibold text-neutral-600">x1</Text>
          </View>
        </View>
      </View>
    </View>  
  );
};

export default OrderItems;