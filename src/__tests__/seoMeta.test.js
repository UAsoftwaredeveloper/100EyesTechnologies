import React from 'react'
import { render, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AboutPage from '../pages/AboutUs'
import Contact from '../pages/Contact'
import CallUs from '../pages/CallUs'
import Team from '../pages/Team'
import Testimonial from '../pages/Testimonial'
import NotFound from '../pages/NotFound'

const pages = [
  { Comp: AboutPage, titleSnippet: 'About 100Eyes' },
  { Comp: Contact, titleSnippet: 'Contact Us' },
  { Comp: CallUs, titleSnippet: 'Call Us' },
  { Comp: Team, titleSnippet: 'Our Team' },
  { Comp: Testimonial, titleSnippet: 'Testimonials' },
  { Comp: NotFound, titleSnippet: '404 - Page Not Found' },
]

describe('SEO meta presence for key pages', () => {
  pages.forEach(({ Comp, titleSnippet }) => {
    test(`page includes <title> and meta description (${titleSnippet})`, async () => {
      render(
        <MemoryRouter>
          <Comp />
        </MemoryRouter>
      )

      // Wait for effects (Helmet) to update document head
      await waitFor(() => {
        expect(document.title).toContain(titleSnippet.split(' | ')[0])
      })

      const meta = document.querySelector('meta[name="description"]')
      expect(meta).toBeTruthy()
      const content = meta && meta.getAttribute('content')
      expect(content).toBeTruthy()
      expect(content.length).toBeGreaterThan(10)
    })
  })
})
