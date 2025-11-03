import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Navigation } from '@/components/site/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'HikmaUI - Modern, Zero-Dependency UI Component Library',
  description: '20 production-ready components built for React. Zero external dependencies, WCAG AA compliant, 12KB core bundle.',
  keywords: ['HikmaUI', 'React', 'UI components', 'zero-dependency', 'TypeScript', 'accessible'],
  authors: [{ name: 'HikmaUI Team' }],
  openGraph: {
    title: 'HikmaUI - Modern UI Component Library',
    description: '20 production-ready components, zero dependencies',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HikmaUI',
    description: 'Modern, Zero-Dependency UI Component Library',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navigation />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
