import axios from 'axios'

const apiKey = process.env.EXPO_PUBLIC_API_KEY

const apiURL = "https://newsapi.org/v2"
const breakingNews = `${apiURL}/top-headlines?country=us&apiKey=${apiKey}`
const recommendedNews = `${apiURL}/top-headlines?country=us&category=business&apiKey=${apiKey}`
const discoverNews = (discover: string) => `${apiURL}/top-headlines?country=us&category=${encodeURIComponent(discover)}&apiKey=${apiKey}`
const searchNews = (query: string) => `${apiURL}/top-headlines?q=${encodeURIComponent(query)}&apiKey=${apiKey}`

type NewsResponse = {
  status: string
  totalResults: number
  articles: any[] // replace with an Article type
}

const newsAPICall = async (
  endpoint: string,
  params: Record<string, string | number> = {}
): Promise<NewsResponse> => {
  try {
    const { data } = await axios.get<NewsResponse>(endpoint, { params })
    return data
  } catch (error) {
    console.log(axios.isAxiosError(error) ? error.response?.data ?? error.message : error)
    throw error
  }
}

export const fetchBreakingNews = async () => {
    return await newsAPICall(breakingNews)
}

export const fetchRecommendedNews = async () => {
    return await newsAPICall(recommendedNews)
}

export const fetchDiscoverNews = async (discover: string) => {
    const endpoint = discoverNews(discover)
    return await newsAPICall(endpoint)
}

export const fetchSearchNews = async (query: string) => {
    const endpoints = searchNews(query)
    return await newsAPICall(endpoints)
}