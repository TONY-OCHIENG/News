const api = process.env.EXPO_PUBLIC_API_URL

const apiURL = "https://newsapi.org/v2"
const breakingNews = ` ${apiURL}/top-headlines/sources?country=usapiKey=${api}`
const recommendedNews = `${apiURL}/top-headlines?country=us&category=business&apiKey=${api}`
const discoverNews = (discover: string) => `${apiURL}/top-headlines?country=us&category=${discover}&apiKey=${api}`
const searchNews = (query: string) => `${apiURL}/top-headlines?q=${query}&apiKey=${api}`