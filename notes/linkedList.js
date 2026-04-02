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

function hasCycle(head){
    let slow = head;
    let fast = head;

    while(fast !== null && fast.next !== null){
        slow = slow.nextl;
        fast = fast.next.next;

        if(slow === fast){
            return true; // If they are equal that means the fast is circled back and hence it is a cycle
        };
    };
        return false; // if the loop ended and reached at this point that means this is not a cycle
};

function removeAllDuplicates(head){
    let counts = {}; // this will hold the counts we will match with the KeyValue which node is 
                    // repeated and how many times it is repeated
    let current = head;

    while(current !== null){
        if(counts[current.value] === undefined){
            counts[current.value] = 1; // if its undefined that means that is the first count
        }else {
            counts[current.value]++;
        };
        current = current.next;
    };

    // Build new list with only unique values
    let dummy = new Node(0);
    let tail = dummy;

    current = head;

    while(current !== null){
        if(counts[current.value] === 1){
            tail.next = new Node(current.value);
            tail = tail.next; // This way tail will be always the last node
        };

        current = current.next;
    };
    return dummy.next; // dummy was just a placeholder and this way we are returning the actual head
};