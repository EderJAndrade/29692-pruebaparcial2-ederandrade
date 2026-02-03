# Prueba Parcial 2 — Backend de Simulación Financiera

## Descripción del proyecto

Este proyecto implementa un **microservicio backend** para la simulación de inversiones financieras.

Permite:

- Gestionar usuarios
- Listar productos financieros disponibles
- Simular combinaciones óptimas de inversión
- Calcular ganancias esperadas
- Guardar historial de simulaciones para auditoría

El sistema selecciona automáticamente la **mejor combinación de productos** que:

- No exceda el capital disponible  
- Maximice la ganancia total  
- Calcule retorno porcentual  
- Persista los resultados en base de datos  

Todo el sistema corre en **Docker** con **MySQL + NestJS**.

---

# Tecnologías utilizadas

| Tecnología | Uso |
|-----------|------|
| Node.js | Runtime |
| NestJS | Framework backend |
| TypeScript | Lenguaje principal |
| TypeORM | ORM para base de datos |
| MySQL 8 | Base de datos relacional |
| Docker | Contenedores |
| Docker Compose | Orquestación |
| Postman | Pruebas API |

---

# Instalación y ejecución

## Requisitos

- Docker Desktop
- Node.js
- Postman

---

## Pasos para ejecutar

### 1. Clonar proyecto

```bash
git clone https://github.com/EderJAndrade/29692-pruebaparcial2-ederandrade.git
cd 29692-pruebaparcial2-ederandrade
```

---

### 2. Levantar todo con Docker

```bash
docker compose down -v
docker compose up --build
```

Esto:

- Construye la imagen del backend  
- Levanta MySQL  
- Ejecuta scripts SQL automáticos  
- Crea tablas  
- Inserta 5 usuarios y 8 productos  
- Inicia la API automáticamente  

---

### 3. API disponible en

```
http://localhost:3000
```

---

# Base de datos

Se inicializa automáticamente con:

### Usuarios (5 registros)
- Juan Pérez
- María García
- Carlos López
- Ana Torres
- Luis Andrade

### Productos (8 registros)
- Fondo Acciones Tech
- Bonos AAA
- ETF Global
- Dividendos
- Conservador
- Bonos Tesoro
- Ahorro
- Crowdfunding

---

# Endpoints

## Usuarios

### GET /usuarios
Lista todos los usuarios

Ejemplo:
```
GET http://localhost:3000/usuarios
```

---

## Productos

### GET /productos
Lista solo productos activos

Ejemplo:
```
GET http://localhost:3000/productos
```

---

## Simulación

### POST /simulaciones

Calcula la mejor combinación de inversión.

### Body JSON

```json
{
  "usuario_id": "uuid",
  "capital_disponible": 3000,
  "productos": [
    {
      "nombre": "ETF Global",
      "precio": 1500,
      "porcentaje_ganancia": 12
    }
  ]
}
```

---

### GET /simulaciones/{usuarioId}

Lista historial de simulaciones del usuario

Ejemplo:
```
GET http://localhost:3000/simulaciones/a1b2c3...
```

---

# Ejemplos de uso con tablas de cálculo

## Ejemplo 1 — Capital $3000

### Productos disponibles

| Producto | Precio | % Ganancia | Ganancia |
|----------|-----------|--------------|-------------|
| ETF Global | 1500 | 12% | 180 |
| Fondo Tech | 1000 | 8.5% | 85 |
| Bonos AAA | 500 | 5.25% | 26.25 |
| Dividendos | 800 | 6.75% | 54 |

---

### Combinaciones evaluadas

| Combinación | Costo | Ganancia |
|---------------|-----------|-------------|
| ETF + Tech | 2500 | 265 |
| ETF + Bonos | 2000 | 206.25 |
| Tech + Bonos + Dividendos | 2300 | 165.25 |
| Solo ETF | 1500 | 180 |

---

### Resultado óptimo

| Métrica | Valor |
|------------|-----------|
| Costo total | 2500 |
| Ganancia total | 265 |
| Capital restante | 500 |
| Retorno % | 10.6% |

---

## Ejemplo 2 — Fondos insuficientes

Capital: $100  
Producto más barato: $500  

Respuesta:

```json
{
  "error": "Fondos insuficientes",
  "detalle": "Capital insuficiente",
  "producto_mas_barato": 500,
  "diferencia_necesaria": 400
}
```

---

# Arquitectura

## Capas implementadas

- Controller
- Service
- Repository (TypeORM)
- DTO
- Entity

Patrones aplicados:

- DTO Pattern  
- Repository Pattern  
- Service Layer  
- Microservicio REST  
- Dockerizado  

---

# ▶Pruebas con Postman

### Simulación

POST → http://localhost:3000/simulaciones

Body → raw JSON

---

# Comandos útiles

Levantar:
```
docker compose up --build
```

Detener:
```
docker compose down
```

Reiniciar API:
```
docker compose restart api
```

Ver logs:
```
docker compose logs -f api
```

---

# Autor

Arquitectura de Software - 29692  
Prueba Parcial 2  
Eder Jonathan Andrade Alvarado  
Universidad de las Fuerzas Armadas ESPE
