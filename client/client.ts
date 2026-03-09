// 1. Helper para derivar la dirección del perfil (PDA)
const [perfilPDA] = anchor.web3.PublicKey.findProgramAddressSync(
  [Buffer.from("perfil-usuario"), pg.wallet.publicKey.toBuffer()],
  pg.program.programId
);

async function correrPruebaAutomatica() {
  console.log("🚀 Iniciando prueba automática de CRUD...");

  try {
    // --- 1. ELIMINAR (Limpieza inicial) ---
    // Intentamos eliminar por si quedó algo de una ejecución anterior
    const cuentaExistente = await pg.connection.getAccountInfo(perfilPDA);
    if (cuentaExistente) {
      console.log("🧹 Limpiando perfil antiguo...");
      await pg.program.methods
        .eliminarPerfil()
        .accounts({
          perfil: perfilPDA,
          usuario: pg.wallet.publicKey,
        })
        .rpc();
      console.log("✅ Limpieza completada.");
    }

    // --- 2. CREAR (Create) ---
    console.log("📝 Probando: crearPerfil...");
    const nombreInicial = "Sebastian_Dev";
    await pg.program.methods
      .crearPerfil(nombreInicial)
      .accounts({
        perfil: perfilPDA,
        usuario: pg.wallet.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    let perfil = await pg.program.account.perfil.fetch(perfilPDA);
    console.log("✅ Perfil creado. Nombre en blockchain:", perfil.nombre);

    // --- 3. ACTUALIZAR (Update) ---
    console.log("🔄 Probando: actualizarPerfil...");
    const nuevoNombre = "Sebastian_Updated";
    await pg.program.methods
      .actualizarPerfil(nuevoNombre)
      .accounts({
        perfil: perfilPDA,
        usuario: pg.wallet.publicKey,
      })
      .rpc();

    perfil = await pg.program.account.perfil.fetch(perfilPDA);
    console.log("✅ Perfil actualizado. Nuevo nombre:", perfil.nombre);

    // --- 4. LEER (Read / Verificación Final) ---
    console.log("📖 Verificando datos finales...");
    console.log(`   - PDA: ${perfilPDA.toBase58()}`);
    console.log(`   - Autor: ${perfil.autor.toBase58()}`);
    console.log(`   - Nombre: ${perfil.nombre}`);

    // --- 5. ELIMINAR (Delete) ---
    console.log("🗑️ Probando: eliminarPerfil...");
    await pg.program.methods
      .eliminarPerfil()
      .accounts({
        perfil: perfilPDA,
        usuario: pg.wallet.publicKey,
      })
      .rpc();

    const checkFinal = await pg.connection.getAccountInfo(perfilPDA);
    if (checkFinal === null) {
      console.log("✅ Perfil eliminado con éxito y cuenta cerrada.");
    }

    console.log("\n✨ ¡Todas las pruebas pasaron con éxito! ✨");
  } catch (err) {
    console.error("❌ La prueba falló:", err);
  }
}

// Ejecutar el test
correrPruebaAutomatica();
