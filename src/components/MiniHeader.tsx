import { Text, View } from "react-native";

type MiniHeaderProps = {
    label: string
}

export default function MiniHeader({label} : MiniHeaderProps) {
    return (
        <View className="flex px-4 py-4 flex-row justify-between items-center">
            <Text className="text-xl text-green-900 font-extrabold dark:text-white">{label}</Text>
            <Text className="text-base text-gray-600 dark:text-neutral-300">view all</Text>
        </View>
    )
}