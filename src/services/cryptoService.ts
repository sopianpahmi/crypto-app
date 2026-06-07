import axios from 'axios'

export interface Crypto {
  id: string
  rank: number
  name: string
  symbol: string
  price_usd: string
  percent_change_24h: string
  market_cap_usd: string
}

export interface CoinLoreResponse {
  data: Crypto[]
  info: {
    coins_num: number
    time: number
  }
}

const apiClient = axios.create({
  baseURL: 'https://api.coinlore.net/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const cryptoService = {
  async getTickers(start = 0, limit = 100): Promise<CoinLoreResponse> {
    const response = await apiClient.get<CoinLoreResponse>(
      `/tickers/?start=${start}&limit=${limit}`
    )
    return response.data
  },
}
