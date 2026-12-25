import { FlatList, View } from "react-native";
import { Article } from "./BreakingNewsCard";

type NewsProps = {
  data: Article[];
  label: string;
};

export default function NewsSection({label, data}: NewsProps){
    return (
        <View className="space-y-2 bg-white dark:bg-neutral-900"></View>
    )
}