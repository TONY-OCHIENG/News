import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { FlatList, Image, ListRenderItem, Pressable, Text, View } from "react-native";
import { Article } from "./BreakingNewsCard";

type NewsProps = {
  data: Article[];
  label: string;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function NewsSection({ label, data }: NewsProps) {
  const renderItem: ListRenderItem<Article> = ({ item }) => (
    <Pressable
      className="mb-4 flex-row gap-3 px-4"
      onPress={() =>
        router.navigate({ pathname: "/newsDetails", params: { url: item.url } })
      }
    >
      <Image
        source={item.urlToImage ? { uri: item.urlToImage } : undefined}
        className="h-24 w-24 rounded-xl bg-gray-300"
      />
      <View className="flex-1 justify-center gap-1">
        <Text className="font-bold text-black dark:text-white" numberOfLines={3}>
          {item.title}
        </Text>
        {item.author ? (
          <Text className="text-sm text-gray-500" numberOfLines={1}>
            {item.author}
          </Text>
        ) : null}
        <Text className="text-xs text-gray-500">{formatDate(item.publishedAt)}</Text>
      </View>
      <View className="self-center p-2">
        <Ionicons name="bookmark-outline" size={22} color="#6b7280" />
      </View>
    </Pressable>
  );

  return (
    <View className="dark:bg-neutral-900">
      <FlatList
        nestedScrollEnabled
        data={data}
        scrollEnabled={false}
        keyExtractor={(item) => item.url}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}