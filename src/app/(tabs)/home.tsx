import { StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColorScheme } from "nativewind";
import { useQuery } from "@tanstack/react-query";
import { fetchBreakingNews, fetchRecommendedNews } from "@/lib/Api_call";
import Header from "@/components/Header";
import Loading from "@/components/Loading";
import MiniHeader from "@/components/MiniHeader";
import BreakingNews from "@/components/BreakingNews";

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
      <Header/>

      {
        isBreakingNewsLoading ? (
          <Loading/>
        ) : (
          <View>
            <MiniHeader label="Breaking news"/>
            <BreakingNews label={"breaking news"} data={breakingNews}/>
          </View>
        )
      }
    </SafeAreaView>
  );
}