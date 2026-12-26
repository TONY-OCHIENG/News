import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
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

export default function NewsSection({ data }: NewsProps) {
  const [savedUrls, setSavedUrls] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.getItem("savedArticles")
      .then((saved) => {
        const articles: Article[] = saved ? JSON.parse(saved) : [];
        setSavedUrls(articles.map((a) => a.url));
      })
      .catch((error) => console.error("Could not load bookmarks", error));
  }, []);
  
  const toggleBookmarkSave = async (item: Article) => {
    try {
        const saved = await AsyncStorage.getItem("savedArticles");
        const articles: Article[] = saved ? JSON.parse(saved) : [];
        const isBookmarked = articles.some((a) => a.url === item.url);
        const updated = isBookmarked
            ? articles.filter((a) => a.url !== item.url)
            : [item, ...articles];
        await AsyncStorage.setItem("savedArticles", JSON.stringify(updated));
        setSavedUrls(updated.map((a) => a.url));
    } catch (error) {
      console.error("Could not update bookmark", error);
    }
  };

  const renderItem: ListRenderItem<Article> = ({ item }) => {
    const isSaved = savedUrls.includes(item.url);
    
    return (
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
        <Pressable
          className="self-center p-2"
          hitSlop={10}
          onPress={() => toggleBookmarkSave(item)}
        >
          <Ionicons
            name={isSaved ? "bookmark" : "bookmark-outline"}
            size={22}
            color={isSaved ? "#16a34a" : "#6b7280"}
          />
        </Pressable>
      </Pressable>
    );
  };
  
  return (
    <View className="dark:bg-neutral-900">
      <FlatList
        data={data}
        extraData={savedUrls}
        scrollEnabled={false}
        keyExtractor={(item) => item.url}
        renderItem={renderItem}
      />
    </View>
  );
}