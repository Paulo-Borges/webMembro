import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UsuarioService } from '../../services/usuario-service';
import { MembroListar } from '../../Models/Membro';

@Component({
  selector: 'app-detalhes',
  imports: [RouterLink],
  templateUrl: './detalhes.html',
  styleUrl: './detalhes.css',
})
export class Detalhes implements OnInit {

  private usuarioService = inject(UsuarioService);
  private route = inject(ActivatedRoute);

  membro = signal<MembroListar | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.usuarioService.GetMembroId(id).subscribe({
      next: (response) => {
        this.membro.set(response.dados);
      },
      error: (err) => {
        console.error('Erro ao buscar membro:', err);
      },
    });
  }
}
