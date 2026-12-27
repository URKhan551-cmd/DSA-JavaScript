function minCodyStairs(cost){
 const n = cost.length;
  function solve(i){
    // reached or crossed the top 
    if(i>=n){
      return 0;
    }

    const step1 = solve(i+1);
    const step2 = solve(i+2);

  return  cost[i] + Math.min(step1, step2);
  }
 
  return Math.min(solve(0), solve(1));
}

// memoization 
function minCostStairsMemo(cost){
 const n = cost.length;
 const memo = new Array.fill(-1);

 function solve(i){
  if(i>=n){
    return 0;
  }
if(memo[i] !== -1){
return memo[i];
}

  const solve1 = solve(i+1);
  const solve= solve(i+2);

  
  memo[i] = cost[i] + Math.min(solve1, solve2p);
  return memo[i];
 }

 return Math.min(solve(0), solve(1));
}




// tabulation 
function minCostStairsTabu(cost){
 const n = cost.length;
 const dp = new Array(n + 2).fill(0);

 for(let i = n-1; i>=0; i--){

  dp[i] = cost[i] + Math.min(dp[i+1], dp[i+2])
 }
 return Math.min(dp[0], dp[1]);
}



// Space Optimization 

function minCostClimbingStairs(cost) {
    const n = cost.length;

    let next1 = 0;
    let next2 = 0;

    for (let i = n - 1; i >= 0; i--) {
        const current = cost[i] + Math.min(
            next1,
            next2
        );

        next2 = next1;
        next1 = current;
    }

    return Math.min(next1, next2);
}


console.log(minCostClimbingStairs([10, 15])); 
// 10

console.log(minCostClimbingStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]));
// 6

console.log(minCostClimbingStairs([0, 0, 0]));
// 0

console.log(minCostClimbingStairs([10, 15, 20]));
// 15
