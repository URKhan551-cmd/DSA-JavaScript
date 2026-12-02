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
