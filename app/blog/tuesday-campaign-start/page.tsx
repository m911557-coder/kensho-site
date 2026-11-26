export const metadata = {
  title: 'LINE懸賞は火曜日に始まることが多い？当サイトの記録で調べてみました',
  description: '大量当選のLINE懸賞は火曜日に応募が始まることが多いのか。当サイトに集まった懸賞の記録と、主なキャンペーンの開始日から曜日の傾向を調べました。',
}

const starts = [
  { date: '6月9日', day: '火', name: 'アサヒゴールド コンビニ無料クーポン（20万名）' },
  { date: '8月25日', day: '火', name: 'サントリー トリスハイボール 半額クーポン（30万名）' },
  { date: '8月25日', day: '火', name: 'キリン 陸ハイボール ファミマ無料クーポン' },
  { date: '8月26日', day: '水', name: 'キリン 陸ハイボール ローソンストア100無料クーポン' },
  { date: '8月27日', day: '木', name: 'キリン 陸ハイボール セブン-イレブン無料クーポン' },
  { date: '9月2日', day: '水', name: 'サントリー プレモル 香るエール 無料クーポン（15万名）' },
  { date: '9月2日', day: '水', name: 'サントリー こだわり酒場のタコハイ 無料クーポン（20万名）' },
  { date: '9月8日', day: '火', name: 'サントリー ジムビームソーダ 無料クーポン（21万名）' },
  { date: '9月8日', day: '火', name: 'サッポロ 男梅サワー 無料クーポン（6万名）' },
  { date: '10月6日', day: '火', name: 'キリン グッドエール 無料クーポン（20万名）' },
  { date: '10月7日', day: '水', name: 'アサヒ ドライクリスタル 無料クーポン（40.5万名）' },
  { date: '10月9日', day: '金', name: 'Yahoo!ダイレクトオファー PayPayポイント' },
]

const found = [
  { day: '月', count: 19 },
  { day: '火', count: 36 },
  { day: '水', count: 24 },
  { day: '木', count: 18 },
  { day: '金', count: 20 },
  { day: '土', count: 10 },
  { day: '日', count: 20 },
]
const foundTotal = found.reduce((sum, d) => sum + d.count, 0)
const foundMax = Math.max(...found.map((d) => d.count))

export default function TuesdayCampaignStartPage() {
  return (
    <main className="min-h-screen bg-orange-50">
      <div className="bg-gradient-to-r from-orange-500 to-orange-400 py-10 px-4 text-center">
        <p className="text-orange-200 text-sm mb-2">📅 データで見る懸賞</p>
        <h1 className="text-2xl font-black text-white leading-snug">
          LINE懸賞は<br />
          <span className="text-yellow-300">火曜日に始まる</span>ことが多い？
        </h1>
        <p className="text-orange-100 mt-2 text-sm">2026年11月</p>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl shadow-sm p-8 space-y-8">

          <p className="text-gray-600 text-sm leading-relaxed">
            当サイトで毎日LINE懸賞を集めていると、「新しいキャンペーンは火曜日に始まることが多いのでは？」と感じる場面がよくありました。
            そこで、当サイトに集まった懸賞の記録と、主な大量当選キャンペーンの開始日を曜日ごとに数えてみました。
          </p>

          <section>
            <h2 className="text-lg font-bold text-gray-800 border-l-4 border-orange-400 pl-3 mb-4">
              主な大量当選キャンペーンの開始日
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              2026年6月〜10月に当サイトで紹介した、コンビニ無料クーポンなどの大型キャンペーン12件の応募開始日です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border border-gray-100">
                <thead className="bg-orange-50 text-gray-700">
                  <tr>
                    <th className="p-2 whitespace-nowrap">開始日</th>
                    <th className="p-2">曜日</th>
                    <th className="p-2">キャンペーン</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  {starts.map((s) => (
                    <tr key={s.name} className="border-t border-gray-100">
                      <td className="p-2 whitespace-nowrap">{s.date}</td>
                      <td className={`p-2 font-bold ${s.day === '火' ? 'text-orange-600' : ''}`}>{s.day}</td>
                      <td className="p-2">{s.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 p-4 bg-orange-50 rounded-xl text-sm text-gray-700">
              12件のうち <span className="font-bold text-orange-600">火曜日が6件</span>、水曜日が4件、木曜日と金曜日が1件ずつでした。
              火曜日と水曜日だけで、全体の8割以上を占めています。
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-800 border-l-4 border-orange-400 pl-3 mb-4">
              当サイトが新しい懸賞を見つけた曜日
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              もう少し件数を増やして、当サイトに登録された懸賞{foundTotal}件（2026年6月〜11月）を、登録された曜日ごとに数えました。
            </p>
            <div className="space-y-2">
              {found.map((d) => (
                <div key={d.day} className="flex items-center gap-3">
                  <span className={`w-6 text-sm font-bold ${d.day === '火' ? 'text-orange-600' : 'text-gray-600'}`}>{d.day}</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
                    <div
                      className={`h-5 rounded-full ${d.day === '火' ? 'bg-orange-500' : 'bg-orange-200'}`}
                      style={{ width: `${(d.count / foundMax) * 100}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-xs text-gray-500">{d.count}件</span>
                </div>
              ))}
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mt-4">
              ここでも火曜日が{found[1].count}件といちばん多く、全体の約4分の1でした。
              曜日に関係なく均等に始まるなら1日あたり約7分の1（14%ほど）になるはずなので、火曜日はその1.7倍ほどです。
            </p>
            <p className="text-gray-400 text-xs leading-relaxed mt-2">
              ※ これは当サイトが懸賞を見つけて登録した曜日で、キャンペーンの正確な開始日とは1日ほどずれることがあります。締切が過ぎて削除された懸賞は含まれていません。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-800 border-l-4 border-orange-400 pl-3 mb-3">
              なぜ火曜日が多いのか
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              はっきりした理由は公表されていませんが、ひとつ考えられるのは<span className="font-bold">コンビニの新商品の発売日</span>です。
              大手コンビニでは新商品が火曜日に発売されることが多く、ビールやチューハイの新商品・リニューアルに合わせて、
              コンビニ無料クーポンのキャンペーンも同じ週の火曜日や水曜日に始まるのかもしれません。
              今回の記録でも、火曜日・水曜日に始まったものの多くがお酒のコンビニクーポンでした。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-800 border-l-4 border-orange-400 pl-3 mb-4">
              この傾向の活かし方
            </h2>
            <div className="space-y-3">
              {[
                { title: '火曜日・水曜日の朝に新着をチェックする', desc: '新しいキャンペーンが出そろいやすいタイミングです。当サイトのトップページを「新着順」で見ると、追加されたばかりの懸賞から確認できます。' },
                { title: '毎日応募できるものは初日から始める', desc: '「その場で当たる」タイプで1日1回応募できるキャンペーンは、早く始めるほど応募できる回数が増えます。' },
                { title: '新着のお知らせを受け取る', desc: '当サイトのメール通知に登録すると、新しい懸賞が追加されたときにお知らせが届きます。' },
              ].map((item) => (
                <div key={item.title} className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-gray-800 text-sm font-bold mb-1">✅ {item.title}</p>
                  <p className="text-gray-600 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-800 border-l-4 border-orange-400 pl-3 mb-3">
              まとめ
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              当サイトの記録では、大量当選のLINE懸賞は火曜日に始まることが多く、次いで水曜日が多い結果になりました。
              ただし調べた件数はまだ多くなく、火曜日以外に始まるキャンペーンも普通にあります。
              「火曜日だけ見ればいい」ではなく、「火曜日・水曜日は特に新着が増えやすい」くらいに考えて、毎日のチェックに役立ててください。
              記録が増えたら、この記事のデータも更新する予定です。
            </p>
          </section>

          <div className="text-center pt-2">
            <a
              href="/subscribe"
              className="inline-block bg-gradient-to-r from-green-500 to-green-400 text-white font-bold px-8 py-3 rounded-full hover:opacity-90 transition text-sm mb-3 mr-3"
            >
              📬 新着通知を受け取る
            </a>
            <a
              href="/"
              className="inline-block bg-gradient-to-r from-orange-500 to-orange-400 text-white font-bold px-8 py-3 rounded-full hover:opacity-90 transition text-sm"
            >
              🎁 新着の懸賞を見る →
            </a>
          </div>
        </div>

        <div className="mt-6 text-center space-y-2">
          <p className="text-sm text-gray-500">
            関連記事：<a href="/blog/convenience-coupon-guide" className="text-orange-500 hover:underline">コンビニ無料引換クーポンとは？</a>
          </p>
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
