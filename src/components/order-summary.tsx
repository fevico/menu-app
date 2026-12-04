import { FC } from "react";
import { Text, View } from "react-native";

interface Props {

}

const OrderSummary: FC<Props> = ({}) => {

  return (
    <View className="">
        <View className="mt-4 bg-white rounded-3xl p-4 border border-[#EFECE6] shadow-xs">
        <Text className="font-bold" style={{fontFamily: "serif"}}>Order Summary</Text>
        </View>
    </View>
  );
};

export default OrderSummary;