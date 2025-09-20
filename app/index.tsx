import { Text, View } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Link href={"/onboarding"}>
        <Text className="text-2xl font-bold text-black">Hello, sdopjaspod</Text>
        <Text className="text-2xl font-bold text-black">Hello, sdopjaspod</Text>
        <Text className="text-2xl font-bold text-black">Hello, sdopjaspod</Text>
        <Text className="text-2xl font-bold text-black">Hello, sdopjaspod</Text>
      </Link>
    </View>
  );
}
