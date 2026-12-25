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
