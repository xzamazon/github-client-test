/**
 * Sample application for GitHub Client testing
 */

const { greet, calculateSum } = require('./utils');

function main() {
  console.log('🚀 GitHub Client Test Application');
  console.log('='.repeat(50));
  
  // Test greeting
  console.log(greet('GitHub Client'));
  
  // Test calculation
  const numbers = [1, 2, 3, 4, 5];
  const sum = calculateSum(numbers);
  console.log(`\nSum of ${numbers.join(', ')} = ${sum}`);
  
  console.log('\n✅ Application running successfully!');
}

// Run the application
if (require.main === module) {
  main();
}

module.exports = { main };
