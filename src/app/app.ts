import { Component, signal, inject, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Aquí importamos nuestro servicio y nuestra interface llamada Products
import { Api, Products} from './services/api';

 @Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit{
  /**
   * Este método se ejecuta cuando se inicia
   * la aplicación en otras palabras cuando
   * se genera la vista en nuestro navegador
   */
  ngOnInit(): void {
    // Se invoca al evento llamado getProducts
    this.getProducts();
  }

  protected readonly title = signal('eshop');
  // Aquí se agrega el servicio a nuestro componente
  private readonly apiService = inject(Api);  
  /**
   * Aquí se crea un variable de tipo Productos
   * la palabra signal se usa para detectar cambios en la variable
   * y mostrarlos en la vista
   */
  productList = signal<Products[]>([]);

/**
 * Se define un método llamdo getProducts el cual va a nuestra
 * API la cual se definio la variable apiUrl de nuestro servicio
 * y obtiene los productos en formato JSON
 * {id: 1, nombre: "Café"}...
 * entonces en cuando la señal detecta que hay un cambio en la variable
 * Products la vista cambia.
 */
  getProducts (){

    this.apiService.getProducts().subscribe({
      next: (data)=> {
       this.productList.set(data);        
        console.log(data);
      },
      error: (err) => console.error('Error en GET:', err)

  });
  }

  //_____________________________________________________________________

  deleteProduct (id: number){

    this.apiService.deleteProduct(id).subscribe({
      next: (data)=> {
        this.getProducts();
      },
      error: (err) => console.error('Error en GET:', err)
    });

  }


}
