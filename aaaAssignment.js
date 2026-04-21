function greet(name) { 
 return name || "Guest"; 
} 
test('returns Guest when name is empty', () => { 
 // Arrange 
 const name ="";
 // Act 
 const result = greet(name); 
 // Assert 
 expect(result).toBe("Guest"); 
}); 


function toggle(value) { 
 return !value; 
}
test('toggles boolean value', () => {  // Arrange 
 const input = true; 
 // Act 
 const result =toggle(input); 
 // Assert 
 expect(result).toBe(false); 
}); 

function addItem(arr, item) { 
 arr.push(item); 
 return arr; 
} 
test('adds item to array', () => {  // Arrange 
 const arr = [56,57]; 
 // Act 
 const result = additem(arr,58); 
 // Assert 
 expect(result).toEqual([56,57,58]); }); 
 function removeItem(arr, item) {  return arr.filter(i => i !== item); } 
test('removes item from array', () => {  // Arrange 
 const arr = [2,3,4];
 // Act 
 const result =removeItem(arr,4); 
 // Assert 
 expect(result).toEqual([2,3]); 
}); 

function isValidPassword(password) { 
 return password.length >= 6; 
} 
test('returns true for valid password length', () => {  // Arrange 
 const password = 234567; 
 // Act 
 const result = isValidPassword(password); 
 // Assert 
 expect(result).toBe(true); 
}); 


//Assigment 

function isValidPassword(password) { 
 return password.length >= 6; 
}
test('returns true for valid password length', () => {  
//Positive:6 chars
// Arrange 
 const password = Lights; 
 // Act 
 const result = isValidPassword(password); 
 // Assert 
 expect(result).toBe(true); 
}); 

function isValidPassword(password) { 
 return password.length >= 6; 
}
test('returns true for valid password length', () => {  
//boundary:6 chars
// Arrange 
 const password = 234560; 
 // Act 
 const result = isValidPassword(password); 
 // Assert 
 expect(result).toBe(true); 
}); 

function isValidPassword(password) { 
 return password.length >= 6; 
}

test('returns false for invalid password length', () => {  

//Boundary:5 chars
// Arrange 
 const password = 24567; 
 // Act 
 const result = isValidPassword(password); 
 // Assert 
 expect(result).toBe(false); 
}); 

function isValidPassword(password) { 
 return password.length >= 6; 
}
test('returns false for blank spaces', () => {  

//Negative:Empty
// Arrange 
 const password ="   "; 
 // Act 
 const result = isValidPassword(password); 
 // Assert 
 expect(result).toBe(false); 
}); 


function isValidPassword(password) { 
 return password.length >= 6; 
}

test('returns false for empty password', () => {  
//Edge:spaces only
// Arrange 
 const password = "";
 // Act 
 const result = isValidPassword(password); 
 // Assert 
 expect(result).toBe(false); 
}); 

function containsWord(sentence, word) { 
     return sentence.includes(word); } 

test('returns true if sentence contains word', () => {
//Positive
// Arrange 
 const sentence= ("Welcome to Africa");
 const word=("Africa");
 // Act 
 const result =containsWord(sentence,word); 
 // Assert 
 expect(result).toBe(true); 
}); 

function containsWord(sentence, word) {  return sentence.includes(word); } 


test('returns false if sentence does not contains word', () => {

//Negative
// Arrange 
 const sentence= "Welcome to Africa";
 const word = "Europe"
 // Act 
 const result =containsWord(sentence,word); 
 // Assert 
 expect(result).toBe(false); 
}); 

function containsWord(sentence, word) { 
      return sentence.includes(word); } 


test('returns false if word is in a different case', () => {
//Edge:Case sensitivity
// Arrange 
 const sentence= "Welcome to Africa";
 const word="africa"
 // Act 
 const result =containsWord(sentence,word); 
 // Assert 
 expect(result).toBe(false); 
}); 

function containsWord(sentence, word) { 
      return sentence.includes(word); } 

test('returns true if word is an empty string', () => {
//Edge:word is an empty string
// Arrange 
 const sentence= ("Welcome to Africa ",  "" );
 const word="";
 // Act 
 const result =containsWord(sentence,word); 
 // Assert 
 expect(result).toBe(true); 
}); 


function containsWord(sentence, word) { 
      return sentence.includes(word); } 

test('returns true if word is at the start of sentence', () => {
//positive: word is at the start
// Arrange 
 const sentence="Coding is fun"
 const word="Coding";
 // Act 
 const result =containsWord(sentence,word); 
 // Assert 
 expect(result).toBe(true); 
}); 

function addItem(arr, item) { 
 arr.push(item); 
 return arr; 
} 
//Positive:Adding to an existing arr
test('adds item to array', () => {  
// Arrange 
 const arr = [1,2,3]; 

 // Act 
 const result = addItem(arr,4); 
 // Assert 
 expect(result).toEqual([1,2,3,4]); 
}); 

function addItem(arr, item) { 
 arr.push(item); nod
 return arr; 
} 
test('adds item to empty array', () => {  


// Arrange 
 const arr = []; 
 // Act 
 const result = addItem("mango"); 
 // Assert 
 expect(result).toEqual([mango]); }); 

 function addItem(arr, item) { 
 arr.push(item); 
 }
test('adds item null to array', () => {  
//Edge:Add to null

// Arrange 
 const arr = [1,2,]; 
 // Act 
 const result = addItem(arr,null); 
 // Assert 
expect(result).toEqual([1,2,null]); }); 

function addItem(arr, item) { 
 arr.push(item); 
 }
test('adds item null to array', () => {  

//Adding an object 

// Arrange 
 const arr = []; 
 // Act 
 const result = addItem(arr,{id: 1}); 
 // Assert 
expect(result).toEqual([{id:1}]); }); 

function addItem(arr, item) { 
 arr.push(item); 
 }
test('adds item null to array', () => {  
//Boundary: Length check
// Arrange 
 const arr = [1,2]; 
 // Act 
 const result = addItem(arr.lenth); 
 // Assert 
expect(result).toEqual(3); });











