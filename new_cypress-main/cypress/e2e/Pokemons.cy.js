describe('Проверяем покупку аватара', function () {

    it('Тест на покупку нового аватара для тренера', function () {
         cy.visit('https://pokemonbattle.ru/');
         cy.get('#k_email').type('USER_LOGIN');
         cy.get('#k_password').type('USER_PASSWORD');
         cy.get('.MuiButton-root').click();
         cy.wait(2000);
         cy.get('.header_card_trainer').click();
         cy.wait(2000);
         cy.get('[data-qa="shop"]').click();
         cy.get('.available > button').first().click();
         cy.get('.card_number').type('4627100101654724');
         cy.get('.card_csv').type('125');
         cy.get('.card_date').type('1127');
         cy.get('.card_name').type('Card Name');
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();
         cy.get('.threeds_number').type('56456');
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();
     })
 }) 