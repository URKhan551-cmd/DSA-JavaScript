// Engineering insight: The problem isn't that Fibonacci has millions of unique calculations. 
// The problem is that the recursive execution strategy repeatedly explores the same dependencies

// This is where I want you to develop a deeper mental model.
// A recursion tree shows every function call.
// But a DP problem can often be represented as a directed graph of unique states.

// Now imagine merging all nodes that represent the same input.
// Instead of having multiple copies of fib(3), we keep one node representing that state.

// This is the idea behind bottom-up tabulation.
// The deeper insight: Memoization and tabulation are two ways of evaluating the same dependency graph.
// Memoization follows the graph from the requested state toward its dependencies.
// Tabulation follows an order in which dependencies are already available.

// MEMOIZATION: 

function fib(n, memo = {}) {
    if (n <= 1) {
        return n;
    }

    if (memo[n] !== undefined) {
        return memo[n];
    }

    memo[n] =
        fib(n - 1, memo) +
        fib(n - 2, memo);

    return memo[n];
}

console.log(fib(5));  // 5
console.log(fib(40)); // 102334155


// Let's inspect the number of calculations
// We can add a counter.


function fibWithStats(n) {
    const memo = {};
    let calculations = 0;
    let cacheHits = 0;

    function solve(n) {
        if (n <= 1) return n;

        if (memo[n] !== undefined) {
            cacheHits++;
            return memo[n];
        }

        calculations++;

        memo[n] =
            solve(n - 1) + solve(n - 2);

        return memo[n];
    }

    const result = solve(n);

    return {
        result,
        calculations,
        cacheHits
    };
}

console.log(fibWithStats(10));

{
    result: 55,
    calculations: 9,
    cacheHits: 7
}

// There are nine non-base states calculated once each, and seven subsequent cache hits.
// This is how we can measure whether caching is actually removing repeated work.

// . C++ implementation
// Let's implement the same approach using unordered_map.


#include <iostream>
#include <unordered_map>
using namespace std;

int fib(int n, unordered_map<int, int>& memo) {
    if (n <= 1) {
        return n;
    }

    if (memo.count(n)) {
        return memo[n];
    }

    memo[n] =
        fib(n - 1, memo) +
        fib(n - 2, memo);

    return memo[n];
}

int main() {
    unordered_map<int, int> memo;

    cout << fib(10, memo) << endl; // 55

    return 0;
}

