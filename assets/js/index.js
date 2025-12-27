/*Simulación de Funciones de API*/

const obtenerUsuario = (id, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!id) {
      callback('Error: ID de usuario no proporcionado.', null);
      return;
    }
    console.log(`Buscando usuario con ID: ${id}...`);
    const usuario = { id: id, nombre: 'John Doe', email: 'john.doe@example.com' };
    callback(null, usuario);
  }, demora);
};

const obtenerPosts = (userId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!userId) {
      callback('Error: ID de usuario no proporcionado para buscar posts.', null);
      return;
    }
    console.log(`Buscando posts del usuario con ID: ${userId}...`);
    const posts = [
      { id: 101, titulo: 'Primer post', contenido: 'Que buena clase' },
      { id: 102, titulo: 'Segundo post', contenido: 'Este es un muy buen ejercicio' }
    ];
    callback(null, posts);
  }, demora);
};

const obtenerComentarios = (postId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!postId) {
      callback('Error: ID de post no proporcionado para buscar comentarios.', null);
      return;
    }
    console.log(`Buscando comentarios del post con ID: ${postId}...`);
    const comentarios = [
      { id: 1, texto: '¡Excelente post!' },
      { id: 2, texto: 'Muy informativo, gracias.' },
      { id: 3, texto: 'Me ayudó mucho.' }
    ];
    callback(null, comentarios);
  }, demora);
};

// ====================== PARTE 1: CALLBACKS ======================
console.log('\n=== PARTE 1: Solución con Callbacks ===\n');

obtenerUsuario(1, (errorUsuario, usuario) => {
  if (errorUsuario) {
    console.error('Error:', errorUsuario);
    return;
  }
  console.log('Usuario obtenido:', usuario);

  obtenerPosts(usuario.id, (errorPosts, posts) => {
    if (errorPosts) {
      console.error('Error:', errorPosts);
      return;
    }
    console.log('Posts obtenidos:', posts);

    obtenerComentarios(posts[0].id, (errorComentarios, comentarios) => {
      if (errorComentarios) {
        console.error('Error:', errorComentarios);
        return;
      }
      console.log('Comentarios del primer post:', comentarios);
    });
  });
});

// ====================== PARTE 2: PROMESAS ======================
const obtenerUsuarioPromesa = (id) => {
  return new Promise((resolve, reject) => {
    const demora = Math.random() * 1000 + 500;
    setTimeout(() => {
      if (!id) return reject('Error: ID de usuario no proporcionado.');
      console.log(`Buscando usuario con ID: ${id}...`);
      const usuario = { id: id, nombre: 'John Doe', email: 'john.doe@example.com' };
      resolve(usuario);
    }, demora);
  });
};

const obtenerPostsPromesa = (userId) => {
  return new Promise((resolve, reject) => {
    const demora = Math.random() * 1000 + 500;
    setTimeout(() => {
      if (!userId) return reject('Error: ID de usuario no proporcionado para posts.');
      console.log(`Buscando posts del usuario con ID: ${userId}...`);
      const posts = [
        { id: 101, titulo: 'Primer Post de Promesas', contenido: 'Promesa 1' },
        { id: 102, titulo: 'Segundo Post de Promesas', contenido: 'Promesa 2' }
      ];
      resolve(posts);
    }, demora);
  });
};

const obtenerComentariosPromesa = (postId) => {
  return new Promise((resolve, reject) => {
    const demora = Math.random() * 1000 + 500;
    setTimeout(() => {
      if (!postId) return reject('Error: ID de post no proporcionado.');
      console.log(`Buscando comentarios del post con ID: ${postId}...`);
      const comentarios = [
        { id: 1, texto: '¡Excelente post!' },
        { id: 2, texto: 'Muy informativo, gracias.' },
        { id: 3, texto: 'Me ayudó mucho.' }
      ];
      resolve(comentarios);
    }, demora);
  });
};

// Ejecutamos la Parte 2 después de un tiempo para no mezclar salidas
setTimeout(() => {
  console.log('=== PARTE 2: Solución con Promesas ===\n');

  obtenerUsuarioPromesa(1)
    .then(usuario => {
      console.log('Usuario obtenido:', usuario);
      return obtenerPostsPromesa(usuario.id);
    })
    .then(posts => {
      console.log('Posts obtenidos:', posts);
      return obtenerComentariosPromesa(posts[0].id);
    })
    .then(comentarios => {
      console.log('Comentarios del primer post:', comentarios);
    })
    .catch(error => {
      console.error('Ha ocurrido un error en Promesas:', error);
    });
}, 4000);

// ====================== PARTE 3: ASYNC/AWAIT ======================
async function mostrarPerfilDeUsuario() {
  console.log('=== PARTE 3: Solución con Async/Await ===\n');

  try {
    const usuario = await obtenerUsuarioPromesa(1);
    console.log('Usuario obtenido:', usuario);

    const posts = await obtenerPostsPromesa(usuario.id);
    console.log('Posts obtenidos:', posts);

    const comentarios = await obtenerComentariosPromesa(posts[0].id);
    console.log('Comentarios del primer post:', comentarios);

  } catch (error) {
    console.error('Error en async/await:', error);
  }
}

// Ejecutamos la Parte 3 más tarde para mantener el orden visual
setTimeout(mostrarPerfilDeUsuario, 9000);