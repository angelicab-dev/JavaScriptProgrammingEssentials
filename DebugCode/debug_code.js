

    
function performMultiplication() {
        // Get user input from input fields
        	
let num1 = parseInt(document.getElementById('input1').value);
let num2 = parseInt(document.getElementById('input2').value);

        // Check if inputs are valid numbers
        if (!isNaN(num1) && !isNaN(num2)) {
        // Perform the operation

       
                let resultMultiply = multiply(num1, num2);
                    
                // Display the result
                displayResult(resultMultiply);                    
  
                    } else {
                        displayResult('Please enter valid numbers');
                    }
                }


function performDivision() {
            // Get user input from input fields    
            let num1 = parseInt(document.getElementById('input1').value);
            let num2 = parseInt(document.getElementById('input2').value);
            
                // Check if inputs are valid numbers
                if (!isNaN(num1) && !isNaN(num2)) {
                
                    // Perform the operation
                    let resultDivision = divide(num1, num2);
                                
                    // Display the result
                    displayResult(resultDivision);                    
              
                } else {
                    displayResult('Please enter valid numbers');
                                }
            }

function performAddition() {
                    // Get user input from input fields    
                    let num1 = parseInt(document.getElementById('input1').value);
                    let num2 = parseInt(document.getElementById('input2').value);
                    
                        // Check if inputs are valid numbers
                        if (!isNaN(num1) && !isNaN(num2)) {
                        
                            // Perform the operation
                            let resultAdd = add(num1, num2);
                                        
                            // Display the result
                            displayResult(resultAdd);                    
                      
                        } else {
                            displayResult('Please enter valid numbers');
                                        }
                    }

                    function performSubtraction() {
                                        // Get user input from input fields    
                                        let num1 = parseInt(document.getElementById('input1').value);
                                        let num2 = parseInt(document.getElementById('input2').value);
                                        
                                            // Check if inputs are valid numbers
                                            if (!isNaN(num1) && !isNaN(num2)) {
                                            
                                                // Perform the operation
                                                let resultSubtract = subtract(num1, num2);
                                                            
                                                // Display the result
                                                displayResult(resultSubtract);                    
                                          
                                            } else {
                                                displayResult('Please enter valid numbers');
                                                            }
                                        }



    
                function multiply(a, b) {
                    // Introduce a debugger statement to pause execution
                    debugger;
    
                    // Multiply the numbers
                    return a * b;
                }                
                function divide(a, b) {
                    // Introduce a debugger statement to pause execution
                    debugger;
    
                    // Multiply the numbers
                    return a / b;
                }
                function add(a, b) {
                    // Introduce a debugger statement to pause execution
                    debugger;
    
                    // Multiply the numbers
                    return a + b;
                }
                function subtract(a, b) {
                    // Introduce a debugger statement to pause execution
                    debugger;
    
                    // Multiply the numbers
                    return a - b;
                }

    
                function displayResult(result) {
                    // Display the result in the paragraph element
                    const resultElement = document.getElementById('result');
                    resultElement.textContent = `The result is: ${result}`;
                }
            
    