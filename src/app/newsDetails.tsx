import { Article } from "@/components/BreakingNewsCard";
import Loading from "@/components/Loading";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useQueryClient } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

const getSaved = async (): Promise<Article[]> =>
  JSON.parse((await AsyncStorage.getItem("savedArticles")) ?? "[]");

export default function NewsDetails() {
  const { url } = useLocalSearchParams<{ url: string }>();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    getSaved()
      .then((saved) => setIsSaved(saved.some((a) => a.url === url)))
      .catch((error) => console.error("Could not load bookmarks", error));
  }, [url]);

  const toggleSave = async () => {
    try {
      const saved = await getSaved();

      if (saved.some((a) => a.url === url)) {
        const updated = saved.filter((a) => a.url !== url);
        await AsyncStorage.setItem("savedArticles", JSON.stringify(updated));
        setIsSaved(false);
        return;
      }

      // find the full article in the news already fetched
      const article = queryClient
        .getQueriesData<{ articles?: Article[] }>({})
        .flatMap(([, data]) => data?.articles ?? [])
        .find((a) => a.url === url);

      // after removing from the Saved tab, it may not be in the fetched news
      const toSave: Article = article ?? {
        url,
        title: url,
        author: null,
        urlToImage: null,
        publishedAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem("savedArticles", JSON.stringify([toSave, ...saved]));
      setIsSaved(true);
    } catch (error) {
      console.error("Could not update bookmark", error);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 py-3">
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <Ionicons name="arrow-back" size={24} color="#16a34a" />
        </Pressable>

        <Pressable onPress={toggleSave} hitSlop={10} disabled={!url}>
          <Ionicons
            name={isSaved ? "bookmark" : "bookmark-outline"}
            size={24}
            color="#16a34a"
          />
        </Pressable>
      </View>

      <View className="flex-1">
        {!url || failed ? (
          <Text className="mt-10 text-center text-gray-500">
            Could not load this article
          </Text>
        ) : (
          <>
            <WebView
              source={{ uri: url }}
              style={{ flex: 1 }}
              onLoadEnd={() => setLoading(false)}
              onError={() => setFailed(true)}
            />
            {loading && (
              <View className="absolute inset-0 items-center justify-center bg-white">
                <Loading />
              </View>
            )}
          </>
        )}
      </View>
    </SafeAreaView>
  );
}