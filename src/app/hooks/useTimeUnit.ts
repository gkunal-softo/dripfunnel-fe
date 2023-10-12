export const useTimeUnit = () => {
  const getTimeUnit = (time: number | undefined) => {
    if (time) {
      if (time >= 0 && time <= 11) {
        return `${time === 0 ? 12 : time} AM`
      } else if (time >= 12 && time <= 23) {
        return `${time === 12 ? 12 : time - 12} PM`
      } else {
        return 'Invalid Hour'
      }
    }
  }
  return {getTimeUnit}
}
