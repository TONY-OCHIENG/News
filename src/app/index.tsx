import { ImageBackground } from "expo-image";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient} from 'expo-linear-gradient'
import { router } from "expo-router";
export default function Index() {
  return (
    <ImageBackground
      source={require("@/assets/images/images.jpeg")}
      style={{ flex: 1 }}
    >
      <SafeAreaView className="flex-1 justify-end">
        <LinearGradient
        colors={['transparent','rgba(0,0,0,.9)']}
        style={{
          position: "absolute",
          bottom:0,
          height:'100%',
          width: '100%'
        }}
        />
        <View className="mb-3 w-full items-center px-4">
          <Text className="text-center text-5xl font-bold text-white font-serif">
            Stay informed{"\n"}from day one
          </Text>
          <Text className="mt-3 text-center text-white font-serif">
            Discover the latest news with our{"\n"}seamless onboarding experience
          </Text>
          <TouchableOpacity 
          onPress={() => router.navigate("/home")}
          className="mt-6 w-full items-center rounded-full bg-green-700 p-4">
            <Text className="text-2xl font-extrabold text-white">Get started</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}