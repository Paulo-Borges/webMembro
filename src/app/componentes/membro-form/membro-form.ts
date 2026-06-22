import { Component, EventEmitter, OnInit, Output } from '@angular/core';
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
 
  @Output() onSubmit = new EventEmitter<MembroListar>();

  membroForm!: FormGroup;

  ngOnInit(): void {
    this.membroForm = new FormGroup({
      id: new FormControl(0),
      nome: new FormControl(''),
      sobrenome: new FormControl(''),
      departamento: new FormControl(''),
      ativo: new FormControl(true),
      turno: new FormControl(''),
      
      
    })
  }

  submit() {
    this.onSubmit.emit(this.membroForm.value)
  }
}
