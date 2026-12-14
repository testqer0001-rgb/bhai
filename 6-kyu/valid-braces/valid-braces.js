function validBraces(braces) {
  const stack = [];
  const matchingBraces = {
    ')': '(',
    ']': '[',
    '}': '{'
  };
​
  for (let char of braces) {
    // If it's an opening brace, push it onto the stack
    if (char === '(' || char === '[' || char === '{') {
      stack.push(char);
    } else {
      // If it's a closing brace, pop the last opening brace and check if it matches
      if (stack.pop() !== matchingBraces[char]) {
        return false;
      }
    }
  }
​
  // If the stack is empty, every opening brace had a valid closing brace
  return stack.length === 0;
}