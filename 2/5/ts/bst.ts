import { TreeNode } from './binary_tree_node.js';

export class BinaryTree<T> {
    private root: TreeNode<T> | null = null;

    insert(value: T): void {
        const newNode = new TreeNode(value);
        if (this.root === null) {
            this.root = newNode;
            return;
        }
        this.insertNode(this.root, newNode);
    }

    private insertNode(node: TreeNode<T>, newNode: TreeNode<T>): void {
        if (newNode.value < node.value) {
            if (node.left === null) {
                node.left = newNode;
            } else {
                this.insertNode(node.left, newNode);
            }
        } else if (newNode.value > node.value) {
            if (node.right === null) {
                node.right = newNode;
            } else {
                this.insertNode(node.right, newNode);
            }
        }
    }

    search(value: T): boolean {
        return this.searchNode(this.root, value);
    }

    private searchNode(node: TreeNode<T> | null, value: T): boolean {
        if (node === null) {
            return false;
        }
        if (value === node.value) {
            return true;
        }
        if (value < node.value) {
            return this.searchNode(node.left, value);
        } else {
            return this.searchNode(node.right, value);
        }
    }

    delete(value: T): boolean {
        if (!this.search(value)) {
            return false;
        }
        this.root = this.deleteNode(this.root, value);
        return true;
    }

    private deleteNode(node: TreeNode<T> | null, value: T): TreeNode<T> | null {
        if (node === null) {
            return null;
        }

        if (value < node.value) {
            node.left = this.deleteNode(node.left, value);
            return node;
        } else if (value > node.value) {
            node.right = this.deleteNode(node.right, value);
            return node;
        } else {
            if (node.left === null && node.right === null) {
                return null;
            }
            if (node.left === null) {
                return node.right;
            }
            if (node.right === null) {
                return node.left;
            }
            const minNode = this.findMin(node.right);
            node.value = minNode.value;
            node.right = this.deleteNode(node.right, minNode.value);
            return node;
        }
    }

    private findMin(node: TreeNode<T>): TreeNode<T> {
        let current = node;
        while (current.left !== null) {
            current = current.left;
        }
        return current;
    }

    update(oldValue: T, newValue: T): boolean {
        if (oldValue === newValue) {
            return true;
        }
        if (!this.search(oldValue)) {
            return false;
        }
        if (this.search(newValue)) {
            return false;
        }
        this.delete(oldValue);
        this.insert(newValue);
        return true;
    }

    height(): number {
        return this.calcHeight(this.root);
    }

    private calcHeight(node: TreeNode<T> | null): number {
        if (node === null) {
            return 0;
        }
        const leftHeight = this.calcHeight(node.left);
        const rightHeight = this.calcHeight(node.right);
        return Math.max(leftHeight, rightHeight) + 1;
    }

    inorder(): T[] {
        const result: T[] = [];
        this.inorderTraversal(this.root, result);
        return result;
    }

    private inorderTraversal(node: TreeNode<T> | null, result: T[]): void {
        if (node !== null) {
            this.inorderTraversal(node.left, result);
            result.push(node.value);
            this.inorderTraversal(node.right, result);
        }
    }
}