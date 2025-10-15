class Livro{
    private _id: number
    private _titulo: string
    private _autor: string
    private _disponivel: boolean
    constructor(id:number,titulo: string,autor: string){
        this._id = id
        this._titulo = titulo
        this._autor = autor
        this._disponivel = true
    }
    public get id():number{
      return this._id;
    }
    public get titulo():string{
        return this._titulo
    }
      public get autor():string{
        return this._autor
    }
      public get disponivel():boolean{
        return this._disponivel
    }
    public AlugaLivro():boolean{
      if(this._disponivel){
          this._disponivel = false;
          return true;
      }
      else
        console.log(`O livro ${this._titulo} não está disponível!`)
        return false
    }
    public toString():string{
        return `Id: ${this._id}\nLivro: ${this._titulo}\nAutor: ${this._autor}\nDiponível: ${this._disponivel ? `Sim` : `Não`}`
    }
}
class Usuario{
    private _id:number
    private _nome:string
    private _livros:Livro[]

    constructor(id:number,nome:string){
        this._id = id
        this._nome = nome
        this._livros = []
    }
       public get id():number{
        return this._id
    }
       public get nome():string{
        return this._nome
    }
       public get livros():Livro[]{
        return this._livros
    }
    public AlugaLivro(livro:Livro){
     livro.AlugaLivro() ? this._livros.push(livro) : null
    }
    public toString():string{
       return `Id: ${this._id}\nNome: ${this._nome}\nLivros alugados: \n---\n${this._livros.map(l => l.toString()).join(`\n\n`)}`
    }
}

class  Main{
  public static Inicia(){
      let livro:Livro = new Livro(1,`Clean Archtecture`,`Luiz Carlos Miguel`)
      let livro2:Livro = new Livro(2,`Clean Code`,`Luiz Carlos Miguel`)

      console.log(livro.toString())

      let usuario:Usuario = new Usuario(1,`Erick Paludo`)
      usuario.AlugaLivro(livro);
      usuario.AlugaLivro(livro2)
      console.log(usuario.toString())
  }
}
Main.Inicia();