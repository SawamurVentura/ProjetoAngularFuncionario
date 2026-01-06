import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ExcluirComponent } from 'src/app/componentes/excluir/excluir.component';
import { Funcionario } from 'src/app/Models/Funcionarios';
import { FuncionarioService } from 'src/app/services/funcionario.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  funcionarios: Funcionario[] = [];
  funcionariosGeral: Funcionario[] = [];

  colunas = ['Situação','Nome', 'Sobrenome', 'Departamento', 'Ações', 'Excluir'];

  constructor(private funcionarioService: FuncionarioService, public dialog: MatDialog) {}

  ngOnInit(): void {
    this.funcionarioService.GetFuncionarios().subscribe(data => {
      const dados = data.dados;
      dados.map((item)=>{
        item.dataDeCriacao = new Date(item.dataDeCriacao!).toLocaleDateString('pt-BR');
        item.dataAlteracao = new Date(item.dataAlteracao!).toLocaleDateString('pt-BR');
      })

      this.funcionarios = dados;
      this.funcionariosGeral = dados;
    });
  }

  search(event: Event){
    const target = event.target as HTMLInputElement;
    const value = target.value;

    this.funcionarios = this.funcionariosGeral.filter(funcionario => {
      return funcionario.nome.toLowerCase().includes(value.toLowerCase());
    })
      
  }

  OpenDialog(Id: number): void {
    this.dialog.open(ExcluirComponent, {
      width: '450px',
      height: '450px',
      data: { id: Id }
    });
  }

}


  