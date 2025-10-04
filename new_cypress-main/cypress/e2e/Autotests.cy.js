import * as main_page from "../locators/main_page.json";
import * as recovery_password_page from "../locators/recovery_password_page.json"
import * as result_page from "../locators/result_page.json"
import * as data from "../helpers/default_data.json"

describe('Проверка авторизации на сайте', function () {

 beforeEach('Начало теста', function () {
    cy.visit('/');
});

afterEach('Конец теста', function () {
    cy.get(result_page.close).should('be.visible');
 });

    it('Позитивный кейс авторизации', function () {
         cy.get(main_page.email).type(data.login);
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();
         cy.get(result_page.title).contains('Авторизация прошла успешно');
     })

     it('Проверка восстановления пароля', function () {
         cy.get(main_page.fogot_pass_btn).click();
         cy.get(recovery_password_page.email).type("login@example.com");
         cy.get(recovery_password_page.send_button).click();
         cy.get(result_page.title).contains('Успешно отправили пароль на e-mail');
     })    

     it('Привальный логин и НЕправильный пароль', function () {
         cy.get(main_page.email).type(data.login);
         cy.get(main_page.password).type('oshibka');
         cy.get(main_page.login_button).click();
         cy.get(result_page.title).contains('Такого логина или пароля нет');
     })    

      it('НЕправильный логин и правильный пароль', function () {
         cy.get(main_page.email).type('erman@dolnikov.ru');
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();
         cy.get(result_page.title).contains('Такого логина или пароля нет');
     }) 

      it('Ошибка валидации логина', function () {
         cy.get(main_page.email).type('germandolnikov.ru');
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();
         cy.get(result_page.title).contains('Нужно исправить проблему валидации');
     })         
     
      it('Регистр в логине', function () {
         cy.get(main_page.email).type('GerMan@Dolnikov.ru');
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();
         cy.get(result_page.title).contains('Авторизация прошла успешно');
     })      
 }) 