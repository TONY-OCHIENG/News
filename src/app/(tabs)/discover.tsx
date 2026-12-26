import CategoryCard from "@/components/CategoryCard"
import Loading from "@/components/Loading"
import MiniHeader from "@/components/MiniHeader"
import NewsSection from "@/components/NewsSection"
import { fetchDiscoverNews } from "@/lib/Api_call"
import { categories } from "@/lib/category"
import { Ionicons } from "@expo/vector-icons"
import { useQuery } from "@tanstack/react-query"
import { router } from "expo-router"
import { useColorScheme } from "nativewind"
import { useEffect, useState } from "react"
import { ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function Discover (){
    const { colorScheme, toggleColorScheme } = useColorScheme()
    const [activeCategory, setActiveCategory] = useState<string>("Business"); // 1 = Business
    //Tanstack query for fetching news
    const { data,isLoading: isDiscoverNewsLoading, error } = useQuery({
        queryKey: ["discoverNews",activeCategory],
        queryFn: () => fetchDiscoverNews(activeCategory)
    })

    const discoverNews = data?.articles ?? [];

    const handleCategoryChange = (category: string) => {
        setActiveCategory(category);
    };

    return (
        <SafeAreaView className="pt-8 flex-1 bg-white dark:bg-neutral-900">
            <StatusBar barStyle={colorScheme == "dark" ? "light-content" : "dark-content" }/>
            <View className="">
                {/* Header */}
                <View className="px-4 mb-6 justify-between">
                    <Text className="text-3xl text-green-600 dark:text-white font-extrabold">Discover</Text>
                    <Text className="text-neutral-900 dark:text-neutral-100">News from all over the world</Text>
                </View>
                {/* Search */}
                <View className="px-4 mb-8 flex-row  py-2 justify-between items-center bg-neutral-100 rounded-full">
                  <TouchableOpacity className="pl-2">
                    <Ionicons name="search" size={20} color={"gray"}/>
                  </TouchableOpacity>
                  <TextInput
                  onPress={() => router.navigate("/search")}
                  placeholder="Search for news"
                  placeholderTextColor={"gray"}
                  className="flex-1 pl-2 font-medium text-black "
                  />
                </View>
                {/* Category card */}
                <View className="px-4 flex-row">
                    <CategoryCard 
                    category = {categories}
                    activeCategory = {activeCategory}
                    handleCategoryChange = {handleCategoryChange}
                    />
                </View>
                {/* Discover section */}
                <View>
                <MiniHeader label="Discover News"/>
                <ScrollView className="pt-2 "
                        contentContainerStyle={{
                        paddingBottom:(10),
                        }}
                        showsVerticalScrollIndicator={false}
                        >
                        {
                            isDiscoverNewsLoading ? (
                             <Loading/>
                            ) : (
                              <NewsSection label="Recommended" data={discoverNews}/>
                            )
                        }
                    </ScrollView>
                </View>
            </View>
        </SafeAreaView>
    )
}
