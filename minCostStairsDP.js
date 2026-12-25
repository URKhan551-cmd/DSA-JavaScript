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
 const memo = Array.from(n).fill(0);
 
}
