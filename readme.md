<Table>
  <tr>
    <td><a href= "https://www.metro.sp.gov.br/"><img src="img/logo-metrosp.png" alt="Metro de SA�o Paulo" border="0"></td>
    <td>
      <a href= "https://www.inteli.edu.br/"><img src="img/logo-Inteli.png" alt="Inteli - Instituto de Tecnologia e LideranAa" border="0"></a>
    </td>
  </tr>
</table>

# Nome do Projeto: MetroHub

## Nome do Grupo: EstaAA�o Brigadeiro

## Integrantes:

- <a href="https://www.linkedin.com/in/arthur-bretas/">Arthur Bretas</a>
- <a href="https://www.linkedin.com/in/danielaraujogonncalves/">Daniel Augusto</a>
- <a href="https://www.linkedin.com/in/daviversan/">Davi Versan</a>
- <a href="https://www.linkedin.com/in/anna-riciopo/">Anna Riciopo</a>
- <a href="https://www.linkedin.com/in/andre-lobo-dev/">Andre Lobo</a>
- <a href="https://www.linkedin.com/in/calebe-matias/">Calebe Matias</a>
- <a href="https://www.linkedin.com/in/anacdejesus/">Ana Carolina</a>


## Professores:
### Orientador(a) 
- <a href="https://www.linkedin.com/in/vanunes/">Vanessa Nunes</a>
### Instrutores
- <a href="https://www.linkedin.com/in/reginaldo-arakaki-9574222b/">ComputaAA�o - Reginaldo</a>
- <a href="https://www.linkedin.com/in/ovidio-netto/">ComputaAA�o - OvA-dio</a>
- <a href="https://www.linkedin.com/in/professor1/">MatemA�tica e FA-sica - Cristina</a>
- <a href="https://www.linkedin.com/in/pedroteberga/">NegA3cios - Pedro</a>
- <a href="https://www.linkedin.com/in/francisco-escobar/">Design - Francisco</a> 
- <a href="https://www.linkedin.com/in/filipe-gon%C3%A7alves-08a55015b/">LideranAa - Filipe GonAalves</a>

## dY"? DescriAA�o

<DescriAA�o do Desafio>.

## dY"? LINKS

<a href="/documentos/manual-instalacao.md">Link para o Manual de InstruAA�es</a> que explica como montar, conectar e utilizar o protA3tipo.

<a href="/documentos/index.md">Link para a documentaAA�o geral</a> do projeto.

## dY"? Estrutura de pastas

|--> documentos<br>
  &emsp;| --> outros <br>
  &emsp;| documento<br>
  &emsp;| documento<br>
|--> imagens<br>
|--> src<br>
  &emsp;|--> dir<br>
  &emsp;|--> dir<br>
  &emsp;|--> dir<br>
  &emsp;|--> dir<br>
  &emsp;|--> dir<br>
  &emsp;|--> dir<br>
| readme.md<br>


Dentre os arquivos presentes na raiz do projeto, definem-se:

- <b>readme.md</b>: arquivo que serve como guia e explicaAA�o geral sobre o projeto (o mesmo que vocA� estA� lendo agora).

- <b>documentos</b>: aqui estarA�o todos os documentos do projeto. HA� tambAcm uma pasta denominada <b>outros</b> onde podem estar presentes documentos complementares A� documentaAA�o principal.

- <b>imagens</b>: imagens relacionadas ao projeto como um todo (por exemplo imagens do sistema, do grupo, logotipos e afins).

- <b>src</b>: nesta pasta encontra-se todo o cA3digo fonte do sistema (circuito e eventuais sistemas complementares).

## dY'� ConfiguraAA�o para desenvolvimento

Para configurar o desenvolvimento da aplicaAA�o, [instale o git](https://git-scm.com/downloads) e clone esse repositA3rio em seu computador atravAcs do comando:

```
git clone https://github.com/<endereco>
```
Em seguida siga as instruAA�es presentes em nosso <a href="/documentos/manual-instalacao.md">manual de instalaAA�o</a>.

### Lambda send_email (mecanismo de notificacao)

- Caminho: `lambdas/send_email`.
- Objetivo: consumir eventos do DynamoDB Streams com `has_anomalies=true`, gerar resumo via Gemini e enviar e-mail de alerta pelo SES.
- Variaveis de ambiente obrigatorias: `GEMINI_API_KEY`, `ALERT_EMAIL_TO`, `ALERT_EMAIL_FROM`. Variaveis opcionais: `GEMINI_MODEL`, `AWS_REGION`.
- Instalacao local para testes: dentro de `lambdas/send_email`, execute `npm install`.
- Execucao de testes automatizados: `npm test` (usa `node --test` para cobrir o handler, utilitarios e sanitizacao de HTML).

## dY-� HistA3rico de lanAamentos

* 0.1.0 - DD/MM/2024
    * Artefato
    * Artefato
* 0.2.0 - DD/MM/2024
    * Artefato
    * Artefato
* 0.3.0 - DD/MM/2024
    * Artefato
    * Artefato
* 0.4.0 - DD/MM/2024
    * Artefato
    * Artefato
* 0.5.0 - DD/MM/2024
    * Artefato
    * Artefato

## dY"< LicenAa/License

<p xmlns:cc="http://creativecommons.org/ns#" xmlns:dct="http://purl.org/dc/terms/"><a property="dct:title" rel="cc:attributionURL" href="https://github.com/ENDEREA�OGRUPO>"><nome do projeto></a> by <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://github.com/ENDEREA�OGRUPO">INTELI, <aluno1>, <aluno2>, <aluno3>, <aluno4>, <aluno5>, <aluno6></a> is licensed under <a href="http://creativecommons.org/licenses/by/4.0/?ref=chooser-v1" target="_blank" rel="license noopener noreferrer" style="display:inline-block;">Attribution 4.0 International<img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1"><img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1"></a></p>
