import type { Metadata } from 'next'
import TWJPressKitClient from './TWJPressKitClient'

export const metadata: Metadata = {
  openGraph: {
    images: [
      {
        url: 'https://williamckyomes.com/images/og-wrong-jesus.png',
        width: 1200,
        height: 630,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: 'https://williamckyomes.com/images/og-wrong-jesus.png',
        width: 1200,
        height: 630,
        type: 'image/png',
      },
    ],
  },
}

export default function TwjPressPage() {
  return <TWJPressKitClient />
}
