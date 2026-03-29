class Queue{
    constructor(){
        this.items = [];
    };
    // Add to the back
    enqueue(value){
        this.items.push(value);
    };

    //remove from the front
    dequeue(){
        if(this.isEmpty()){
            return "Queue is empty";
        };

        // array.shift() removes the first element from an array and returns that removed element.
        return this.items.shift();
    };

    // Look at the front items without removing it
    peek(){
        if(this.isEmpty()){
            return "Queue is empty";
        };
        return this.items[0];
    };

    // Check if has no items
    isEmpty(){
        // This will return true or false
        return this.items.length === 0;
    };

    // Get number of items
    size(){
        return this.items.length;
    };

    // Print the queue
    print(){
        console.log(this.items);
    };
};


const queue = new Queue();

queue.enqueue("Sam");
queue.enqueue("Shalom");
queue.enqueue("C");

queue.print();
console.log(`This is the deueue function: `);
console.log(queue.dequeue());
console.log(`This is the new queue`);
queue.print();
console.log(`This is the peek function - ${queue.peek()}`);
console.log(`This is the queue size - ${queue.size()}`);
console.log(`Is the queue empty - ${queue.isEmpty()}`);