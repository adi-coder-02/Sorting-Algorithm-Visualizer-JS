// select all dom elements and store them in variables
const algorithmSelect = document.getElementById("algorithm-select");
const arraySize = document.getElementById("array-size");
const speedControl = document.getElementById("speed-control");
const generateArrayBtn = document.getElementById("generate-array");
const startSortingBtn = document.getElementById("start-sorting");
const resetBtn = document.getElementById("reset");
const visualizer = document.getElementById("visualizer");
const content = document.getElementById("content");

// global variables
let array = []; // Array to be sorted
let animationSpeed; // Speed of the animation in ms (default: 100ms)

// generate random array of given size
function generateRandomArray(size){
    array = [];
    for(let i = 0; i<size; i++){
        array.push(Math.floor((Math.random() * 100)+1));
    }
    // console.log(array);
    createBars();
    // bubbleSort();
}
//generateRandomArray(20);


// create bars for each element in the array
function createBars(){
    visualizer.innerHTML = "";
    array.forEach((value) =>{
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value}%`;
        visualizer.appendChild(bar);
    }
)}

// add event listeners to generate array button and speed control
generateArrayBtn.addEventListener("click", () =>{
    generateRandomArray(parseInt(arraySize.value));
})

speedControl.addEventListener("input", () =>{
    animationSpeed = 1000 / parseInt(speedControl.value);
    // console.log(animationSpeed);
})

// bubble sort
async function bubbleSort(){
    const bars = document.querySelectorAll(".bar");
    for(let i = 0; i < array.length - 1; i++){
        for(let j = 0; j < array.length - i - 1; j++){

            // change color of bars being compared
            bars[j].style.backgroundColor = "red";
            bars[j+1].style.backgroundColor = "red";

            if(array[j] > array[j+1]){
                [array[j], array[j+1]] = [array[j+1], array[j]];   // swap elements
                // change height of bars being swapped
                bars[j].style.height = `${array[j]}%`;
                bars[j+1].style.height = `${array[j+1]}%`;
            }

            await new Promise((resolve) => {
                setTimeout((resolve), animationSpeed);
            })

            // change color of bars back to original color
            bars[j].style.backgroundColor = "blue";
            bars[j + 1].style.backgroundColor = "blue";      
        }

        // change color of sorted bars to green
        bars[array.length - i - 1].style.backgroundColor = "green";
    }

    // change color of first bar to green
    bars[0].style.backgroundColor = "green";

    // for(let i = 0; i < array.length; i++){
    //     console.log(array[i]);
    // }
}   

// code for selection sort 

async function selectionSort() {
    const bars = document.querySelectorAll(".bar");
  
    for (let i = 0; i < array.length - 1; i++) {
      // Assume the first element is the minimum
      let minIndex = i;
      bars[minIndex].style.backgroundColor = "red"; // Highlight the current minimum
  
      for (let j = i + 1; j < array.length; j++) {
        bars[j].style.backgroundColor = "yellow"; // Highlight the current comparison
  
        await new Promise((resolve) => setTimeout(resolve, animationSpeed)); // Pause for animation
  
        if (array[j] < array[minIndex]) {
          // Reset the previous minimum's color
          if (minIndex !== i) bars[minIndex].style.backgroundColor = "blue";
  
          minIndex = j; // Update the minimum index
          bars[minIndex].style.backgroundColor = "red"; // Highlight the new minimum
        } else {
          bars[j].style.backgroundColor = "blue"; // Revert non-minimum elements
        }
      }
  
      // Swap the minimum element with the first unsorted element
      if (minIndex !== i) {
        [array[i], array[minIndex]] = [array[minIndex], array[i]];
        bars[i].style.height = `${array[i]}%`;
        bars[minIndex].style.height = `${array[minIndex]}%`;
      }
  
      // Mark the sorted element in green
      bars[i].style.backgroundColor = "green";
    }
  
    // Mark the last element as sorted
    bars[array.length - 1].style.backgroundColor = "green";
  }
  

// code for insertion sort

async function insertionSort() {
    const bars = document.querySelectorAll(".bar");
    for (let i = 1; i < array.length; i++) {
      let key = array[i];
      let j = i - 1;
  
      // Highlight the key element being inserted
      bars[i].style.backgroundColor = "red";
  
      // Shift elements of the sorted part of the array
      while (j >= 0 && array[j] > key) {
        // Highlight the comparison
        bars[j].style.backgroundColor = "yellow";
  
        array[j + 1] = array[j];
        bars[j + 1].style.height = `${array[j]}%`;
  
        await new Promise((resolve) => setTimeout(resolve, animationSpeed)); // Pause for animation
  
        // Reset the color of the current bar
        bars[j].style.backgroundColor = "blue";
        j--;
      }
  
      // Insert the key into the correct position
      array[j + 1] = key;
      bars[j + 1].style.height = `${key}%`;
  
      // Reset key element color
      bars[i].style.backgroundColor = "blue";
  
      // Mark the sorted part
      for (let k = 0; k <= i; k++) {
        bars[k].style.backgroundColor = "green";
      }
  
      await new Promise((resolve) => setTimeout(resolve, animationSpeed)); // Pause for animation
    }
  
    // Final pass: mark all elements as sorted
    for (let k = 0; k < array.length; k++) {
      bars[k].style.backgroundColor = "green";
    }
  }
  
// code for quick sort

async function quickSort(start = 0, end = array.length - 1) {
    if (start < end) {
      const pivotIndex = await partition(start, end);
  
      // Sort the left and right partitions recursively
      await quickSort(start, pivotIndex - 1);
      await quickSort(pivotIndex + 1, end);
    }
  
    // Highlight all elements as sorted when done
    if (start === 0 && end === array.length - 1) {
      const bars = document.querySelectorAll(".bar");
      for (let i = 0; i < bars.length; i++) {
        bars[i].style.backgroundColor = "green";
      }
    }
  }
  
  async function partition(start, end) {
    const bars = document.querySelectorAll(".bar");
    const pivotValue = array[end]; // Choose the last element as the pivot
    bars[end].style.backgroundColor = "red"; // Highlight the pivot
    let pivotIndex = start;
  
    for (let i = start; i < end; i++) {
      bars[i].style.backgroundColor = "yellow"; // Highlight current comparison
  
      await new Promise((resolve) => setTimeout(resolve, animationSpeed)); // Pause for animation
  
      if (array[i] < pivotValue) {
        // Swap elements
        [array[i], array[pivotIndex]] = [array[pivotIndex], array[i]];
  
        // Update bar heights
        bars[i].style.height = `${array[i]}%`;
        bars[pivotIndex].style.height = `${array[pivotIndex]}%`;
  
        // Move the pivot index forward
        pivotIndex++;
      }
  
      bars[i].style.backgroundColor = "blue"; // Revert bar color after comparison
    }
  
    // Swap pivot element to its correct position
    [array[pivotIndex], array[end]] = [array[end], array[pivotIndex]];
    bars[pivotIndex].style.height = `${array[pivotIndex]}%`;
    bars[end].style.height = `${array[end]}%`;
  
    bars[end].style.backgroundColor = "blue"; // Revert pivot color
    bars[pivotIndex].style.backgroundColor = "green"; // Mark the pivot as sorted
  
    return pivotIndex;
  }
  
//code for merge sort 

async function mergeSort(start = 0, end = array.length - 1) {
    if (start >= end) return;
  
    const mid = Math.floor((start + end) / 2);
  
    // Recursively sort both halves
    await mergeSort(start, mid);
    await mergeSort(mid + 1, end);
  
    // Merge the sorted halves
    await merge(start, mid, end);
  
    // Highlight the entire segment as sorted
    if (start === 0 && end === array.length - 1) {
      const bars = document.querySelectorAll(".bar");
      for (let i = 0; i < bars.length; i++) {
        bars[i].style.backgroundColor = "green";
      }
    }
  }
  
  async function merge(start, mid, end) {
    const bars = document.querySelectorAll(".bar");
  
    const left = array.slice(start, mid + 1); // Left subarray
    const right = array.slice(mid + 1, end + 1); // Right subarray
  
    let i = 0, j = 0, k = start;
  
    while (i < left.length && j < right.length) {
      bars[k].style.backgroundColor = "yellow"; // Highlight comparison
      await new Promise((resolve) => setTimeout(resolve, animationSpeed)); // Pause for animation
  
      if (left[i] <= right[j]) {
        array[k] = left[i];
        bars[k].style.height = `${left[i]}%`;
        i++;
      } else {
        array[k] = right[j];
        bars[k].style.height = `${right[j]}%`;
        j++;
      }
  
      k++;
    }
  
    // Add remaining elements from the left subarray
    while (i < left.length) {
      bars[k].style.backgroundColor = "yellow"; // Highlight addition
      await new Promise((resolve) => setTimeout(resolve, animationSpeed)); // Pause for animation
  
      array[k] = left[i];
      bars[k].style.height = `${left[i]}%`;
      i++;
      k++;
    }
  
    // Add remaining elements from the right subarray
    while (j < right.length) {
      bars[k].style.backgroundColor = "yellow"; // Highlight addition
      await new Promise((resolve) => setTimeout(resolve, animationSpeed)); // Pause for animation
  
      array[k] = right[j];
      bars[k].style.height = `${right[j]}%`;
      j++;
      k++;
    }
  
    // Reset colors for the current segment
    for (let x = start; x <= end; x++) {
      bars[x].style.backgroundColor = "blue"; // Reset to unsorted blue
    }
  }
  

// add event listener to start sorting button

algorithmSelect.addEventListener("change", () =>{
    if(algorithmSelect.value === "bubbleSort"){
        content.innerHTML = "Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.";
    }
})
algorithmSelect.addEventListener("change", () =>{
    if(algorithmSelect.value === "insertionSort"){
        content.innerHTML = "Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.";
    }
})
algorithmSelect.addEventListener("change", () =>{
    if(algorithmSelect.value === "selectionSort"){
        content.innerHTML = "Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.";
    }
})
algorithmSelect.addEventListener("change", () =>{
    if(algorithmSelect.value === "quickSort"){
        content.innerHTML = "Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.";
    }
})
algorithmSelect.addEventListener("change", () =>{
    if(algorithmSelect.value === "mergeSort"){
        content.innerHTML = "Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.";
    }
})
startSortingBtn.addEventListener("click", async () =>{
    const algorithm = algorithmSelect.value;
    disableButtons();
    if(algorithm === "bubbleSort"){
        await bubbleSort();
    }
    else if (algorithm === "insertionSort"){
        await insertionSort();    
    } 
    else if (algorithm === "selectionSort") {
        await selectionSort();
    }
    else if (algorithm === "quickSort") {
        await quickSort();
    }
    else if (algorithm === "mergeSort") {
        await mergeSort();
    }
    enableButtons();
    // enableButtons();
})

function disableButtons(){
    generateArrayBtn.disabled = true;
    startSortingBtn.disabled = true;
    resetBtn.disabled = true;
    arraySize.disabled = true;
}

function enableButtons(){
    generateArrayBtn.disabled = false;
    startSortingBtn.disabled = false;
    resetBtn.disabled = false;
    arraySize.disabled = false;
}

// reset button
resetBtn.addEventListener("click", () =>{
    generateRandomArray(arraySize.value);
    enableButtons();
})





  
  







