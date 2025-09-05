// teste na calculadora de desconto
    const {somarDoisNumeros} = require('../src/calculadora');
    const {expect} = require('chai');
 
describe('Testes da Função de Soma', function (){
    it ('A função deve ser capaz de somar dois numeros positivos', function () {
        const resultadoDaSoma = somarDoisNumeros(5, 2); 
        expect (resultadoDaSoma).to.equal(7);
    });

    it ('A função deve ser capaz de somar dois numeros negativps', function () {
        const resultadoDaSoma = somarDoisNumeros(-5, -2); 
        expect (resultadoDaSoma).to.equal(-7);
    });

    it ('A função deve ser capaz de somar dois numeros um positivos e um negativo', function () {
        const resultadoDaSoma = somarDoisNumeros(-20, 50); 
        expect (resultadoDaSoma).to.equal(30);
    });


});