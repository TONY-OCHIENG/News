import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { Switch, Text, TouchableOpacity, View } from "react-native";


export default function Header(){
    const { colorScheme, toggleColorScheme} = useColorScheme()
    return (
        <View className="flex flex-row justify-between items-center px-4 mt-4">
            <View>
                <Text className="uppercase text-green-800 dark:text-white text-xl font-extrabold">Stack news</Text>
            </View>
            <View className="flex items-center space-x-4 flex-row">
                <Switch value={colorScheme == "dark"} onChange={toggleColorScheme}/>
                <TouchableOpacity onPress={() => router.replace("/search")} className="bg-gray-200 p-2 rounded-full">
                    <Ionicons name="search" size={20} color={colorScheme == "dark" ? 'white' : 'green'}/>
                </TouchableOpacity>
            </View>
        </View>
    )
}