import { Ionicons } from "@expo/vector-icons"
import { router } from "expo-router"
import { useColorScheme } from "nativewind"
import { StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function Discover (){
    const { colorScheme, toggleColorScheme } = useColorScheme()
    return (
        <SafeAreaView className="pt-8 flex-1 bg-white dark:bg-neutral-900">
            <StatusBar barStyle={colorScheme == "dark" ? "light-content" : "dark-content" }/>
            <View className="px-4">
                {/* Header */}
                <View className=" mb-6 justify-between">
                    <Text className="text-3xl text-green-600 dark:text-white font-extrabold">Discover</Text>
                    <Text className="text-neutral-900 dark:text-neutral-100">News from all over the world</Text>
                </View>
                {/* Search */}
                <View className="px-4 mb-8 flex-row  py-2 justify-between items-center bg-neutral-100 rounded-full">
                  <TouchableOpacity className="pl-2">
                    <Ionicons name="search" size={20} color={"gray"}/>
                  </TouchableOpacity>
                  <TextInput
                  onPress={() => router.navigate("/search")}
                  placeholder="Search for news"
                  placeholderTextColor={"gray"}
                  className="flex-1 pl-2 font-medium text-black "
                  />
                </View>
            </View>
        </SafeAreaView>
    )
}
