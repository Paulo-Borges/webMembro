import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MembroForm } from '../../componentes/membro-form/membro-form';
import { MembroListar } from '../../Models/Membro';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-cadastro',
  imports: [MembroForm],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {

  private usuarioService = inject(UsuarioService);
  private router = inject(Router);

  criarMembro(membro: MembroListar) {
    this.usuarioService.criarMembro(membro).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Erro ao cadastrar membro:', err);
      },
    });
  }
  
}
