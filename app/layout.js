import './globals.css'

export const metadata = {
  title: 'Paddle Tournament Birthday Bash - January 10th',
  description: '27th Birthday Paddle Tournament at Green Paddle Club, Cyprus',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
