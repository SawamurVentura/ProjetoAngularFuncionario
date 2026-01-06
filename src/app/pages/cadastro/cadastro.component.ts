import { Component } from '@angular/core';
import { Funcionario } from 'src/app/Models/Funcionarios';
import { FuncionarioService } from 'src/app/services/funcionario.service';
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent {

  btnAcao: string = "Cadastrar";
  btnTitulo: string = "Cadastro de Funcionário";

  constructor(private funcionarioService: FuncionarioService, private router: Router) { 

  }

  createFuncionario(funcionario: Funcionario){
    this.funcionarioService.CreateFuncionario(funcionario).subscribe((data) => {
      this.router.navigate(['/']);
    })
  }
}
