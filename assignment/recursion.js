// //Quick sort

// const numList = [15,20, 3, 5 , 19, 1];

// //solution

// function quickSort(arr){
//     const base = arr[0];
//     // arrays to hold the smaller and the larger values
//     const left = []; // for smaller number
//     const right = []; // larger number

//     // partition the array
//     for(let i = 1; i <arr.length; i++){
//         if(arr[i]< base){
//             left.push(arr[i]); //number is smaller than the base
//         }else{
//             right.push(arr[i]);
//         };
//     };

//     // recursive sort left and right then combines

//     return [...quickSort(left), base, ...quickSort(right)];
// };

// console.log(quickSort(numList));


function quickSortWithLoop(arr){
   
};

function forLoopForQuikSort(arr){
    let base = arr[0];
    const left = [];  //if the number is smaller than the base then push it to left
    const right = []; // if the number is greater than the base then push it to right
    

    for(let i = 1; i<arr.length-1; i++){
        if(base<arr[i]){
            right.push(arr[i]);
        }else{
            left.push(arr[i]);
        };
    }

    return {left, base, right}
};

// This is to understand How the .pop() works
// const array = [[20, 25 , 23], [26, 85, 45] ];
// console.log(`This is the original array`)
// console.log(array);

// const newArray = array.pop();
// console.log(`This is the new array`)
// console.log(newArray);