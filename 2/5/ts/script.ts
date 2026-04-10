import { BinaryTree } from './bst.js';

const tree = new BinaryTree<number>();

tree.insert(50);
tree.insert(30);
tree.insert(80);
tree.insert(20);
tree.insert(40);
tree.insert(70);
tree.insert(90);

console.log('Inorder:', tree.inorder());
console.log('Height:', tree.height());

console.log('Search 40:', tree.search(40));
console.log('Search 100:', tree.search(100));

tree.delete(30);
console.log('After delete 30:', tree.inorder());

tree.update(40, 45);
console.log('After update 40→45:', tree.inorder());

console.log('Height:', tree.height());