class Stack{
    constructor(){
        this.items = [];
    };

    // Add to the top
    push(value){
        this.items.push(value);
    };

    //remove from the top
    pop(){
        if(this.isEmpty()){
            return "Stack is empty";
        };

        return this.items.pop();
    };

    //look at the top item wihtout removing it
    peek(){
        if(this.isEmpty()){
            return "Stack is empty";
        };

        return this.items[this.items.length - 1]; //length of 5 then 4th position of the array starting from 0
    };

    isEmpty(){
        return this.items.length === 0;
    };

    size(){
        return this.items.length;
    };

    print(){
        console.log(this.items);
    };

};

const stack = new Stack();

stack.push(30);
stack.push(40);
stack.push(60);

stack.print();
console.log(stack.pop());
stack.print();
console.log(stack.peek());

console.log(stack.size());
console.log(stack.isEmpty());
