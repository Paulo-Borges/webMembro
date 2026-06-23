import { Component, effect, EventEmitter, input, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { MembroListar } from '../../Models/Membro';

@Component({
  selector: 'app-membro-form',
  imports: [RouterLink, FormsModule, ReactiveFormsModule],
  templateUrl: './membro-form.html',
  styleUrl: './membro-form.css',
})
export class MembroForm implements OnInit {

  // 1. Inputs obrigatórios (Substituem o !)
btnAcao = input<string>();
descTitulo = input<string>();

// 2. Input opcional com valor padrão
dadosMembro = input<MembroListar | null>(null);

// 3. Novo formato de Output
// onSubmit = output<MembroListar>();  

  // @Input() btnAcao!:string;
  // @Input() descTitulo!:string;

  // @Input() dadosMembro : MembroListar  | null = null
 
  @Output() onSubmit = new EventEmitter<MembroListar>();

  membroForm!: FormGroup;

  constructor() {
    effect(() => {
      const dados = this.dadosMembro();
      if (dados && this.membroForm) {
        this.membroForm.patchValue(dados);
      }
    });
  }

  ngOnInit(): void {
    this.membroForm = new FormGroup({
      id: new FormControl(0),
      nome: new FormControl(''),
      sobrenome: new FormControl(''),
      departamento: new FormControl('Pastor'),
      ativo: new FormControl(true),
      turno: new FormControl('Manha'),
    });

    const dados = this.dadosMembro();
    if (dados) {
      this.membroForm.patchValue(dados);
    }
  }

  submit() {
    const value = { ...this.membroForm.value };

    if (typeof value.ativo === 'string') {
      value.ativo = value.ativo === 'true';
    }

    this.onSubmit.emit(value);
  }
}
