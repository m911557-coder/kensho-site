export const metadata = {
  title: '【当選報告】キリンビール グッドエールがLINE懸賞で当たりました！',
  description: 'キリングッドエール〈リッチ＆フルーティ〉350ml缶の無料引換クーポンがLINE懸賞で当選！当選の経緯と引き換えの注意点をご紹介します。',
}

export default function WonKirinGoodAlePage() {
  return (
    <main className="min-h-screen bg-orange-50">
      <div className="bg-gradient-to-r from-orange-500 to-orange-400 py-10 px-4 text-center">
        <p className="text-orange-200 text-sm mb-2">🎉 当選報告</p>
        <h1 className="text-2xl font-black text-white leading-snug">
          キリンビール グッドエールが<br />LINE懸賞で当たりました！
        </h1>
        <p className="text-orange-100 mt-2 text-sm">2026年11月</p>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl shadow-sm p-8 space-y-8">

          {/* 当選内容 */}
          <div className="bg-amber-50 rounded-2xl p-6 text-center border border-amber-100">
            <p className="text-4xl mb-3">🍺</p>
            <h2 className="text-lg font-black text-amber-700 mb-3">当選内容</h2>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <p className="text-xs text-gray-500 mb-1">キリンビール LINE懸賞</p>
              <p className="font-black text-gray-800 text-base mb-1">
                キリングッドエール〈リッチ＆フルーティ〉<br />ALC.5% 350ml缶 1本
              </p>
              <p className="text-amber-600 font-bold text-sm">無料引換クーポン</p>
              <p className="text-xs text-gray-500 mt-2">
                クーポン利用期間：2026年11月26日（木）0:00〜12月11日（金）23:59
              </p>
            </div>
          </div>

          {/* 当選の経緯 */}
          <section>
            <h2 className="text-lg font-bold text-gray-800 border-l-4 border-orange-400 pl-3 mb-4">
              当選の経緯
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              当サイトで紹介していた、キリングッドエールの無料引換クーポンが当たるLINEキャンペーンに応募したところ、
              見事に当選しました！LINEから簡単に参加できるタイプで、気軽に応募できるキャンペーンでした。
            </p>
            <p className="text-gray-600 text-sm leading-relaxed mt-3">
              キリングッドエールの無料引換クーポンのキャンペーンは、締切が2026年12月4日の新しい回も当サイトで掲載中です。
              まだ応募していない方は、ぜひチャレンジしてみてください！
            </p>
          </section>

          {/* 引き換えの注意点 */}
          <section>
            <h2 className="text-lg font-bold text-gray-800 border-l-4 border-orange-400 pl-3 mb-4">
              引き換えの注意点
            </h2>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 border border-red-100 rounded-xl">
                <p className="text-red-600 text-xs font-bold">⚠️ 利用期間は12月11日（金）23:59まで</p>
                <p className="text-red-500 text-xs mt-1 leading-relaxed">
                  無料引換クーポンには利用期間があります。期限を過ぎると引き換えできなくなるので、当選したら早めに使いましょう。
                </p>
              </div>
              <div className="p-3 bg-red-50 border border-red-100 rounded-xl">
                <p className="text-red-600 text-xs font-bold">⚠️ お酒のため20歳未満は引き換えできません</p>
                <p className="text-red-500 text-xs mt-1 leading-relaxed">
                  ビールのクーポンなので、20歳未満の方は引き換えできません。レジで年齢確認を求められることがあります。
                </p>
              </div>
            </div>
          </section>

          {/* まとめ */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-5">
            <p className="text-yellow-800 text-sm font-bold mb-2">🏆 まとめ</p>
            <ul className="text-yellow-700 text-xs space-y-1 leading-relaxed list-disc list-inside">
              <li>無料引換クーポン系のキャンペーンは当選人数が多く、当たりやすい</li>
              <li>当選したら利用期間内に忘れず引き換えることが大事</li>
              <li>毎日こつこつ応募を続けることが当選への近道</li>
            </ul>
          </div>

          <div className="text-center pt-2">
            <a
              href="/"
              className="inline-block bg-gradient-to-r from-orange-500 to-orange-400 text-white font-bold px-8 py-3 rounded-full hover:opacity-90 transition text-sm"
            >
              🎁 今日の懸賞をチェックする →
            </a>
          </div>
        </div>

        <div className="mt-6 text-center">
          <a href="/blog" className="text-orange-500 text-sm hover:underline">← ブログ一覧に戻る</a>
        </div>
      </div>

      <footer className="bg-gray-800 text-gray-400 mt-4">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="/" className="text-white font-bold flex items-center gap-2"><span>🎁</span> LINE懸賞まとめ</a>
          <div className="flex gap-4 flex-wrap justify-center">
            <a href="/blog" className="text-xs text-gray-500 hover:text-orange-400 transition">ブログ</a>
            <a href="/privacy" className="text-xs text-gray-500 hover:text-orange-400 transition">プライバシーポリシー</a>
            <a href="/contact" className="text-xs text-gray-500 hover:text-orange-400 transition">お問い合わせ</a>
          </div>
          <p className="text-xs text-gray-600">© 2026 LINE懸賞まとめ</p>
        </div>
      </footer>
    </main>
  )
}
