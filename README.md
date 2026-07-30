# 🏦 Parabank Automation Testing

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

---

# 📖 Descripción

Proyecto de automatización de pruebas funcionales desarrollado con **Playwright**, **JavaScript** y el patrón de diseño **Page Object Model (POM)**.

El objetivo de este proyecto es automatizar los principales flujos funcionales de la aplicación **Parabank**, aplicando buenas prácticas de automatización, organización del código y generación de evidencias para facilitar el mantenimiento y análisis de las pruebas.

---

# 🚀 Tecnologías utilizadas

| Tecnología | Uso |
|------------|-----|
| Playwright | Automatización de pruebas web |
| JavaScript | Lenguaje de programación |
| Node.js | Entorno de ejecución |
| Faker | Generación de datos dinámicos |
| Git | Control de versiones |
| GitHub | Alojamiento del repositorio |

---

# 📸 Vista del proyecto

## 📁 Estructura del proyecto

> Captura de la organización del proyecto en Visual Studio Code.

![Project Structure](images/project-structure.png)

---

## 📊 Reporte HTML

> Reporte generado automáticamente por Playwright después de ejecutar la suite de pruebas.

![HTML Report](images/html-report.png)

---

## 📈 Detalle de ejecución

> Evidencias disponibles para el análisis de fallos, incluyendo pasos ejecutados, capturas, videos y Trace Viewer.

![Playwright Report](images/playwright-report.png)

---

# 📁 Estructura del proyecto

```text
Parabank/
│
├── data/
│   ├── billPayData.js
│   ├── registerData.js
│   └── transferData.js
│
├── images/
│   ├── html-report.png
│   ├── project-structure.png
│   └── playwright-report.png
│
├── pages/
│   ├── BillPay.js
│   ├── ContactPage.js
│   ├── FindTransactions.js
│   ├── LoginPage.js
│   ├── LogoutPage.js
│   ├── OpenNewAccount.js
│   ├── RegisterPage.js
│   ├── TransferFunds.js
│   └── UpdateProfile.js
│
├── tests/
│   ├── BillPay.spec.js
│   ├── ContactUsCare.spec.js
│   ├── FindTransactions.spec.js
│   ├── LoginUser.spec.js
│   ├── LogOut.spec.js
│   ├── OpenNewAccount.spec.js
│   ├── RegisterUserPage.spec.js
│   ├── TransferFundsUser.spec.js
│   └── UpDateProfile.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

# ✅ Funcionalidades automatizadas

- ✔ Registro de usuario
- ✔ Inicio de sesión
- ✔ Apertura de cuenta bancaria
- ✔ Transferencia de fondos
- ✔ Pago de facturas
- ✔ Búsqueda de transacciones
- ✔ Actualización de información del perfil
- ✔ Contacto con atención al cliente
- ✔ Cierre de sesión

---

# 🏗️ Arquitectura

El proyecto implementa el patrón **Page Object Model (POM)** para mejorar la reutilización del código y facilitar el mantenimiento.

La automatización se organiza en tres capas principales:

- **pages/** → Contiene los Page Objects responsables de interactuar con la aplicación.
- **tests/** → Contiene los casos de prueba automatizados.
- **data/** → Contiene los datos utilizados durante la ejecución de las pruebas.

Esta estructura permite que el proyecto sea modular, escalable y fácil de mantener.

---

# ⚙️ Instalación

## Clonar el repositorio

```bash
git clone https://github.com/deniersuescun/Parabank.git
```

## Ingresar al proyecto

```bash
cd Parabank
```

## Instalar dependencias

```bash
npm install
```

---

# ▶️ Ejecución de pruebas

## Ejecutar toda la suite

```bash
npx playwright test
```

## Ejecutar un caso específico

```bash
npx playwright test tests/LoginUser.spec.js
```

## Ejecutar utilizando un único worker

```bash
npx playwright test --workers=1
```

## Ejecutar un caso múltiples veces

```bash
npx playwright test tests/LoginUser.spec.js --repeat-each=10
```

---

# 📊 Visualizar el reporte HTML

```bash
npx playwright show-report
```

---

# 📸 Evidencias generadas

El framework está configurado para generar automáticamente evidencias durante la ejecución de las pruebas:

- 📷 Screenshots cuando ocurre un fallo.
- 🎥 Videos de la ejecución.
- 📄 Trace Viewer para depuración.
- 📊 Reporte HTML interactivo.

Estas evidencias facilitan la identificación y análisis de errores.

---

# 💡 Buenas prácticas implementadas

- ✔ Page Object Model (POM)
- ✔ Separación de datos de prueba
- ✔ Reutilización de código
- ✔ Uso de Faker para datos dinámicos
- ✔ Assertions con Playwright
- ✔ Automatización modular
- ✔ Evidencias automáticas
- ✔ Organización del proyecto por capas
- ✔ Historial de commits organizado por funcionalidades

---

# 📚 Casos de prueba automatizados

| Caso de prueba | Estado |
|----------------|:------:|
| Register User | ✅ |
| Login User | ✅ |
| Open New Account | ✅ |
| Transfer Funds | ✅ |
| Bill Pay | ✅ |
| Find Transactions | ✅ |
| Update Profile | ✅ |
| Contact Customer Care | ✅ |
| Logout | ✅ |

---

# ⚠️ Consideraciones

Este proyecto utiliza **Parabank**, una aplicación de demostración diseñada para la práctica de automatización de pruebas.

Debido a la naturaleza del entorno, durante la ejecución de la suite completa pueden presentarse comportamientos intermitentes, como respuestas lentas o fallos ocasionales en determinados flujos.

Para facilitar el análisis de estas situaciones, el proyecto se encuentra configurado con:

- Retries
- HTML Report
- Trace Viewer
- Videos
- Screenshots

Los casos de prueba fueron validados individualmente para verificar el correcto funcionamiento del framework.

---

# 📖 Aprendizajes

Durante el desarrollo de este proyecto se fortalecieron conocimientos en:

- Automatización web con Playwright.
- Implementación del patrón Page Object Model.
- Organización de frameworks de automatización.
- Sincronización y manejo de esperas.
- Generación de datos dinámicos mediante Faker.
- Uso de Git y GitHub.
- Generación de reportes HTML.
- Depuración utilizando Trace Viewer.
- Automatización de flujos funcionales completos.

---

# 👨‍💻 Autor

**Denier Suescun**

---

## ⭐ Si este proyecto te resultó interesante, considera dejar una estrella en el repositorio.
Proyecto desarrollado con fines formativos y como demostración de conocimientos en automatización de pruebas End-to-End con Playwright.
