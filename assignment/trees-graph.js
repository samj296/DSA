function maxDepthBfsMethod(root){
    // I will use the bfsTree find the depth of the tree
    if(!root) return 0;

    let queue = [root];
    let depth = 0
    while(queue.length > 0){
        let levelSize = queue.length; // number of nodes in this level
        
        for(let i = 0; i < levelSize; i++){
            let current = queue.shift();

            if(current.left) queue.push(current.left);
            if(current.right) queue.push(current.right);
        };
            depth++;
    };

    return depth

};

function maxDepthRecursive(node){
    if(!node) return 0;
    
    let left = maxDepthRecursive(node.left);
    let right = maxDepthRecursive(node.right);
    
    return Math.max(left, right) + 1;
};


function validatingValuePreOrder(node, value){
    if(!node) return false;

    if(node.value === value) return true;
    // true or true is true
    // true or false is false so validatingValuePreOrder will return true ar false
    // if true return true ↓
    
    if(validatingValuePreOrder(node.left, value)){
        return true; 
    };
    if(validatingValuePreOrder(node.right, value)){
        return true;
    };
    // one more way to write the same logic
    // return validatingValuePreOrder(node.left, value) || validatingValuePreOrder(node.right, value)
};

function validatingValueInOrder(node,value){
    if(!node) return false;

    // check left branch
    if(validatingValueInOrder(node.left, value)){
        return true;
    };

    // check current node
    if(node.value === value) return true;

    //check right branch
    if(validatingValueInOrder(node.right, value)){
        return true;
    };
};

function validatingValuePostOrder(node, value){
    if(!node) return false;

    
    if(validatingValuePostOrder(node.left, value)){
        return true;
    };
    if(validatingValuePostOrder(node.right, value)){
        return true;
    };
    if(node.value ===value) return true;
};