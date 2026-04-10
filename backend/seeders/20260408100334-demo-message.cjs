'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   
    await queryInterface.bulkInsert('Messages', [{
      message: 'Bardzo ciekawa wiadomość z seeda'
    },
    {
      message: 'Jeszcze bardziej ciekawa wiadomość z seeda'
    },
    {
      message: 'Najbardziej ciekawa wiadomość z seeda'
    }
  ],{});
  
  },

  async down (queryInterface, Sequelize) {
    
     await queryInterface.bulkDelete('Messages', null, {});
     
  }
};
