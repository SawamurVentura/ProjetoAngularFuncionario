import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Funcionario } from 'src/app/Models/Funcionarios';
import { FuncionarioService } from 'src/app/services/funcionario.service';

@Component({
  selector: 'app-detalhes',
  templateUrl: './detalhes.component.html',
  styleUrls: ['./detalhes.component.css']
})
export class DetalhesComponent implements OnInit {

  funcionario?: Funcionario;
  id!: number;
  constructor(private funcionarioService: FuncionarioService, private router: Router , private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.funcionarioService.GetFuncionarioById(this.id).subscribe((data) => {
      const dados = data.dados;
      dados.dataDeCriacao = new Date(dados.dataDeCriacao!).toLocaleDateString('pt-BR');
      dados.dataAlteracao = new Date(dados.dataAlteracao!).toLocaleDateString('pt-BR');
      this.funcionario = dados;
    }); 
  }

  InativaFuncionario(): void {
      this.funcionarioService.InativarFuncionario(this.id).subscribe((data) => {
        this.router.navigate(['/']);
      });
    }
}
