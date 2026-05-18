'use strict'

import { getContatos, getContato, postContato, putContato, deleteContato} from "./contatos.js"

const novoContato = {

    'nome': 'Israel Fujimoto',
    'celular': '11 94794-3268',
    'foto': 'https://img.freepik.com/psd-gratuitas/ilustracao-3d-de-avatar-ou-perfil-humano_23-2150671122.jpg',
    'email': 'fujimotoisrael@gmail.com',
    'endereco': 'Rua dos padres, 555',
    'cidade': 'Itapevi'

}

console.table(await putContato(7, novoContato))