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

