Solana Profile CRUD (Anchor)
Programa en Solana para la gestión de perfiles de usuario mediante PDAs, optimizando el uso de espacio y seguridad en la red.

Funciones
Create: Inicializa perfil con init y reserva espacio.

Read: Consulta de datos on-chain mediante el cliente.

Update: Modificación del estado de la cuenta.

Delete: Cierre de cuenta con close para recuperación de Rent (SOL).

Especificaciones Técnicas
Semillas PDA: [b"perfil-usuario", usuario_pubkey]

Espacio en Cuenta: 94 bytes.

8 (Discriminador) + 32 (Pubkey) + 54 (String).

Framework: Anchor 0.30+

Ejecución en Client (Playground)
El script client.ts ejecuta un flujo automático:

Deriva la PDA.

Crea el registro (si no existe).

Actualiza el campo nombre.

Cierra la cuenta para liberar fondos.
