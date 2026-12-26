import Loading from "@/components/Loading";
import NewsSection from "@/components/NewsSection";
import { fetchSearchNews } from "@/lib/Api_call";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SearchScreen() {
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");

  // wait until typing pauses before searching
  useEffect(() => {
    const timer = setTimeout(() => setQuery(text.trim()), 500);
    return () => clearTimeout(timer);
  }, [text]);

  const { data, isLoading, error } = useQuery({
    queryKey: ["searchNews", query],
    queryFn: () => fetchSearchNews(query),
    enabled: query.length > 1,
  });

  const results = data?.articles ?? [];

  return (
    <SafeAreaView className="px-4 flex-1 bg-white dark:bg-neutral-900">
      <View className="p-2 flex-row items-center rounded-md  bg-neutral-100 px-4">
        <Ionicons name="search" size={20} color="gray" />
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Search for news"
          placeholderTextColor="gray"
          autoFocus
          returnKeyType="search"
          className="flex-1 px-2 py-3 text-black"
        />
        {text.length > 0 && (
          <Pressable onPress={() => setText("")} hitSlop={10}>
            <Ionicons name="close-circle" size={20} color="gray" />
          </Pressable>
        )}
      </View>

      <Text className="text-xl font-extrabold mt-4 text-neutral-700 dark:text-neutral-100">
        {text.length} news for {query}
      </Text>

    <View className="pb-5">
    <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {query.length < 2 ? (
          <Text className="mt-10 text-center text-gray-500">Type to search</Text>
        ) : isLoading ? (
          <Loading />
        ) : error ? (
          <Text className="px-4 text-red-600">{error.message}</Text>
        ) : results.length === 0 ? (
          <Text className="mt-10 text-center text-gray-500">No results found</Text>
        ) : (
          <NewsSection label="" data={results} />
        )}
      </ScrollView>
    </View>
    </SafeAreaView>
  );
}