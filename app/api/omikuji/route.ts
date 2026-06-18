import { NextResponse } from "next/server";

export async function POST() {
  const prompt = `
あなたは神社の占い師です。

おみくじを作成してください。

以下の形式で必ず出力してください。

【運勢】
大吉・中吉・小吉・吉・末吉・凶 のどれか

【総合運】
80〜120文字

【恋愛運】
50文字程度

【金運】
50文字程度

【仕事運】
50文字程度

【健康運】
50文字程度

【ラッキーカラー】
1色

【ラッキーアイテム】
1つ

【今日の一言】
短いアドバイス

毎回違う内容にしてください。
`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    const data = await res.json();

    console.log("Gemini response:");
    console.log(JSON.stringify(data, null, 2));

    const result =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    return NextResponse.json({
      result: result || "AI応答なし",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json({
      result: "エラーが発生しました",
    });
  }
}