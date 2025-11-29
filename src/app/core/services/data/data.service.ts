import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Interfaces para tipar los datos del db.json
 */
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  stock: number;
  featured: boolean;
}

export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface OrderProduct {
  productId: number;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  userId: number;
  products: OrderProduct[];
  total: number;
  status: string;
  date: string;
}

export interface DatabaseData {
  products: Product[];
  categories: Category[];
  users: User[];
  orders: Order[];
}

/**
 * Servicio para consumir datos del archivo db.json
 * Este servicio actúa como una API mock local
 */
@Injectable({
  providedIn: 'root'
})
export class DataService {
  private readonly dataUrl = '/data/db.json';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todos los datos del archivo db.json
   */
  getAllData(): Observable<DatabaseData> {
    return this.http.get<DatabaseData>(this.dataUrl);
  }

  /**
   * Obtiene todos los productos
   */
  getProducts(): Observable<Product[]> {
    return new Observable(observer => {
      this.getAllData().subscribe(data => {
        observer.next(data.products);
        observer.complete();
      });
    });
  }

  /**
   * Obtiene un producto por ID
   */
  getProductById(id: number): Observable<Product | undefined> {
    return new Observable(observer => {
      this.getProducts().subscribe(products => {
        const product = products.find(p => p.id === id);
        observer.next(product);
        observer.complete();
      });
    });
  }

  /**
   * Obtiene productos por categoría
   */
  getProductsByCategory(category: string): Observable<Product[]> {
    return new Observable(observer => {
      this.getProducts().subscribe(products => {
        const filteredProducts = products.filter(p => p.category === category);
        observer.next(filteredProducts);
        observer.complete();
      });
    });
  }

  /**
   * Obtiene productos destacados
   */
  getFeaturedProducts(): Observable<Product[]> {
    return new Observable(observer => {
      this.getProducts().subscribe(products => {
        const featuredProducts = products.filter(p => p.featured);
        observer.next(featuredProducts);
        observer.complete();
      });
    });
  }

  /**
   * Obtiene todas las categorías
   */
  getCategories(): Observable<Category[]> {
    return new Observable(observer => {
      this.getAllData().subscribe(data => {
        observer.next(data.categories);
        observer.complete();
      });
    });
  }

  /**
   * Obtiene todos los usuarios
   */
  getUsers(): Observable<User[]> {
    return new Observable(observer => {
      this.getAllData().subscribe(data => {
        observer.next(data.users);
        observer.complete();
      });
    });
  }

  /**
   * Obtiene un usuario por ID
   */
  getUserById(id: number): Observable<User | undefined> {
    return new Observable(observer => {
      this.getUsers().subscribe(users => {
        const user = users.find(u => u.id === id);
        observer.next(user);
        observer.complete();
      });
    });
  }

  /**
   * Obtiene todas las órdenes
   */
  getOrders(): Observable<Order[]> {
    return new Observable(observer => {
      this.getAllData().subscribe(data => {
        observer.next(data.orders);
        observer.complete();
      });
    });
  }

  /**
   * Obtiene órdenes por usuario
   */
  getOrdersByUser(userId: number): Observable<Order[]> {
    return new Observable(observer => {
      this.getOrders().subscribe(orders => {
        const userOrders = orders.filter(o => o.userId === userId);
        observer.next(userOrders);
        observer.complete();
      });
    });
  }
}
