export default function fibonacci(n){
    const result = [1, 1]
    for (let i = 2; i < n; i++){
        result[i] = result[i - 1] + result[i - 2]
    }
    return result
}
console.log(fibonacci(5));


