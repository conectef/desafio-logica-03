const usuarios =  [
    {
        nome: 'Maria',
        email: 'maria@gmail.com'
    },
    {
        nome: 'Mercia',
        email: 'mercia@gmail.com'
    },
    {
        nome: 'Thiago',
        email: 'thiago@gmail.com'
    },
    {
        nome: 'Bill',
        email: 'bill@gmail.com'
    }

];

function retonarUsuarios(){
    return usuarios;
}

function adicionarNovoUsuario(usuario) {
    usuarios.push(usuario);
}

module.exports = {
    retonarUsuarios, adicionarNovoUsuario
}