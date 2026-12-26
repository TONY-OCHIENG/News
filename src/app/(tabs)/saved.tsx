import { Article } from "@/components/BreakingNewsCard";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, FlatList, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SavedScreen() {
  const [articles, setArticles] = useState<Article[]>([]);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem("savedArticles")
        .then((saved) => setArticles(saved ? JSON.parse(saved) : []))
        .catch((error) => console.error("Could not load saved articles", error));
    }, [])
  );

  const removeArticle = async (url: string) => {
    try {
      const updated = articles.filter((a) => a.url !== url);
      await AsyncStorage.setItem("savedArticles", JSON.stringify(updated));
      setArticles(updated);
    } catch (error) {
      console.error("Could not remove article", error);
    }
  };

  const clearAll = async () => {
    try {
      await AsyncStorage.removeItem("savedArticles");
      setArticles([]);
    } catch (error) {
      console.error("Could not clear saved articles", error);
    }
  };

  const confirmClear = () => {
    Alert.alert("Clear saved articles", "Remove all saved articles?", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", style: "destructive", onPress: clearAll },
    ]);
  };

  return (
    <SafeAreaView className="pt-4 flex-1 bg-white dark:bg-neutral-900">
      <View className="flex-row items-center justify-between px-4 py-3">
        <Text className="text-3xl font-extrabold text-green-600">Saved</Text>

        {articles.length > 0 && (
          <Pressable
            onPress={confirmClear}
            hitSlop={10}
            className="rounded-full bg-green-100 px-4 py-2"
          >
            <Text className="font-bold text-green-600">Clear all</Text>
          </Pressable>
        )}
      </View>

      <FlatList
        data={articles}
        keyExtractor={(item) => item.url}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text className="mt-10 text-center text-gray-500">No saved articles yet</Text>
        }
        renderItem={({ item }) => (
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
            <View className="flex-1 justify-center">
              <Text className="font-bold text-black dark:text-white" numberOfLines={3}>
                {item.title}
              </Text>
            </View>
            <Pressable
              className="self-center p-2"
              hitSlop={10}
              onPress={() => removeArticle(item.url)}
            >
              <Ionicons name="bookmark" size={22} color="#16a34a" />
            </Pressable>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}