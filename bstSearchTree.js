const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}


// Build a Node class/factory. It should have an attribute for the data 
// it stores as well as its left and right children.

// Build a Tree class/factory which accepts an array when initialized. 
// The Tree class should have a root attribute, which uses the return 
//value of buildTree() which you’ll write next.

// Write a buildTree(array) function that takes an array of numbers (e.g., 
[1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]
// ) and turns it into a balanced binary tree full of Node objects appropriately 
// placed (don’t forget to sort and remove duplicates!). 
// The buildTree() function should return the level-0 root node. 
// You can make this function private (either through using class syntax privacy 
// features or by not including it in your factory’s return object), 
// and just call it for initializing the value of the root node.
