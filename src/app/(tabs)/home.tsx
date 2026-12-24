import { StatusBar, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColorScheme } from "nativewind";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchBreakingNews, fetchRecommendedNews } from "@/lib/Api_call";
export default function HomeScreen() {
  const { colorScheme, toggleColorScheme } = useColorScheme()

  //Fetching breaking news
  const { data ,isLoading: isBreakingNewsLoading, error,
  } = useQuery({
    queryKey: ['breakingNews'],
    queryFn: fetchBreakingNews,
  })

 const breakingNews = data?.articles ?? []

// Fetching recommended news
  const {
    data: recommendedData,
    isLoading: isRecommendedNewsLoading,
    error: recommendedError,
  } = useQuery({
    queryKey: ['recommendedNews'],
    queryFn: fetchRecommendedNews,
  })

  const recommendedNews = recommendedData?.articles ?? []
  return (
    <SafeAreaView className="flex-1  px-4">
      <StatusBar barStyle={colorScheme == "dark" ? "light-content" : "dark-content"}/>
      <Text className="text-2xl font-bold text-white">Hello</Text>
    </SafeAreaView>
  );
}