const bcrypt = require('bcrypt')
const readline = require('readline')

const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout
})

rl.question('Password: ', async (password) => {
	rl.close()
    try{
        const hash = await bcrypt.hash(password, 10)
	    console.log('Hashed password: ', hash)
    }
    catch(err){
        console.error('Error hashing password:', err)
    }
})

// node index
