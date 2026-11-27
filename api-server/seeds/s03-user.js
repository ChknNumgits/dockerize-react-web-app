const bcrypt = require('bcryptjs');

exports.seed = async function(knex) {
    const username = 'admin';
    const password = '123456';

    // Check whether the account already exists
    const existingUser = await knex('users')
        .where({ username })
        .first();

    if (existingUser) {
        console.log(`User "${username}" already exists. Skipping.`);
        return;
    }

    // Hash password before storing it
    const passwordHash = await bcrypt.hash(password, 10);

    await knex('users').insert({
        username: username,
        password_hash: passwordHash
    });

    console.log(`User "${username}" created successfully.`);
};