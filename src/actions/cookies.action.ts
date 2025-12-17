import { cookies } from 'next/headers'
import { COOKIES } from '@/constants'

type CookieData = {
  [COOKIES.JWT]: string
}

export const getCookies = async () => {
  const cookieData = await cookies()
  const cookieDataObject: CookieData = {
    [COOKIES.JWT]: cookieData.get(COOKIES.JWT)?.value as string,
  }

  return cookieDataObject
}
