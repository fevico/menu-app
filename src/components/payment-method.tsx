import { Ionicons } from "@expo/vector-icons";
import { Dispatch, FC, SetStateAction } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export interface PaymentMethod {
    label: string;
  cardHolder: string;
  cardNumber: string;
  expiryDate: string;
  securityCode: string;
  lastNumber: number
}

interface Props {
  card: PaymentMethod;
  setPayment: Dispatch<SetStateAction<PaymentMethod>>;
  isEditingPaymentMethod: boolean;
  togglePaymentForm: () => void;
}

const PaymentMethod: FC<Props> = ({
  card,
  setPayment,
  isEditingPaymentMethod,
  togglePaymentForm,
}) => {
  return (
    <View>
      {/* Section Header: Numbered Badge + Title + Change/Cancel Toggle */}
      <View className="flex-row justify-between items-center mb-3.5">
        <View className="flex-row items-center gap-2.5">
          <View className="w-6 h-6 rounded-full bg-[#C45A34] items-center justify-center">
            <Text className="text-white text-xs font-bold">3</Text>
          </View>
          <Text
            style={{ fontFamily: "serif" }}
            className="text-lg font-bold text-[#1E1E1E]"
          >
            Payment Method 
          </Text>
        </View>

        <Pressable onPress={togglePaymentForm} hitSlop={8}>
          <Text className="text-xs font-semibold text-[#C45A34]">
            {isEditingPaymentMethod ? "Cancel" : "Change"}
          </Text>
        </Pressable>
      </View>

      {/* Conditional View: Expanded Form vs. Compact Address Summary */}
      {isEditingPaymentMethod ? (
        <View className="bg-white rounded-3xl p-4 border border-[#EFECE6] shadow-xs">
          {/* Card Subheader */}
          <View className="flex-row items-center gap-3 mb-4">
            <View className="w-10 h-10 rounded-full bg-[#FDF3EE] items-center justify-center">
              <Ionicons name="location-outline" size={18} color="#C45A34" />
            </View>
            <View>
              <Text
                style={{ fontFamily: "serif" }}
                className="text-base font-bold text-[#1E1E1E]"
              >
                Add payment details
              </Text>
              {/* <Text className="text-[11px] text-neutral-400">
                Tell us exactly where to bring your order.
              </Text> */}
            </View>
          </View>

          {/* Row 1: Address Label & Full Name */}
          <View className="flex-row gap-3 mb-3.5">
            <View className="flex-1">
              <Text className="text-[11px] font-bold text-neutral-700 mb-1.5">
                Cardholder Name
              </Text>
              <TextInput
                value={card.cardHolder}
                onChangeText={(text) =>
                  setPayment((prev) => ({ ...prev, cardHolder: text }))
                }
                placeholder="Alex Morgan"
                placeholderTextColor="#9CA3AF"
                className="bg-[#FAF8F5] border border-[#EFECE6] rounded-xl px-3.5 py-2.5 text-xs text-[#1E1E1E]"
              />
            </View>

            <View className="flex-1">
              <Text className="text-[11px] font-bold text-neutral-700 mb-1.5">
                Card Number
              </Text>
              <TextInput
                value={card.cardNumber}
                onChangeText={(text) =>
                  setPayment((prev) => ({ ...prev, cardNumber: text }))
                }
                placeholder="4242 4242 4242 4242"
                placeholderTextColor="#9CA3AF"
                className="bg-[#FAF8F5] border border-[#EFECE6] rounded-xl px-3.5 py-2.5 text-xs text-[#1E1E1E]"
              />
            </View>
          </View>

          {/* Row 4: expiry date & security */}
          <View className="flex-row gap-3 mb-3.5">
            <View className="flex-1">
              <Text className="text-[11px] font-bold text-neutral-700 mb-1.5">
                Expiry date
              </Text>
              <TextInput
                value={card.expiryDate}
                onChangeText={(text) =>
                  setPayment((prev) => ({ ...prev, expiryDate: text }))
                }
                placeholder="Expiry Date"
                placeholderTextColor="#9CA3AF"
                className="bg-[#FAF8F5] border border-[#EFECE6] rounded-xl px-3.5 py-2.5 text-xs text-[#1E1E1E]"
              />
            </View>

            <View className="flex-1">
              <Text className="text-[11px] font-bold text-neutral-700 mb-1.5">
                Security code
              </Text>
              <TextInput
                value={card.securityCode}
                onChangeText={(text) =>
                  setPayment((prev) => ({ ...prev, securityCode: text }))
                }
                placeholder="securityCode"
                placeholderTextColor="#9CA3AF"
                autoCapitalize="characters"
                keyboardType="number-pad"
                className="bg-[#FAF8F5] border border-[#EFECE6] rounded-xl px-3.5 py-2.5 text-xs text-[#1E1E1E]"
              />
            </View>
          </View>
        </View>
      ) : (
        /* Compact Summary Card when "Cancel" is clicked */
        <Pressable
          onPress={togglePaymentForm}
          className="bg-white rounded-2xl p-4 border border-[#EFECE6] flex-row items-center gap-3 shadow-xs"
        >
          <View className="w-10 h-10 rounded-full bg-[#FDF3EE] items-center justify-center">
            <Ionicons name="location-outline" size={18} color="#C45A34" />
          </View>
          <View className="flex-1">
            <View className="flex-row items-center gap-2">
              <Text className="text-sm font-bold text-[#1E1E1E]">
                {card.label || "Payment"}
              </Text>
              <Text className="text-xs text-neutral-400">
                 {card.lastNumber}
              </Text>
            </View>
            <Text className="text-xs text-neutral-500 mt-0.5" numberOfLines={1}>
              {card.cardHolder} • Expires {card.expiryDate}
            </Text>
          </View>
        </Pressable>
      )}
    </View>
  );
};

export default PaymentMethod;