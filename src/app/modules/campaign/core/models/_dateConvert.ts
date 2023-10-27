export const dateConvert = (date: string) => {
  const originalDate = new Date(date)
  return originalDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
