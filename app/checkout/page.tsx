// app/checkout/page.tsx
import { Suspense } from 'react'
import CheckoutPage from '@/components/checkout/CheckOutPage'

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckoutPage />
    </Suspense>
  )
}