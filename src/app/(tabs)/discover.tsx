import { useColorScheme } from "nativewind"
import { StatusBar, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function Discover (){
    const { colorScheme, toggleColorScheme } = useColorScheme()
    return (
        <SafeAreaView className="pt-8 flex-1 bg-white dark:bg-neutral-900">
            <StatusBar barStyle={colorScheme == "dark" ? "light-content" : "dark-content" }/>
            <View>
                {/* Header */}
                <View className="px-4 mb-6 justify-between">
                    <Text className="text-3xl text-green-600 dark:text-white font-extrabold">Discover</Text>
                    <Text>News from all over the world</Text>
                </View>
            </View>
        </SafeAreaView>
    )
}
