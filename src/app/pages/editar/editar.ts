import { Component, inject, OnInit } from '@angular/core';
import { MembroForm } from '../../componentes/membro-form/membro-form';
import { UsuarioService } from '../../services/usuario-service';
import { ActivatedRoute, Router } from '@angular/router';
import { MembroListar } from '../../Models/Membro';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-editar',
  imports: [MembroForm, CommonModule],
  templateUrl: './editar.html',
  styleUrl: './editar.css',
})
export class Editar implements OnInit {

  btnAcao = "Editar"
  descTitulo = "Editar Usuarios"
 
  membro!: MembroListar
  private usuarioService = inject(UsuarioService)
  private router = inject(Router)
  private route = inject(ActivatedRoute)


  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'))

    this.usuarioService.GetMembroId(id).subscribe(response => {
        this.membro = response.dados
    })
  }
}



