'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Insert a demo user
    await queryInterface.bulkInsert('User', [
      {
        name: 'Demo User',
        email: 'demo@example.com',
        password: 'demo',
        createdAt: Sequelize.literal('NOW()'),
      },
    ]);

    // Fetch inserted user id
    const users = await queryInterface.sequelize.query(
      `SELECT id FROM "User" WHERE email = 'demo@example.com' LIMIT 1;`
    );
    const insertedUserId = users && users[0] && users[0][0] ? users[0][0].id : null;

    // Insert a demo post
    await queryInterface.bulkInsert('Post', [
      {
        title: 'Welcome to DevBlog',
        content: 'This is a seeded post to verify the application.',
        createdAt: Sequelize.literal('NOW()'),
        updatedAt: Sequelize.literal('NOW()'),
        authorId: insertedUserId,
      },
    ]);

    // Fetch inserted post id
    const posts = await queryInterface.sequelize.query(
      `SELECT id FROM "Post" WHERE title = 'Welcome to DevBlog' LIMIT 1;`
    );
    const insertedPostId = posts && posts[0] && posts[0][0] ? posts[0][0].id : null;

    // Insert a demo comment
    await queryInterface.bulkInsert('Comment', [
      {
        content: 'Great project!',
        createdAt: Sequelize.literal('NOW()'),
        postId: insertedPostId,
        authorId: insertedUserId,
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Comment', { content: 'Great project!' });
    await queryInterface.bulkDelete('Post', { title: 'Welcome to DevBlog' });
    await queryInterface.bulkDelete('User', { email: 'demo@example.com' });
  },
};
