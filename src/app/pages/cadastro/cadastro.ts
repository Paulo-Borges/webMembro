import { Component, inject } from '@angular/core';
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

  private usuarioService = inject(UsuarioService)

  criarMembro(membro: MembroListar) {
    this.usuarioService.criarMembro(membro).subscribe(response => {
      console.log(response)
    })
  }
  
}
