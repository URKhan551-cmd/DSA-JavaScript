// the frog has been on the 0place he can jump i + 1. or he can jump i+2
// jump i +1 get the results store and do check if jump i +2 compare two get the minimum and place it on that i position

// Recursion Brute force approach 
function frogJump(heights){
 const n = heights.length;

  function solve(i){
   if(i === 0) return 0;
  const oneStep = solve(i-1) + Math.abs(heights[i] - heights[i - 1]);
    let twoStep = Infinity;

    if(i > 1){
      twoStep = solve
    }
    
  }
  solve()
}
