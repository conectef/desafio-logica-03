const { retonarUsuarios, adicionarNovoUsuario } = require('../src/gerenciarUsuarios');
const { expect } = require('chai');

describe('Testar as funções de Gestão de Usuários', function () {
    it('Validar que posso adcionar um novo nome de usuário na lista', function (){
        adicionarNovoUsuario({
            nome: 'Maria',
            email: 'maria@gmail.com'
        });
        const listaDeUsuarios = retonarUsuarios();
        expect(listaDeUsuarios.at(-1)).to.eql({
            nome: 'Maria',
            email: 'maria@gmail.com'
        });
    });

    it('Deve listar os usuários da lista inicialmente', function () {
        const lista = retonarUsuarios();
        expect(lista.length).to.equal(5);
    });

});
