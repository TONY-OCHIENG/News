import { Text, View } from "react-native";

type MiniHeaderProps = {
    label: string
}

export default function MiniHeader({label} : MiniHeaderProps) {
    return (
        <View>
            <Text>{label}</Text>
        </View>
    )
}