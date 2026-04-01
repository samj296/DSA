class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    };
};

function reverseLinkedList(head){
    let previous = null;
    let current = head;

    while(current !== null){
        let nextNode = current.next;
        current.next = previous; //current.next will be null
        previous = current;
        current = nextNode;
    };

    return previous
};

let a = new Node(5);
let b = new Node(3);
let c = new Node(11);
let d = new Node(65);

a.next = b;
b.next = c;
c.next = d;

// Original: 5 → 3 → 11 → 65

let reversedHead = reverseLinkedList(a);
// Rsult: 65 → 11 → 3 → 5

function findMiddle(head){
    let slow = head;
    let fast = head;

    while(fast.next !== null && fast.next.next !== null){
        slow = slow.next;
        fast = fast.next.next; // by the time fast reach the end node slow will be at the midpoint
    };

    return slow;
};