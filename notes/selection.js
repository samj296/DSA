function selectionSort(arr){
    for(let i = 0; i < arr.length -1; i++){
        let smallestIndex = i; 
        //assuming position i is the smallest number and 
        // we will loop again and check if thats not the case then we will swap it
        for (let j = i + 1; j< arr.length; j++){
            if(arr[j]< arr[smallestIndex]){
                smallestIndex = j;
                
            };
        };

        if(smallestIndex !== i){
            let temp = arr[i];
            arr[i] = arr[smallestIndex];
            arr[smallestIndex] = temp
            console.log(arr)
        };
    };

    return arr;
};

console.log(selectionSort([8, 6, 7, 9, 13, 4]))