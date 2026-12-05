import React from 'react'
import { ExternalLink, MessageSquareQuote } from 'lucide-react'

const GOOGLE_REVIEWS_URL = 'https://g.page/r/CSE5yYE7_4viEAE/review'

export default function GoogleReviews() {
  return (
    <section className="border-y border-gray-100 bg-white py-14 sm:py-16" aria-labelledby="google-reviews-title">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-sm font-bold text-jalaramRed">Patient feedback</p>
          <h2 id="google-reviews-title" className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Reviews, straight from Google
          </h2>
          <p className="mt-3 text-base leading-relaxed text-gray-600">
            Read feedback and share your experience on Jalaram Hospital’s Google Business Profile.
          </p>
        </div>
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-jalaramBlue px-5 py-3 font-bold text-white transition-colors hover:bg-jalaramBlue/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jalaramBlue"
        >
          <MessageSquareQuote size={18} aria-hidden="true" />
          Visit our Google reviews
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}