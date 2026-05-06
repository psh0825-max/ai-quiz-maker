export const metadata = {
  title: 'AI 퀴즈 메이커',
  description: '텍스트에서 AI가 자동으로 퀴즈를 만들어줍니다',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
