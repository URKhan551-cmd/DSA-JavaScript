// i have an array cost, where cost[i] represent the cost of each stair.
// once i pay cost of climbing one stair or two stairs at once.
// we xan start from 0 or 1 index 

// to reach to the top stairs at min cost.

cost = [10,15,20];
output= 15;

// if i take a step i should look after prev one step answer.
// if i take two steps i should get i-2 previous two answer.

// Recursion approach 
function cost (nums){

  const n = nums.length;
function solve(i){
if(i === 0 || i === 1) return 0;

  let step1 = solve(i-1) + nums[i-1];
  let step2 = solve(i-2) + nums[i-2];

  
  return Math.min(step1, step2);
}

  return solve(n)
}


// approach Memoization 
// as an in memory cache.

input : stairs index
cache key : index
cache value : minimum cost

function memoization (cost){
 const n = cost.length;

  const dp = new Array(n + 1).fill(-1);
function solve2(i){
  if(i===0 || i===1) return 0;

  if(dp[i] !== -1){
    return dp[i];
  }

  let step1 = solve(i-1) + cost[i-1];
  let step2 = solve(i-2) + cost[i-2];

  dp[i] = Math.min(step1, step2);
  return dp[i];
}

  return solve(n);
}


// approach Tabulation bottom up

function tabulation (cost){
const n = cost.length;

  let dp = new Array(n+1).fill(0);

  dp[0] = 0;
  dp[1] = 0;

  for(let i=2; i<=n; i++){
   let step1 = dp[i-1] + cost[i-1];
    let step2 = dp[i-2] + cost[i-2];

    dp[i] = Math.mim(step1, step2);

  }

  return dp[n];
};

// approach Space Complexity Optimization 

function spaceOptimized (cost){

  const n = cost.length;

  let prev2 = 0;// dp[0]
  let prev1 = 0;  // dp[1]

  for(let i=2; i<=n; i++){
   let step1 = prev1 + cost[i-1];

  let step2 = prev2 + cost[i-2];

    let current = Math.min(step1, step2);

    prev2 = prev1;
    prev1 = current;
  }

  return prev1;
}
