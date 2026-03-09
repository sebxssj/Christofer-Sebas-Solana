use anchor_lang::prelude::*;

declare_id!("Cuent4_D3_Tu_Programa_Se_Genera_Al_Hacer_Build");

#[program]
pub mod curso_solana {
    use super::*;

    pub fn crear_perfil(ctx: Context<CrearPerfil>, nombre: String) -> Result<()> {
        let perfil = &mut ctx.accounts.perfil;
        perfil.nombre = nombre;
        perfil.autor = *ctx.accounts.usuario.key;
        msg!("Perfil creado con éxito para: {}", perfil.nombre);
        Ok(())
    }

    pub fn actualizar_perfil(ctx: Context<ActualizarPerfil>, nuevo_nombre: String) -> Result<()> {
        let perfil = &mut ctx.accounts.perfil;
        perfil.nombre = nuevo_nombre;
        msg!("Perfil actualizado!");
        Ok(())
    }

    pub fn eliminar_perfil(_ctx: Context<EliminarPerfil>) -> Result<()> {
        msg!("Perfil eliminado y SOL recuperados.");
        Ok(())
    }
}

#[derive(Accounts)]
pub struct CrearPerfil<'info> {
    #[account(
        init, 
        payer = usuario, 
        space = 8 + 32 + 4 + 50, // Discriminador + Pubkey + String(largo + contenido)
        seeds = [b"perfil-usuario", usuario.key().as_ref()], 
        bump
    )]
    pub perfil: Account<'info, Perfil>,
    #[account(mut)]
    pub usuario: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct ActualizarPerfil<'info> {
    #[account(mut, seeds = [b"perfil-usuario", usuario.key().as_ref()], bump)]
    pub perfil: Account<'info, Perfil>,
    pub usuario: Signer<'info>,
}

#[derive(Accounts)]
pub struct EliminarPerfil<'info> {
    #[account(
        mut, 
        close = usuario, 
        seeds = [b"perfil-usuario", usuario.key().as_ref()], 
        bump
    )]
    pub perfil: Account<'info, Perfil>,
    #[account(mut)]
    pub usuario: Signer<'info>,
}

#[account]
pub struct Perfil {
    pub autor: Pubkey,
    pub nombre: String,
}