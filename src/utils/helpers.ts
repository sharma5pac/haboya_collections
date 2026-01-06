export const formatPrice = (price: string | number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(price))
}

export const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export const slugToTitle = (slug: string) => {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export const truncateText = (text: string, length: number) => {
  if (text.length <= length) return text
  return text.slice(0, length) + '...'
}

export const generateSEOTitle = (title: string, brand: string = 'Haboya Collections') => {
  return `${title} | ${brand}`
}

export const generateSEODescription = (description: string, maxLength: number = 160) => {
  return truncateText(description, maxLength)
}

export const calculateDiscount = (originalPrice: number, salePrice: number) => {
  const discount = originalPrice - salePrice
  const percentage = Math.round((discount / originalPrice) * 100)
  return { discount, percentage }
}

export const clsx = (...classes: (string | undefined | boolean)[]) => {
  return classes.filter(Boolean).join(' ')
}
