let result = "";
const length = 7;

for (let i = 1; i <= length; i++) {
   result += '\n';
   for (let j = 0; j < i; j++) {
      result += '*';
   }
}

console.log(result);