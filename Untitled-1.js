
function printList(arr){
  console.log(arr, arr.length);

  for(let i = 0; i < arr.length; i++){
    console.log(arr[i], i);
  }
}


let arr = ["james", "john", "tracy"];
printList(arr);
