import Address from "@/components/address";
import OrderSummary from "@/components/order-summary";
import OrderItems from "@/components/order/orderItems";
import PaymentMethod from "@/components/payment-method";
import { AntDesign } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FC, useState } from "react";
import {
  KeyboardAvoidingView,
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface DeliveryAddress {
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  postcode: string;
  note: string;
}

interface PaymentMethod {
  label: string;
  lastNumber: number;
  cardHolder: string;
  cardNumber: string;
  expiryDate: string;
  securityCode: string;
}

const Cart: FC = () => {
  const router = useRouter();

  // Controls whether the form ("Cancel") or summary card ("Change") is displayed
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [isEditingPayment, setIsEditingPayment] = useState(false);

  const [address, setAddress] = useState<DeliveryAddress>({
    label: "Home",
    fullName: "Alex Morgan",
    phone: "+44 7700 900123",
    street: "14 Blossom Street",
    city: "London",
    postcode: "E1 6PL",
    note: "Leave with concierge",
  });

  const [card, setCard] = useState<PaymentMethod>({
    label: "Visa",
    lastNumber: 4242,
    cardHolder: "Alex Morgan",
    cardNumber: "4242 4242 4242 4242",
    expiryDate: "08/26",
    securityCode: "457",
  });
  const isEditingAny = isEditingAddress || isEditingPayment;

  const toggleAddressForm = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsEditingAddress((prev) => !prev);
  };

  const togglePaymentForm = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsEditingPayment((prev) => !prev);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FBF9F5]" edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        {/* Header Row: Left Button | Centered Title | Right Balancer */}
        <View className="px-5 pt-2 pb-3 flex-row items-center justify-between">
          <Pressable
            onPress={() => router.back()}
            hitSlop={8}
            className="w-9 h-9 rounded-full bg-white border border-[#EFECE6] items-center justify-center shadow-xs active:opacity-80"
          >
            <AntDesign name="left" size={15} color="#1E1E1E" />
          </Pressable>

          <Text
            style={{ fontFamily: "serif" }}
            className="text-xl font-bold text-[#1E1E1E]"
          >
            Checkout
          </Text>

          <View className="w-9 h-9" />
        </View>

        <ScrollView
          className="flex-1 px-5 pt-3"
          contentContainerStyle={{ paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Conditional View: Expanded Form vs. Compact Address Summary */}
          <Address
            address={address}
            setAddress={setAddress}
            isEditingAddress={isEditingAddress}
            toggleAddressForm={toggleAddressForm}
          />

          {/* order details */}
          <OrderItems />

          {/* payment method */}
          <PaymentMethod
            card={card}
            isEditingPaymentMethod={isEditingPayment}
            setPayment={setCard}
            togglePaymentForm={togglePaymentForm}
          />

          {/* order summary */}
          <OrderSummary/>
        </ScrollView>

        {/* Bottom Sticky Action Footer */}
        <View className="px-5 pt-3 pb-4 bg-[#FBF9F5] border-t border-[#EFECE6]">
          <Pressable
            onPress={() => {
              if (isEditingAny) {
                LayoutAnimation.configureNext(
                  LayoutAnimation.Presets.easeInEaseOut,
                );
                setIsEditingAddress(false);
                setIsEditingPayment(false);
              } else {
                // Proceed to payment
              }
            }}
            className={`w-full py-3.5 rounded-2xl items-center justify-center ${
              isEditingAny ? "bg-[#E2B7A6]" : "bg-[#C45A34]"
            }`}
          >
            <Text className="text-white text-sm font-bold">
              {isEditingAny
                ? "Save your details to continue"
                : "Proceed to payment"}
            </Text>
          </Pressable>

          <Text className="text-[10px] text-neutral-400 text-center mt-2">
            By paying, you agree to the order total and delivery details above.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Cart;