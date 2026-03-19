# ReadError

Script de Node.js que recibe un texto de error y muestra sugerencias.

## Uso

### Pasando el error como argumento

```bash
npm run read -- "Error: Cannot find module 'x' ... MODULE_NOT_FOUND"
```

### Pegando el error por stdin

```bash
echo "MODULE_NOT_FOUND" | npm run read
```

