const api = process.env.EXPO_PUBLIC_API_URL
import axios from 'axios'

const apiURL = "https://newsapi.org/v2"
const breakingNews = ` ${apiURL}/top-headlines/sources?country=usapiKey=${api}`
const recommendedNews = `${apiURL}/top-headlines?country=us&category=business&apiKey=${api}`
const discoverNews = (discover: string) => `${apiURL}/top-headlines?country=us&category=${discover}&apiKey=${api}`
const searchNews = (query: string) => `${apiURL}/top-headlines?q=${query}&apiKey=${api}`

const newsAPICall = async (endpoints: string, params: Record<string, string | number> = {}) => {
    const options = {
        method: "GET",
        url: endpoints,
        params: params ? params : {}
    }

    try {
        const response = await axios.request(options)
        return response.data
    } catch (error) {
        console.log(error)
        return []        
    }
}

export const fetchBreakingNews = async () => {
    return await newsAPICall(breakingNews)
}

export const fetchRecommendedNews = async () => {
    return await newsAPICall(recommendedNews)
}

export const fetchDiscoverNews = async (discover: string) => {
    return await discoverNews(discover)
}

export const fetchSearchNews = async (query: string) => {
    const endpoints = searchNews(query)
    return await newsAPICall(endpoints)
}