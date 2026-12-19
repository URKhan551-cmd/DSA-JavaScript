Fibonacci sequence :
function fib(n) {
    if (n <= 1) {
        return n;
    }

    return fib(n - 1) + fib(n - 2);
}

console.log(fib(5)); // 5


// The recursive algorithm has many function calls, but those calls may represent a much smaller number of unique subproblems.

// This distinction is the foundation of DP optimization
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


e can add a counter.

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
