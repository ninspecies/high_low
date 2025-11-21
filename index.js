function highAndLow(numbers){
  let arr = numbers.split(" ")
  let high = Math.max(...arr)
  let low = Math.min(...arr)
  let str = `${high} ${low}`
  return str
}