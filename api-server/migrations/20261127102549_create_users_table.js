
exports.up = async function(knex) {
    await knex.raw(`
        CREATE TABLE users (
            user_id int NOT NULL PRIMARY KEY
                GENERATED ALWAYS AS IDENTITY,
            username text NOT NULL UNIQUE,
            password_hash text NOT NULL
        );

        COMMENT ON TABLE users IS 'Người dùng';
        COMMENT ON COLUMN users.username IS 'Tên đăng nhập';
        COMMENT ON COLUMN users.password_hash IS 'Mật khẩu đã hash';
    `);
};

exports.down = async function(knex) {
    await knex.raw(`
        DROP TABLE users;
    `);
};
