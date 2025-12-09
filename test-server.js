require('dotenv').config();
require('ts-node/register');
require('tsconfig-paths/register');

try {
    require('./src/server.ts');
} catch (error) {
    console.error('ERROR:', error.message);
    console.error('STACK:', error.stack);
}
