import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { UsuarioService } from '../../services/usuario-service';
import { MembroListar } from '../../Models/Membro';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
 

  membros: MembroListar[] = [];
  membrosGeral: MembroListar[] = [];

  private cdr = inject(ChangeDetectorRef)
  private serviceUsuario = inject(UsuarioService)


  ngOnInit(): void {
    this.serviceUsuario.GetMembros().subscribe({
      next: (response) => {
        const dados = response.dados || [];

        // Usando forEach de forma segura
        dados.forEach((item) => {
          if (item.dataDeCriacao) {
            item.dataDeCriacao = new Date(item.dataDeCriacao).toLocaleDateString('pt-BR');
          }
          if (item.dataDeAlteracao) {
            item.dataDeAlteracao = new Date(item.dataDeAlteracao).toLocaleDateString('pt-BR');
          }
        });
        
        // Atribuindo a nova array tratada
        this.membros = [...dados];
        this.membrosGeral = [...dados];

        // Força o Angular a renderizar a tabela com os novos dados
        this.cdr.detectChanges()
      },
      error: (err) => {
        console.error('Erro ao buscar membros no F5:', err);
      }
    });
  }


  search(event: Event) {
    const target = event.target as HTMLInputElement;
    const value = target.value.toLocaleLowerCase()
   

    this.membros = this.membrosGeral.filter(membro => {
      return membro.nome.toLocaleLowerCase().includes(value);
    })
  }

  deletar(id: number | undefined) {
    this.serviceUsuario.DeletarMembro(id).subscribe(response => {
      console.log(response)
      window.location.reload()
    })
  }

}
