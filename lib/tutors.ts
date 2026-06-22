export type Tutor = {
  id: string;
  name: string;
  country: string; // 出身国
  flag: string; // 国旗絵文字
  residence: string; // 居住地
  timezone: string; // IANA タイムゾーン
  bio: string; // 自己紹介
  color: string; // アバター背景色
};

export const TUTORS: Tutor[] = [
  {
    id: "arthur",
    name: "Arthur",
    country: "カナダ",
    flag: "🇨🇦",
    residence: "福岡県",
    timezone: "Asia/Tokyo",
    bio: "カナダ出身、現在は福岡に住んでいます。旅行や音楽の話が大好きで、リラックスした雰囲気のレッスンを心がけています。初心者の方も大歓迎です！",
    color: "#2563eb",
  },
  {
    id: "saha",
    name: "Saha",
    country: "ガーナ",
    flag: "🇬🇭",
    residence: "埼玉県",
    timezone: "Asia/Tokyo",
    bio: "ガーナ出身、埼玉在住です。ビジネス英語から日常会話まで幅広く対応します。明るく丁寧なレッスンが得意です。",
    color: "#059669",
  },
  {
    id: "fungi",
    name: "Fungi",
    country: "ジンバブエ",
    flag: "🇿🇼",
    residence: "アメリカ",
    timezone: "America/New_York",
    bio: "ジンバブエ出身でアメリカ在住です。発音やリスニングの改善を一緒にがんばりましょう。文化の違いについて話すのも楽しいですよ。",
    color: "#d97706",
  },
  {
    id: "john",
    name: "John",
    country: "アメリカ",
    flag: "🇺🇸",
    residence: "千葉県",
    timezone: "Asia/Tokyo",
    bio: "アメリカ出身、千葉在住です。試験対策やスピーキングの練習が得意です。あなたのペースに合わせて進めます。",
    color: "#dc2626",
  },
  {
    id: "ben",
    name: "Ben",
    country: "アメリカ",
    flag: "🇺🇸",
    residence: "アメリカ",
    timezone: "America/New_York",
    bio: "アメリカ在住のBenです。フレンドリーな会話を通して自然な英語を身につけましょう。趣味はスポーツと料理です。",
    color: "#7c3aed",
  },
];

export function getTutor(id: string): Tutor | undefined {
  return TUTORS.find((t) => t.id === id);
}
