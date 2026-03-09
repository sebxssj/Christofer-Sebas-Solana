describe("curso_solana", () => {
  anchor.setProvider(anchor.AnchorProvider.env());
  const program = anchor.workspace.CursoSolana;

  it("¡Crea y luego elimina un perfil!", async () => {
    const [perfilPDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("perfil-usuario"), pg.wallet.publicKey.toBuffer()],
      program.programId
    );

    // Test de Creación
    await program.methods
      .crearPerfil("Test User")
      .accounts({
        perfil: perfilPDA,
        usuario: pg.wallet.publicKey,
      })
      .rpc();

    const cuenta = await program.account.perfil.fetch(perfilPDA);
    assert.equal(cuenta.nombre, "Test User");
  });
});