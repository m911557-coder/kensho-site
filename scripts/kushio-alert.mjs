import { createClient } from '@supabase/supabase-js'
import webpush from 'web-push'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

if (process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT || 'mailto:example@example.com',
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  )
}

async function sendPushNotifications(subject, bodyText) {
  const { data: subs, error } = await supabase
    .from('kushio_push_subscriptions')
    .select('endpoint, p256dh, auth')

  if (error) {
    console.error(`push購読取得エラー: ${error.message}`)
    return
  }
  if (!subs || subs.length === 0) {
    console.log('push購読者なし。')
    return
  }

  const payload = JSON.stringify({ title: subject, body: bodyText, url: '/kushio' })

  await Promise.all(subs.map(async (s) => {
    const subscription = { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }
    try {
      await webpush.sendNotification(subscription, payload)
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) {
        // 期限切れ・解除済みの購読は削除
        await supabase.from('kushio_push_subscriptions').delete().eq('endpoint', s.endpoint)
      } else {
        console.error(`push送信エラー(${s.endpoint.slice(-12)}): ${e.message}`)
      }
    }
  }))
  console.log(`push通知送信: ${subs.length}件`)
}

// ────────────────────────────────────────────────────────────────
// 苦潮（貧酸素水塊の湧昇）発生可能性チェック
//
// 過去の実績（2023-2025年、白塚〜松名瀬〜香良洲）を気象データと突き合わせた結果、
// 以下の傾向が確認された:
//   1. 発生時期は8〜9月に集中（7月・10月も可能性あり）
//   2. 強風（最大風速 6.5m/s以上、台風・前線通過を伴うことが多い）が
//      吹いた後、1〜5日以内に風が収まったタイミングで発生しやすい
//   3. 大雨（河川からの淡水流入）も独立したトリガーになりうる
//      （香良洲=雲出川、松名瀬=櫛田川、宮川河口はいずれも河口部）
//   4. 大潮・小潮との明確な相関は見られなかった
//
// 潮回りとの相関がないため考慮せず、季節・風・雨のみでスコアリングする。
// Open-Meteo（APIキー不要）で過去5日間の実績と3日先までの予報を取得。
//
// 【スコア設計上の注意】
// 季節点（8-9月）だけで「中」ラインに達してしまうと、トリガーが
// 無い日でも毎日「要注意」になり実用にならない。そのため季節点は
// 「強風 or 大雨のトリガーが実際に検出された日」だけに加算されるボーナス
// とし、トリガー無しの日は自動的に「低」になるようにしている。
// また強風は直近日ほど重み付けを強くし、1回の強風イベントで
// 「様子見すべき日」が5日間もダラダラ続かないようにしている。
//
// 【凪ボーナスの判定方法について】
// 日最大風速は日中の風に引っ張られやすく、実際に出かける夜間
// （21時台〜）が穏やかでも見逃すことがあった（2026-07-30/31の実績、
// 週間を通して6.5m/s台を超えなかったが夜は1.9〜3.5m/sまで凪いでいて
// 実際に苦潮・大漁だった）。そのため凪ボーナスは日最大風速の比率では
// なく、当日夜（20時〜翌1時）の時間別風速の平均が穏やかかどうかを
// 直接見て判定する。
//
// 【風向きについて】
// 白塚〜宮川河口はいずれも伊勢湾西岸に位置し、海岸線はほぼ南北方向で
// 海（伊勢湾）は東側にある（宮川河口の大湊海岸が初日の出スポットで
// あることからも東向きの浜と確認）。つまりオフショア（陸から沖へ
// 向かう風）はどの地点も概ね「西」系統になる。
// 実績（8/3松名瀬=苦潮発生・魚打ち上げ確認、8/9松名瀬=何も無し）を
// 比較すると、成功例のトリガー風向は西・西北西・北西・南南西と
// オフショア系統に偏り、唯一の失敗例は東南東（オンショア）だった。
// これはオフショア風が表層水を沖に押し出し、その分底の貧酸素水が
// 岸側に上がってくるという物理的な仕組みとも整合するため、
// トリガー日選定・風スコアに方向による重み付けを加える。
// ────────────────────────────────────────────────────────────────

const PAST_DAYS = 5
const FORECAST_DAYS = 3
const TODAY_IDX = PAST_DAYS // past_days=5 → index0-4が過去、index5が今日

const LOCATIONS = [
  { name: '白塚漁港（津市）', lat: 34.765461, lon: 136.533437 },
  { name: '御殿場海岸（津市）', lat: 34.685424, lon: 136.522772 },
  { name: '香良洲海岸（津市・雲出川河口）', lat: 34.64117, lon: 136.548767 },
  { name: '松名瀬海岸（松阪市・櫛田川河口）', lat: 34.604563, lon: 136.582689 },
  { name: '宮川河口・大湊（伊勢市）', lat: 34.529181, lon: 136.735761 },
]

const COMPASS = ['北', '北北東', '北東', '東北東', '東', '東南東', '南東', '南南東', '南', '南南西', '南西', '西南西', '西', '西北西', '北西', '北北西']
function toCompass(deg) {
  if (deg == null) return '不明'
  return COMPASS[Math.round(deg / 22.5) % 16]
}

async function fetchWeather(lat, lon, retried = false) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,precipitation_sum,temperature_2m_max&hourly=wind_speed_10m&timezone=Asia%2FTokyo&past_days=${PAST_DAYS}&forecast_days=${FORECAST_DAYS}&wind_speed_unit=ms`
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!res.ok) throw new Error(`Open-Meteo error ${res.status}`)
    const json = await res.json()
    const daily = json.daily
    const hourly = json.hourly
    // 予報APIの過去日は暫定値のため、確定済み（アーカイブ）データがあれば上書きする
    await overlayArchiveData(lat, lon, daily, hourly)
    return { daily, hourly }
  } catch (e) {
    if (!retried) {
      console.log(`  リトライ中... (${e.message})`)
      return fetchWeather(lat, lon, true)
    }
    throw e
  }
}

// Open-Meteoの予報APIは直近の「過去」データもモデル推定の暫定値を返し、
// 数日後に確定値（アーカイブ）へ置き換わることがある。アーカイブは
// 前日分まで確定しているため、それより古い日は確定値で上書きし、
// スコアが後から変動するのを防ぐ。
async function overlayArchiveData(lat, lon, daily, hourly) {
  const earliestDate = daily.time[0]
  const nowJST = new Date(Date.now() + 9 * 60 * 60 * 1000)
  nowJST.setUTCDate(nowJST.getUTCDate() - 1)
  const yesterday = nowJST.toISOString().split('T')[0]
  if (earliestDate > yesterday) return

  try {
    const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${earliestDate}&end_date=${yesterday}&daily=wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,precipitation_sum,temperature_2m_max&hourly=wind_speed_10m&timezone=Asia%2FTokyo&wind_speed_unit=ms`
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!res.ok) return
    const archive = await res.json()
    if (!archive.daily?.time || !archive.hourly?.time) return

    const dailyIndex = new Map(daily.time.map((t, i) => [t, i]))
    const dailyFields = ['wind_speed_10m_max', 'wind_gusts_10m_max', 'wind_direction_10m_dominant', 'precipitation_sum', 'temperature_2m_max']
    archive.daily.time.forEach((t, i) => {
      const idx = dailyIndex.get(t)
      if (idx == null) return
      for (const field of dailyFields) {
        const v = archive.daily[field]?.[i]
        if (v != null) daily[field][idx] = v
      }
    })

    const hourlyIndex = new Map(hourly.time.map((t, i) => [t, i]))
    archive.hourly.time.forEach((t, i) => {
      const idx = hourlyIndex.get(t)
      if (idx == null) return
      const v = archive.hourly.wind_speed_10m?.[i]
      if (v != null) hourly.wind_speed_10m[idx] = v
    })
  } catch {
    // アーカイブ取得に失敗しても暫定値のまま処理を続行する
  }
}

// その日の夜（20時〜翌1時）の平均風速
function eveningAvgWind(hourly, todayStr) {
  const next = new Date(todayStr + 'T00:00:00Z')
  next.setUTCDate(next.getUTCDate() + 1)
  const nextStr = next.toISOString().split('T')[0]
  const hoursWanted = [
    `${todayStr}T20:00`, `${todayStr}T21:00`, `${todayStr}T22:00`, `${todayStr}T23:00`,
    `${nextStr}T00:00`, `${nextStr}T01:00`,
  ]
  const values = hoursWanted
    .map((h) => {
      const idx = hourly.time.indexOf(h)
      return idx >= 0 ? hourly.wind_speed_10m[idx] : null
    })
    .filter((v) => v != null)
  if (values.length === 0) return null
  return values.reduce((a, b) => a + b, 0) / values.length
}

function windBase(w) {
  if (w >= 8) return 35
  if (w >= 6.5) return 25
  if (w >= 5.3) return 10
  return 0
}

function recencyWeight(daysAgo) {
  if (daysAgo <= 2) return 1.0
  if (daysAgo === 3) return 0.85
  return 0.7 // 4-5日前
}

// 2点間の角度の差（0-180度）
function angularDiff(a, b) {
  const d = Math.abs(a - b) % 360
  return d > 180 ? 360 - d : d
}

// オフショア（西系、沖に向かう風）を優遇し、オンショア（東系）を減点する
function directionMultiplier(deg) {
  if (deg == null) return 1.0
  const diff = angularDiff(deg, 270) // 270度=西（この海岸のオフショア方向）
  if (diff <= 75) return 1.3 // オフショア
  if (diff >= 105) return 0.2 // オンショア
  return 1.0 // 南北寄りの沿岸風は中立
}

function evaluate(daily, hourly, seaTempToday) {
  const pastWind = daily.wind_speed_10m_max.slice(0, TODAY_IDX)
  const pastDates = daily.time.slice(0, TODAY_IDX)
  const pastDirs = daily.wind_direction_10m_dominant.slice(0, TODAY_IDX)

  // 過去5日間で「風の強さ×直近ほど重視×風向き」が最大になる日をトリガー日とする
  let maxWind = -1, maxIdx = -1, bestWeighted = -1
  pastWind.forEach((w, i) => {
    const daysAgo = TODAY_IDX - i
    const weighted = windBase(w) * recencyWeight(daysAgo) * directionMultiplier(pastDirs[i])
    if (weighted > bestWeighted) { bestWeighted = weighted; maxWind = w; maxIdx = i }
  })
  const daysAgo = TODAY_IDX - maxIdx
  const maxWindDate = pastDates[maxIdx]
  const maxWindDir = toCompass(pastDirs[maxIdx])
  const windNote = maxWind >= 8 ? '強風(台風・前線級)' : maxWind >= 6.5 ? '強風' : maxWind >= 5 ? 'やや強い風' : '穏やか'
  const windScore = bestWeighted

  const todayWind = daily.wind_speed_10m_max[TODAY_IDX]
  const rain3 = daily.precipitation_sum.slice(Math.max(0, TODAY_IDX - 3), TODAY_IDX).reduce((a, b) => a + b, 0)
  const todayStr = daily.time[TODAY_IDX]
  const month = parseInt(todayStr.split('-')[1], 10)

  // 日中の風に引っ張られる日最大風速ではなく、実際に出かける夜間帯
  // （20時〜翌1時）が穏やかかどうかを直接見て凪ボーナスを判定する
  const eveningWind = eveningAvgWind(hourly, todayStr)
  let calmBonus = 0
  if (windScore > 0 && eveningWind != null && eveningWind <= 3.5) {
    calmBonus = 30
  }

  // 適度な雨（20〜29mm）は独立したトリガーとしてプラスに働くが、
  // それ以上の大雨（30mm以上）は成層を崩して水全体を攪拌してしまい、
  // 風の強さに関わらず逆に苦潮が起きにくくなると見られる
  // （2026-08-14は強風+36mmの雨で不発、2026-09-12は風は弱かったが
  // 50mmの大雨で不発。いずれも大雨そのものが撹拌の主因と考えられる）。
  let rainScore = 0
  if (rain3 >= 20 && rain3 < 30) rainScore = 10

  let disturbancePenalty = 0
  if (rain3 >= 30) {
    disturbancePenalty = -40
  }

  // 強風 or 大雨のトリガーが実際に検出された時だけ季節ボーナスを乗せる
  const hasTrigger = windScore > 0 || rainScore > 0
  let seasonScore = 0
  if (hasTrigger) {
    if (month === 8 || month === 9) seasonScore = 10
    else if (month === 7 || month === 10) seasonScore = 5
  }

  // 水温が低い時期は点数を下げる（lib/kushio.ts の seaTempFactor と同じ）
  const seaFactor = seaTempFactor(seaTempToday, month)
  const raw = Math.max(0, Math.min(100, seasonScore + windScore + calmBonus + rainScore + disturbancePenalty))
  const score = Math.round(raw * seaFactor)
  let level = '低'
  if (score >= 45) level = '高'
  else if (score >= 20) level = '中'

  // 明日・明後日の予報も一言添える
  const nextWind = daily.wind_speed_10m_max[TODAY_IDX + 1]
  const nextDir = toCompass(daily.wind_direction_10m_dominant[TODAY_IDX + 1])

  return {
    score, level, maxWind, maxWindDate, maxWindDir, daysAgo, windNote,
    todayWind, eveningWind, rain3, calmBonus, nextWind, nextDir,
  }
}

// 海面水温（今日の日平均）。ガザミは適水温20〜25℃で、18℃以下になると餌を食べなくなり
// 沖の深場へ移る。冬は季節風で「強風→凪」が頻繁に揃うため、補正が無いと
// 水温が低くカニもいない時期に毎日通知が届いてしまう。
async function fetchSeaTempToday(retried = false) {
  try {
    const url = 'https://marine-api.open-meteo.com/v1/marine?latitude=34.65&longitude=136.65&hourly=sea_surface_temperature&timezone=Asia%2FTokyo&forecast_days=1'
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!res.ok) throw new Error(`marine ${res.status}`)
    const j = await res.json()
    const v = j.hourly.sea_surface_temperature.filter((x) => x != null)
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null
  } catch {
    if (!retried) {
      await new Promise((r) => setTimeout(r, 1500))
      return fetchSeaTempToday(true)
    }
    return null
  }
}

// 20℃以上は補正なし、18℃以下は0、その間は直線で下げる。
// 水温が取れない時は暦で代用（12〜4月は0、水温が下がり始める11月は半分、5〜10月は補正なし）
function seaTempFactor(temp, month) {
  if (temp == null) return month >= 12 || month <= 4 ? 0 : month === 11 ? 0.5 : 1
  if (temp >= 20) return 1
  if (temp <= 18) return 0
  return (temp - 18) / 2
}

function buildSubject(results) {
  const top = results[0]
  return top.level === '高'
    ? `⚠️ 苦潮の可能性【高】${top.name.split('（')[0]}など`
    : top.level === '中'
      ? `🔶 苦潮の可能性【中】${top.name.split('（')[0]}など`
      : `📋 本日の苦潮チェック（可能性:低）`
}

async function main() {
  const todayStr = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().split('T')[0]
  console.log(`===== 苦潮チェック開始 ${todayStr} =====`)

  const seaTempToday = await fetchSeaTempToday()
  console.log(`海面水温: ${seaTempToday != null ? seaTempToday.toFixed(1) + '℃' : '取得できず（暦で代用）'}`)

  const results = []
  for (const loc of LOCATIONS) {
    try {
      const { daily, hourly } = await fetchWeather(loc.lat, loc.lon)
      const evalResult = evaluate(daily, hourly, seaTempToday)
      results.push({ name: loc.name, ...evalResult })
      console.log(`${loc.name}: ${evalResult.level}（${evalResult.score}点）`)
    } catch (e) {
      console.error(`${loc.name}: 取得失敗 → ${e.message}`)
    }
  }

  if (results.length === 0) {
    console.log('全地点でデータ取得失敗。終了。')
    return
  }

  results.sort((a, b) => b.score - a.score)

  const shouldNotify = results.some(r => r.level === '中' || r.level === '高')
  if (!shouldNotify) {
    console.log('本日は該当なし（全地点「低」）。送信スキップ。')
    return
  }

  const subject = buildSubject(results)
  const top = results[0]
  const pushBody = `${top.name}: ${top.level}（${top.score}点）`
  await sendPushNotifications(subject, pushBody)
}

main().catch(console.error)
