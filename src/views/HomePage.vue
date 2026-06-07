<template>
  <ion-page>
    <ion-content :fullscreen="true" class="crypto-content">
      <div class="phone-wrapper">
        <div class="phone-frame">
          <!-- Header -->
          <div class="app-header">
            <h1 class="app-title">CryptoTracker</h1>
            <p class="app-subtitle">Live Market Prices</p>
          </div>

          <!-- Refresh Button -->
          <div class="refresh-container">
            <button
              class="refresh-btn"
              :class="{ loading: isLoading }"
              @click="fetchCryptos"
              :disabled="isLoading"
            >
              <span v-if="!isLoading">⟳ Refresh</span>
              <span v-else class="loading-text">Loading...</span>
            </button>
          </div>

          <!-- Error State -->
          <div v-if="error" class="error-box">
            <span>⚠️ {{ error }}</span>
          </div>

          <!-- Crypto Table -->
          <div class="table-container" v-if="!error">
            <div
              v-for="coin in cryptos"
              :key="coin.id"
              class="crypto-row"
              :class="{ 'row-alt': Number(coin.rank) % 2 === 0 }"
            >
              <div class="rank-col">
                <span class="label">Rank</span>
                <span class="rank-value">{{ coin.rank }}</span>
              </div>

              <div class="name-col">
                <span class="coin-name">{{ coin.name }}</span>
                <span class="coin-symbol">{{ coin.symbol }}</span>
              </div>

              <div class="price-col">
                <span class="label">USD</span>
                <span class="price-value">{{ formatPrice(coin.price_usd) }}</span>
                <span
                  class="change-badge"
                  :class="Number(coin.percent_change_24h) >= 0 ? 'positive' : 'negative'"
                >
                  {{ Number(coin.percent_change_24h) >= 0 ? '▲' : '▼' }}
                  {{ Math.abs(Number(coin.percent_change_24h)).toFixed(2) }}%
                </span>
              </div>
            </div>

            <!-- Skeleton Loader -->
            <template v-if="isLoading && cryptos.length === 0">
              <div v-for="n in 8" :key="n" class="crypto-row skeleton-row">
                <div class="rank-col">
                  <div class="skeleton-box small"></div>
                  <div class="skeleton-box rank-skel"></div>
                </div>
                <div class="name-col">
                  <div class="skeleton-box name-skel"></div>
                  <div class="skeleton-box symbol-skel"></div>
                </div>
                <div class="price-col">
                  <div class="skeleton-box small"></div>
                  <div class="skeleton-box price-skel"></div>
                </div>
              </div>
            </template>
          </div>

          <!-- Footer -->
          <div class="table-footer">
            <span>{{ cryptos.length }} coins loaded</span>
            <span v-if="lastUpdated">Updated: {{ lastUpdated }}</span>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { IonPage, IonContent } from '@ionic/vue'
import { cryptoService, type Crypto } from '../services/cryptoService'

const cryptos = ref<Crypto[]>([])
const isLoading = ref(false)
const error = ref('')
const lastUpdated = ref('')

function formatPrice(priceStr: string): string {
  const price = parseFloat(priceStr)
  if (isNaN(price)) return '—'
  if (price >= 1000) {
    return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }
  if (price >= 1) {
    return price.toFixed(4)
  }
  return price.toFixed(6)
}

async function fetchCryptos() {
  isLoading.value = true
  error.value = ''
  try {
    const response = await cryptoService.getTickers(0, 100)
    cryptos.value = response.data
    const now = new Date()
    lastUpdated.value = now.toLocaleTimeString('id-ID')
  } catch (err: any) {
    error.value = 'Gagal mengambil data. Periksa koneksi internet Anda.'
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchCryptos()
})
</script>

<style scoped>
/* ─── Root ─────────────────────────────────── */
.crypto-content {
  --background: #d0d8e8;
  font-family: 'IBM Plex Sans', sans-serif;
}

/* ─── Phone Shell ───────────────────────────── */
.phone-wrapper {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  padding: 20px 12px 40px;
}

.phone-frame {
  width: 100%;
  max-width: 380px;
  background: #f5f0d8;
  border-radius: 28px;
  border: 5px solid #7b8db0;
  box-shadow:
    0 0 0 8px #c5cedd,
    0 20px 60px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  position: relative;
}

/* ─── Header ────────────────────────────────── */
.app-header {
  background: linear-gradient(135deg, #4a6fa5 0%, #3d5a8a 100%);
  padding: 18px 20px 14px;
  text-align: center;
}

.app-title {
  font-family: 'Space Mono', monospace;
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  letter-spacing: 0.05em;
}

.app-subtitle {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  margin: 2px 0 0;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* ─── Refresh Button ─────────────────────────── */
.refresh-container {
  display: flex;
  justify-content: center;
  padding: 12px 20px;
  background: #f5f0d8;
  border-bottom: 1px solid #d4c9a0;
}

.refresh-btn {
  background: linear-gradient(135deg, #4a6fa5 0%, #3d5a8a 100%);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 9px 32px;
  font-family: 'IBM Plex Sans', sans-serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.03em;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(74, 111, 165, 0.4);
}

.refresh-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(74, 111, 165, 0.5);
}

.refresh-btn:active:not(:disabled) {
  transform: translateY(0);
}

.refresh-btn.loading {
  opacity: 0.75;
  cursor: not-allowed;
}

.loading-text {
  display: inline-block;
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

/* ─── Error ──────────────────────────────────── */
.error-box {
  margin: 12px 16px;
  padding: 10px 14px;
  background: #fde8e8;
  border: 1px solid #f5c2c2;
  border-radius: 8px;
  font-size: 12px;
  color: #c0392b;
}

/* ─── Table Container ────────────────────────── */
.table-container {
  overflow-y: auto;
  max-height: 520px;
}

/* ─── Each Crypto Row ────────────────────────── */
.crypto-row {
  display: grid;
  grid-template-columns: 52px 1fr auto;
  align-items: center;
  padding: 9px 14px;
  border-bottom: 1px solid #e0d9b8;
  background: #fdf8e8;
  transition: background 0.15s;
}

.crypto-row:hover {
  background: #f7f0cc;
}

.row-alt {
  background: #f8f3e0;
}

.row-alt:hover {
  background: #f2ead0;
}

/* Rank Column */
.rank-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
}

.label {
  font-size: 9px;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-weight: 500;
}

.rank-value {
  font-family: 'Space Mono', monospace;
  font-size: 16px;
  font-weight: 700;
  color: #3d5a8a;
  line-height: 1;
}

/* Name Column */
.name-col {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 0 8px;
}

.coin-name {
  font-size: 11px;
  color: #666;
  font-weight: 400;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 120px;
}

.coin-symbol {
  font-family: 'Space Mono', monospace;
  font-size: 16px;
  font-weight: 700;
  color: #2c3e50;
  line-height: 1;
}

/* Price Column */
.price-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.price-value {
  font-family: 'Space Mono', monospace;
  font-size: 13px;
  font-weight: 700;
  color: #2c3e50;
  white-space: nowrap;
}

.change-badge {
  font-size: 9px;
  font-weight: 600;
  padding: 1px 5px;
  border-radius: 4px;
  white-space: nowrap;
}

.positive {
  background: #d4edda;
  color: #1a7a40;
}

.negative {
  background: #fde8e8;
  color: #c0392b;
}

/* ─── Skeleton ───────────────────────────────── */
.skeleton-box {
  border-radius: 4px;
  background: linear-gradient(90deg, #e8e0c0 25%, #f5edcc 50%, #e8e0c0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.small { width: 24px; height: 8px; }
.rank-skel { width: 18px; height: 18px; }
.name-skel { width: 80px; height: 9px; }
.symbol-skel { width: 40px; height: 16px; }
.price-skel { width: 70px; height: 14px; }

/* ─── Footer ─────────────────────────────────── */
.table-footer {
  display: flex;
  justify-content: space-between;
  padding: 8px 16px;
  background: #ede5c2;
  border-top: 1px solid #d4c9a0;
  font-size: 10px;
  color: #888;
  font-weight: 500;
}
</style>
