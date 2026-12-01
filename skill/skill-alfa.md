# skill-alfa

Reglas obligatorias para cualquier cambio en Alsa Medic. Aplican a código nuevo y a refactors.

## 1. SRP — Responsabilidad única

Cada clase, caso de uso, repositorio, viewmodel, componente y archivo debe tener una sola razón para cambiar.

- **Dominio**: reglas y modelos del negocio. No sabe de React, localStorage, HTTP ni UI.
- **Datos**: implementa persistencia y adapta datos externos. No contiene reglas de negocio.
- **Casos de uso**: orquestan una operación del dominio usando puertos.
- **ViewModels**: estado y lógica de interfaz.
- **Vistas**: render, layout, estilos y accesibilidad.
- **Componentes compartidos**: UI reutilizable sin lógica de una feature.

Si para describir un archivo necesitas usar “y”, probablemente tiene más de una responsabilidad.

## 2. Regla de la dependencia

Las dependencias apuntan hacia adentro. Nunca al revés.

Direcciones permitidas:

- `presentation -> domain`
- `data -> domain`
- `di -> data + domain`
- `presentation -> shared + core`
- `domain -> core` (solo utilidades sin reglas de negocio)
- `shared + core` no importan features

Prohibido:

- `domain -> data`, `domain -> presentation`, `domain -> di`
- `presentation -> data`
- una feature importando `presentation` de otra feature
- `shared` o `core` importando `features`
- vistas importando repositorios, localStorage o casos de uso directamente

Para cruzar features, exponer un caso de uso desde `di/` o un puerto compartido.

## 3. Una clase o tipo por archivo

- Una clase exportada por archivo.
- Una interfaz o tipo exportado por archivo.
- El nombre del archivo va en kebab-case y describe el símbolo exportado.
- No declarar interfaces de props dentro de componentes o vistas.
- Las constantes relacionadas pueden vivir con su tipo, por ejemplo `projectKinds` + `ProjectKind`.
- No mezclar tipos no relacionados en el mismo archivo.

Incorrecto:

```ts
// project-modal.tsx
interface ProjectModalProps {
	project?: Project;
	onSave: (form: ProjectForm) => void;
}
```

Correcto:

```ts
// presentation/models/project-modal-props.ts
export interface ProjectModalProps {
	project?: Project;
	onSave: (form: ProjectForm) => void;
}
```

## 4. Inyección de dependencias

- Los casos de uso reciben puertos por constructor.
- Los repositorios implementan interfaces del dominio.
- La composición concreta vive únicamente en `di/`.
- No instanciar repositorios dentro de casos de uso, viewmodels o vistas.
- Los viewmodels consumen casos de uso desde `di/`, nunca repositorios directamente.

Ejemplo correcto:

```ts
export class RegisterSalePaymentUseCase {
	constructor(
		private readonly sales: SaleRepository,
		private readonly incomes: SalePaymentIncomeRepository,
	) {}
}
```

## 5. Vistas y ViewModels

### Vista

Solo código de UI:

- JSX, layout, estilos y tokens.
- Accesibilidad y eventos de usuario.
- Render de estados: carga, vacío, error y contenido.
- Llama handlers y lee datos expuestos por el viewmodel.

No debe contener:

- reglas de negocio
- cálculos de saldos, totales o estados
- acceso a localStorage o repositorios
- importaciones de casos de uso
- validaciones de dominio

### ViewModel

Solo lógica de interfaz:

- estado local de la pantalla
- valores derivados para la vista
- handlers de eventos
- orquestación de casos de uso
- mensajes de error y estados de carga

No debe contener:

- JSX
- clases Tailwind
- componentes
- acceso directo a persistencia
- reglas de negocio que pertenecen al dominio

## Checklist antes de abrir un PR

- [ ] Cada archivo tiene una sola responsabilidad.
- [ ] Las dependencias respetan la dirección permitida.
- [ ] No hay clases, interfaces o tipos exportados de más dentro de componentes.
- [ ] Los casos de uso reciben sus dependencias por constructor.
- [ ] La composición está solo en `di/`.
- [ ] La vista no contiene lógica de negocio ni persistencia.
- [ ] El viewmodel no contiene JSX ni estilos.
- [ ] Tests de dominio y casos de uso actualizados.
- [ ] `npm test`, `npm run lint`, `npx tsc --noEmit` y `npm run build` pasan.
