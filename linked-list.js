class LinkedList {
    constructor() {
        this.nodeHead = null;
    };

    append(value) {
        const appendedNode = new Node(value);
        if (this.nodeHead === null) {
            this.nodeHead = appendedNode;
        } else {
            this.tail.next = appendedNode;
        }
    };

    prepend(value) {
        const newNode = new Node(value);
        newNode.next = this.nodeHead;
        this.nodeHead = newNode;
    };

    get size() {
        let count = 0;
        let current = this.nodeHead;
        while (current !== null) {
            count++;
            current = current.next;
        }
        return count;
    };

    get head() {
        const newHead = this.nodeHead;
        return newHead;
    };

    get tail() {
        let current = this.nodeHead;
        while (current.next !== null) {
            current = current.next;
        }
        return current;
    };

    at(index) {
        let count = 0;
        let currentNode = this.headNode;
        while (currentNode !== null) {
            if (index === count) {
                return currentNode.value;
            }
            count += 1
            currentNode = currentNode.next;
        }
    };

    pop() {
        let firstNode = this.head;
        // if the list is empty, return undefined
        if (this.nodeHead === null) {
            // save the first node
            return undefined;
        }
        // point the list's first-node field at saved node's next
        this.nodeHead = firstNode.next;
        // return the saved node's value
        return firstNode;
    };

    contains(value) {
        let currNode = this.head;
        if (value = currNode) {
            return true;
        } else {
            currNode++
        }
    };

    findIndex(value) {
        let currIndex = 0;
        let pointer = this.head;
        while (pointer !== null) {
            if (value === pointer.value) {
                return currIndex;
            }
            pointer = pointer.next;
            currIndex += 1;
        }
        return -1;
    };

    toString() {
        let nodeString = '';
        let pointer = this.nodeHead;
        while (pointer !== null) {
            nodeString += `${pointer.value}`;
            pointer = pointer.next;
        }
        return nodeString;
    }
}

class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

const newList = new LinkedList();
newList.append(6);
newList.append(9);
newList.append(4);
newList.append(6);

console.log(newList.findIndex(4));